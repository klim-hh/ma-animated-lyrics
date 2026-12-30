// Compact, pure-JS QR Code SVG generator (Byte mode, Version 1-10, EC-Level L)
// Zero external dependencies, produces a clean <svg> string.

const GF256 = new Uint8Array(512);
const LOG256 = new Uint8Array(256);
(() => {
  let val = 1;
  for (let i = 0; i < 255; i++) {
    GF256[i] = val;
    GF256[i + 255] = val;
    LOG256[val] = i;
    val = (val << 1) ^ (val & 0x80 ? 0x11d : 0);
  }
})();

function gfMul(x, y) {
  return x === 0 || y === 0 ? 0 : GF256[LOG256[x] + LOG256[y]];
}

function polyMul(p1, p2) {
  const res = new Uint8Array(p1.length + p2.length - 1);
  for (let i = 0; i < p1.length; i++) {
    for (let j = 0; j < p2.length; j++) {
      res[i + j] ^= gfMul(p1[i], p2[j]);
    }
  }
  return res;
}

function genPoly(deg) {
  let p = new Uint8Array([1]);
  for (let i = 0; i < deg; i++) {
    p = polyMul(p, new Uint8Array([1, GF256[i]]));
  }
  return p;
}

// Version capacities (Level L): total codewords, EC codewords, data codewords
const TABLE = [
  null,
  { total: 26, ec: 7, data: 19 },
  { total: 44, ec: 10, data: 34 },
  { total: 70, ec: 15, data: 55 },
  { total: 100, ec: 20, data: 80 },
  { total: 134, ec: 26, data: 108 },
  { total: 172, ec: 18, data: 136, blocks: 2 }, // 2 blocks of 68
  { total: 196, ec: 20, data: 156, blocks: 2 },
  { total: 242, ec: 24, data: 194, blocks: 2 },
  { total: 292, ec: 30, data: 232, blocks: 2 },
  { total: 346, ec: 18, data: 274, blocks: 2, ec2: 19 },
];

function pickVersion(dataLen) {
  for (let v = 1; v <= 10; v++) {
    const t = TABLE[v];
    const headerBits = 4 + (v < 10 ? 8 : 16);
    const availBytes = t.data - Math.ceil(headerBits / 8);
    if (dataLen <= availBytes) return v;
  }
  return 10;
}

export function qrSvg(text) {
  const enc = new TextEncoder();
  const bytes = enc.encode(text);
  const v = pickVersion(bytes.length);
  const t = TABLE[v];
  const size = v * 4 + 17;

  // Build bitstream
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, v < 10 ? 8 : 16);
  for (const b of bytes) pushBits(b, 8);

  // Terminator
  const totalBits = t.data * 8;
  const rem = totalBits - bits.length;
  pushBits(0, Math.min(4, rem));
  while (bits.length % 8 !== 0) bits.push(0);

  // Pad bytes 0xEC, 0x11
  let pad = 0xec;
  while (bits.length < totalBits) {
    pushBits(pad, 8);
    pad = pad === 0xec ? 0x11 : 0xec;
  }

  // Convert to data codewords
  const dataWords = new Uint8Array(t.data);
  for (let i = 0; i < t.data; i++) {
    let w = 0;
    for (let b = 0; b < 8; b++) w = (w << 1) | bits[i * 8 + b];
    dataWords[i] = w;
  }

  // Reed-Solomon EC
  const ecGen = genPoly(t.ec);
  const calcEc = (data, ecCount) => {
    const msg = new Uint8Array(data.length + ecCount);
    msg.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = msg[i];
      if (coef !== 0) {
        for (let j = 0; j < ecGen.length; j++) {
          msg[i + j] ^= gfMul(ecGen[j], coef);
        }
      }
    }
    return msg.slice(data.length);
  };

  let allCodewords;
  if (!t.blocks || t.blocks === 1) {
    const ec = calcEc(dataWords, t.ec);
    allCodewords = new Uint8Array(t.total);
    allCodewords.set(dataWords);
    allCodewords.set(ec, dataWords.length);
  } else {
    // Interleave 2 blocks
    const b1Len = Math.floor(t.data / 2);
    const b2Len = t.data - b1Len;
    const b1 = dataWords.slice(0, b1Len);
    const b2 = dataWords.slice(b1Len);
    const ec1 = calcEc(b1, t.ec);
    const ec2 = calcEc(b2, t.ec);
    allCodewords = new Uint8Array(t.total);
    let idx = 0;
    // Interleave data
    for (let i = 0; i < b2Len; i++) {
      if (i < b1Len) allCodewords[idx++] = b1[i];
      allCodewords[idx++] = b2[i];
    }
    // Interleave EC
    for (let i = 0; i < t.ec; i++) {
      allCodewords[idx++] = ec1[i];
      allCodewords[idx++] = ec2[i];
    }
  }

  // Matrix
  const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));

  // Finder pattern helper
  const placeFinder = (row, col) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const nr = row + r, nc = col + c;
        if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
        if (r >= 0 && r <= 6 && c >= 0 && c <= 6) {
          mat[nr][nc] = (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) ? 1 : 0;
        } else {
          mat[nr][nc] = 0;
        }
      }
    }
  };
  placeFinder(0, 0);
  placeFinder(0, size - 7);
  placeFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    if (mat[6][i] === -1) mat[6][i] = (i % 2 === 0) ? 1 : 0;
    if (mat[i][6] === -1) mat[i][6] = (i % 2 === 0) ? 1 : 0;
  }

  // Dark module
  mat[size - 8][8] = 1;

  // Format info area reserved (mask 0)
  for (let i = 0; i < 9; i++) {
    if (mat[8][i] === -1) mat[8][i] = 0;
    if (mat[i][8] === -1) mat[i][8] = 0;
    if (size - 1 - i < size && mat[8][size - 1 - i] === -1) mat[8][size - 1 - i] = 0;
    if (size - 1 - i < size && mat[size - 1 - i][8] === -1) mat[size - 1 - i][8] = 0;
  }

  // Data bits traversal
  const dataBits = [];
  for (const b of allCodewords) {
    for (let i = 7; i >= 0; i--) dataBits.push((b >> i) & 1);
  }
  let bitIdx = 0;
  let upwards = true;
  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right--; // skip vertical timing column
    const rows = upwards ? Array.from({ length: size }, (_, i) => size - 1 - i) : Array.from({ length: size }, (_, i) => i);
    for (const r of rows) {
      for (const c of [right, right - 1]) {
        if (mat[r][c] === -1) {
          const bit = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
          // Apply Mask 0: (row + col) % 2 == 0
          mat[r][c] = ((r + c) % 2 === 0) ? (bit ^ 1) : bit;
        }
      }
    }
    upwards = !upwards;
  }

  // Format bits for Level L, Mask 0: 0b111011111000100
  const FORMAT_BITS = 0b111011111000100;
  for (let i = 0; i < 15; i++) {
    const bit = (FORMAT_BITS >> i) & 1;
    // Top-left
    if (i <= 5) mat[8][i] = bit;
    else if (i === 6) mat[8][7] = bit;
    else if (i === 7) mat[8][8] = bit;
    else if (i === 8) mat[7][8] = bit;
    else mat[14 - i][8] = bit;
    // Bottom-left / Top-right
    if (i < 8) mat[size - 1 - i][8] = bit;
    else mat[8][size - 15 + i] = bit;
  }

  // Build SVG path
  let path = "";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (mat[r][c] === 1) {
        path += `M${c + 2},${r + 2}h1v1h-1z `;
      }
    }
  }
  const totalDim = size + 4;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalDim} ${totalDim}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#ffffff"/><path d="${path}" fill="#000000"/></svg>`;
}
