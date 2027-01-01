// Animated Lyrics for Spicetify. Packed by build.py, change the files in the repository instead.
(() => {
/* icons.js */
const $icons = (() => {
// Material Design Icons (pictogrammers.com), Apache 2.0
const PATHS = {
  "account-multiple": "M16 17V19H2V17S2 13 9 13 16 17 16 17M12.5 7.5A3.5 3.5 0 1 0 9 11A3.5 3.5 0 0 0 12.5 7.5M15.94 13A5.32 5.32 0 0 1 18 17V19H22V17S22 13.37 15.94 13M15 4A3.39 3.39 0 0 0 13.07 4.59A5 5 0 0 1 13.07 10.41A3.39 3.39 0 0 0 15 11A3.5 3.5 0 0 0 15 4Z",
  "alert": "M13 14H11V9H13M13 18H11V16H13M1 21H23L12 2L1 21Z",
  "arrow-left-circle": "M2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12M18,11H10L13.5,7.5L12.08,6.08L6.16,12L12.08,17.92L13.5,16.5L10,13H18V11Z",
  "arrow-right-circle": "M22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12M6,13H14L10.5,16.5L11.92,17.92L17.84,12L11.92,6.08L10.5,7.5L14,11H6V13Z",
  "arrow-top-right": "M5,17.59L15.59,7H9V5H19V15H17V8.41L6.41,19L5,17.59Z",
  "arrow-up": "M13,20H11V8L5.5,13.5L4.08,12.08L12,4.16L19.92,12.08L18.5,13.5L13,8V20Z",
  "bird": "M23 11.5L19.95 10.37C19.69 9.22 19.04 8.56 19.04 8.56C17.4 6.92 14.75 6.92 13.11 8.56L11.63 10.04L5 3C4 7 5 11 7.45 14.22L2 19.5C2 19.5 10.89 21.5 16.07 17.45C18.83 15.29 19.45 14.03 19.84 12.7L23 11.5M17.71 11.72C17.32 12.11 16.68 12.11 16.29 11.72C15.9 11.33 15.9 10.7 16.29 10.31C16.68 9.92 17.32 9.92 17.71 10.31C18.1 10.7 18.1 11.33 17.71 11.72Z",
  "brush": "M20.71,4.63L19.37,3.29C19,2.9 18.35,2.9 17.96,3.29L9,12.25L11.75,15L20.71,6.04C21.1,5.65 21.1,5 20.71,4.63M7,14A3,3 0 0,0 4,17C4,18.31 2.84,19 2,19C2.92,20.22 4.5,21 6,21A4,4 0 0,0 10,17A3,3 0 0,0 7,14Z",
  "car-sports": "M12,8.5H7L4,11H3C1.89,11 1,11.89 1,13V16H3.17C3.6,17.2 4.73,18 6,18C7.27,18 8.4,17.2 8.82,16H15.17C15.6,17.2 16.73,18 18,18C19.27,18 20.4,17.2 20.82,16H23V15C23,13.89 21.97,13.53 21,13L12,8.5M5.25,12L7.5,10H11.5L15.5,12H5.25M6,13.5A1.5,1.5 0 0,1 7.5,15A1.5,1.5 0 0,1 6,16.5A1.5,1.5 0 0,1 4.5,15A1.5,1.5 0 0,1 6,13.5M18,13.5A1.5,1.5 0 0,1 19.5,15A1.5,1.5 0 0,1 18,16.5A1.5,1.5 0 0,1 16.5,15A1.5,1.5 0 0,1 18,13.5Z",
  "cash": "M3,6H21V18H3V6M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M7,8A2,2 0 0,1 5,10V14A2,2 0 0,1 7,16H17A2,2 0 0,1 19,14V10A2,2 0 0,1 17,8H7Z",
  "city": "M19,15H17V13H19M19,19H17V17H19M13,7H11V5H13M13,11H11V9H13M13,15H11V13H13M13,19H11V17H13M7,11H5V9H7M7,15H5V13H7M7,19H5V17H7M15,11V5L12,2L9,5V7H3V21H21V11H15Z",
  "clock-outline": "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z",
  "close": "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
  "cast": "M1,18V21H4C4,19.34 2.66,18 1,18M1,14V16C3.76,16 6,18.24 6,21H8C8,17.13 4.87,14 1,14M1,10V12C5.97,12 10,16.03 10,21H12C12,14.92 7.08,10 1,10M21,3H3C1.9,3 1,3.9 1,5V8H3V5H21V19H14V21H21C22.1,21 23,20.1 23,19V5C23,3.9 22.1,3 21,3Z",
  "close-box": "M19,3H16.3H7.7H5A2,2 0 0,0 3,5V7.7V16.4V19A2,2 0 0,0 5,21H7.7H16.4H19A2,2 0 0,0 21,19V16.3V7.7V5A2,2 0 0,0 19,3M15.6,17L12,13.4L8.4,17L7,15.6L10.6,12L7,8.4L8.4,7L12,10.6L15.6,7L17,8.4L13.4,12L17,15.6L15.6,17Z",
  "close-circle": "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z",
  "cloud": "M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58 1 12.63 2.17 11.1 3.35 9.57 5.25 9.15 5.88 6.85 7.75 5.43 9.63 4 12 4 14.93 4 16.96 6.04 19 8.07 19 11 20.73 11.2 21.86 12.5 23 13.78 23 15.5 23 17.38 21.69 18.69 20.38 20 18.5 20Z",
  "console": "M20,19V7H4V19H20M20,3A2,2 0 0,1 22,5V19A2,2 0 0,1 20,21H4A2,2 0 0,1 2,19V5C2,3.89 2.9,3 4,3H20M13,17V15H18V17H13M9.58,13L5.57,9H8.4L11.7,12.3C12.09,12.69 12.09,13.33 11.7,13.72L8.42,17H5.59L9.58,13Z",
  "content-copy": "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",
  "content-cut": "M19,3L13,9L15,11L22,4V3M12,12.5A0.5,0.5 0 0,1 11.5,12A0.5,0.5 0 0,1 12,11.5A0.5,0.5 0 0,1 12.5,12A0.5,0.5 0 0,1 12,12.5M6,20A2,2 0 0,1 4,18C4,16.89 4.9,16 6,16A2,2 0 0,1 8,18C8,19.11 7.1,20 6,20M6,8A2,2 0 0,1 4,6C4,4.89 4.9,4 6,4A2,2 0 0,1 8,6C8,7.11 7.1,8 6,8M9.64,7.64C9.87,7.14 10,6.59 10,6A4,4 0 0,0 6,2A4,4 0 0,0 2,6A4,4 0 0,0 6,10C6.59,10 7.14,9.87 7.64,9.64L10,12L7.64,14.36C7.14,14.13 6.59,14 6,14A4,4 0 0,0 2,18A4,4 0 0,0 6,22A4,4 0 0,0 10,18C10,17.41 9.87,16.86 9.64,16.36L12,14L19,21H22V20L9.64,7.64Z",
  "content-paste": "M19,20H5V4H7V7H17V4H19M12,2A1,1 0 0,1 13,3A1,1 0 0,1 12,4A1,1 0 0,1 11,3A1,1 0 0,1 12,2M19,2H14.82C14.4,0.84 13.3,0 12,0C10.7,0 9.6,0.84 9.18,2H5A2,2 0 0,0 3,4V20A2,2 0 0,0 5,22H19A2,2 0 0,0 21,20V4A2,2 0 0,0 19,2Z",
  "content-save": "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z",
  "crown": "M5 16L3 5L8.5 10L12 4L15.5 10L21 5L19 16H5M19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z",
  "dance-ballroom": "M14 3.5C14 4.33 13.33 5 12.5 5S11 4.33 11 3.5 11.67 2 12.5 2 14 2.67 14 3.5M8.5 5C7.67 5 7 5.67 7 6.5S7.67 8 8.5 8 10 7.33 10 6.5 9.33 5 8.5 5M14 12L13.22 9.75H16.18L18.34 8.67C18.71 8.5 18.86 8.04 18.67 7.67C18.5 7.3 18.04 7.14 17.67 7.33L16.85 7.74L16.36 6.9C16.07 6.25 15.36 5.88 14.66 6.04L12.19 6.57C11.5 6.72 11 7.35 11 8.07V8.77L8.57 10.39H8.58C8.5 10.46 8.39 10.55 8.33 10.67L7.44 12.44L5.66 13.33C5.29 13.5 5.14 13.97 5.33 14.34C5.46 14.6 5.73 14.75 6 14.75C6.11 14.75 6.23 14.73 6.34 14.67L8.56 13.56L9.6 11.5L11 13C10 16 3 20 3 20S7 22 12 22 21 20 21 20 16 16 14 12M16.85 11.09L16.53 11.25H15.33L15.39 11.41C15.91 12.44 16.67 13.5 17.5 14.44L16.97 11.03L16.85 11.09Z",
  "delete": "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z",
  "earth": "M17.9,17.39C17.64,16.59 16.89,16 16,16H15V13A1,1 0 0,0 14,12H8V10H10A1,1 0 0,0 11,9V7H13A2,2 0 0,0 15,5V4.59C17.93,5.77 20,8.64 20,12C20,14.08 19.2,15.97 17.9,17.39M11,19.93C7.05,19.44 4,16.08 4,12C4,11.38 4.08,10.78 4.21,10.21L9,15V16A2,2 0 0,0 11,18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z",
  "eraser": "M16.24,3.56L21.19,8.5C21.97,9.29 21.97,10.55 21.19,11.34L12,20.53C10.44,22.09 7.91,22.09 6.34,20.53L2.81,17C2.03,16.21 2.03,14.95 2.81,14.16L13.41,3.56C14.2,2.78 15.46,2.78 16.24,3.56M4.22,15.58L7.76,19.11C8.54,19.9 9.8,19.9 10.59,19.11L14.12,15.58L9.17,10.63L4.22,15.58Z",
  "eye": "M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z",
  "eyedropper": "M19.35,11.72L17.22,13.85L15.81,12.43L8.1,20.14L3.5,22L2,20.5L3.86,15.9L11.57,8.19L10.15,6.78L12.28,4.65L19.35,11.72M16.76,3C17.93,1.83 19.83,1.83 21,3C22.17,4.17 22.17,6.07 21,7.24L19.08,9.16L14.84,4.92L16.76,3M5.56,17.03L4.5,19.5L6.97,18.44L14.4,11L13,9.6L5.56,17.03Z",
  "file-music": "M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13,13H11V18A2,2 0 0,1 9,20A2,2 0 0,1 7,18A2,2 0 0,1 9,16C9.4,16 9.7,16.1 10,16.3V11H13V13M13,9V3.5L18.5,9H13Z",
  "file-outline": "M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z",
  "file-word-box": "M15.5,17H14L12,9.5L10,17H8.5L6.1,7H7.8L9.34,14.5L11.3,7H12.7L14.67,14.5L16.2,7H17.9M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z",
  "fire": "M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z",
  "flash": "M7,2V13H10V22L17,10H13L17,2H7Z",
  "flower": "M3,13A9,9 0 0,0 12,22C12,17 7.97,13 3,13M12,5.5A2.5,2.5 0 0,1 14.5,8A2.5,2.5 0 0,1 12,10.5A2.5,2.5 0 0,1 9.5,8A2.5,2.5 0 0,1 12,5.5M5.6,10.25A2.5,2.5 0 0,0 8.1,12.75C8.63,12.75 9.12,12.58 9.5,12.31C9.5,12.37 9.5,12.43 9.5,12.5A2.5,2.5 0 0,0 12,15A2.5,2.5 0 0,0 14.5,12.5C14.5,12.43 14.5,12.37 14.5,12.31C14.88,12.58 15.37,12.75 15.9,12.75C17.28,12.75 18.4,11.63 18.4,10.25C18.4,9.25 17.81,8.4 16.97,8C17.81,7.6 18.4,6.74 18.4,5.75C18.4,4.37 17.28,3.25 15.9,3.25C15.37,3.25 14.88,3.41 14.5,3.69C14.5,3.63 14.5,3.56 14.5,3.5A2.5,2.5 0 0,0 12,1A2.5,2.5 0 0,0 9.5,3.5C9.5,3.56 9.5,3.63 9.5,3.69C9.12,3.41 8.63,3.25 8.1,3.25A2.5,2.5 0 0,0 5.6,5.75C5.6,6.74 6.19,7.6 7.03,8C6.19,8.4 5.6,9.25 5.6,10.25M12,22A9,9 0 0,0 21,13C16,13 12,17 12,22Z",
  "folder-music": "M22 8V11H16.5V16.11C14.66 16.53 13.26 18.09 13.04 20H4C2.9 20 2 19.11 2 18V6C2 4.89 2.89 4 4 4H10L12 6H20C21.1 6 22 6.89 22 8M18.5 13V18.21C18.19 18.07 17.86 18 17.5 18C16.12 18 15 19.12 15 20.5S16.12 23 17.5 23 20 21.88 20 20.5V15H22V13H18.5Z",
  "folder-open": "M19,20H4C2.89,20 2,19.1 2,18V6C2,4.89 2.89,4 4,4H10L12,6H19A2,2 0 0,1 21,8H21L4,8V18L6.14,10H23.21L20.93,18.5C20.7,19.37 19.92,20 19,20Z",
  "format-align-center": "M3,3H21V5H3V3M7,7H17V9H7V7M3,11H21V13H3V11M7,15H17V17H7V15M3,19H21V21H3V19Z",
  "format-bold": "M13.5,15.5H10V12.5H13.5A1.5,1.5 0 0,1 15,14A1.5,1.5 0 0,1 13.5,15.5M10,6.5H13A1.5,1.5 0 0,1 14.5,8A1.5,1.5 0 0,1 13,9.5H10M15.6,10.79C16.57,10.11 17.25,9 17.25,8C17.25,5.74 15.5,4 13.25,4H7V18H14.04C16.14,18 17.75,16.3 17.75,14.21C17.75,12.69 16.89,11.39 15.6,10.79Z",
  "format-color-fill": "M19,11.5C19,11.5 17,13.67 17,15A2,2 0 0,0 19,17A2,2 0 0,0 21,15C21,13.67 19,11.5 19,11.5M5.21,10L10,5.21L14.79,10M16.56,8.94L7.62,0L6.21,1.41L8.59,3.79L3.44,8.94C2.85,9.5 2.85,10.47 3.44,11.06L8.94,16.56C9.23,16.85 9.62,17 10,17C10.38,17 10.77,16.85 11.06,16.56L16.56,11.06C17.15,10.47 17.15,9.5 16.56,8.94Z",
  "format-italic": "M10,4V7H12.21L8.79,15H6V18H14V15H11.79L15.21,7H18V4H10Z",
  "format-text": "M18.5,4L19.66,8.35L18.7,8.61C18.25,7.74 17.79,6.87 17.26,6.43C16.73,6 16.11,6 15.5,6H13V16.5C13,17 13,17.5 13.33,17.75C13.67,18 14.33,18 15,18V19H9V18C9.67,18 10.33,18 10.67,17.75C11,17.5 11,17 11,16.5V6H8.5C7.89,6 7.27,6 6.74,6.43C6.21,6.87 5.75,7.74 5.3,8.61L4.34,8.35L5.5,4H18.5Z",
  "format-underline": "M5,21H19V19H5V21M12,17A6,6 0 0,0 18,11V3H15.5V11A3.5,3.5 0 0,1 12,14.5A3.5,3.5 0 0,1 8.5,11V3H6V11A6,6 0 0,0 12,17Z",
  "fullscreen": "M5,5H10V7H7V10H5V5M14,5H19V10H17V7H14V5M17,14H19V19H14V17H17V14M10,17V19H5V14H7V17H10Z",
  "glass-wine": "M15.5,21.27L14.66,21.18C13.9,21.11 13.25,20.6 13,19.87C12.47,17.91 12.47,15.83 13,13.87C15.32,13.4 17,11.37 17,9C17,7 15,2 15,2H9C9,2 7,7 7,9C7,11.38 8.67,13.42 11,13.9C11.53,15.86 11.53,17.94 11,19.9C10.76,20.62 10.12,21.13 9.37,21.21L8.5,21.3C8.5,21.3 8,21.28 8,22H16C16,21.28 15.5,21.27 15.5,21.27M9.44,7L10.44,4H13.56L14.56,7H9.44Z",
  "head-cog": "M13 8.58C13.78 8.58 14.44 9.19 14.44 10S13.78 11.44 13 11.44 11.58 10.78 11.58 10 12.19 8.58 13 8.58M13 3C16.88 3 20 6.14 20 10C20 12.8 18.37 15.19 16 16.31V21H9V18H8C6.89 18 6 17.11 6 16V13H4.5C4.08 13 3.84 12.5 4.08 12.19L6 9.66C6.19 5.95 9.23 3 13 3M16 10C16 9.84 16 9.75 15.94 9.61L16.83 8.95C16.88 8.91 16.92 8.77 16.88 8.67L16.08 7.31C16.03 7.22 15.89 7.17 15.8 7.22L14.81 7.64C14.63 7.45 14.39 7.31 14.16 7.22L14 6.19C13.97 6.05 13.92 6 13.78 6H12.19C12.09 6 12 6.05 12 6.19L11.86 7.22C11.63 7.31 11.39 7.45 11.2 7.64L10.17 7.22C10.08 7.17 10 7.22 9.94 7.31L9.14 8.67C9.09 8.81 9.09 8.91 9.19 8.95L10.03 9.61C10.03 9.75 10 9.89 10 10C10 10.13 10.03 10.27 10.03 10.41L9.19 11.06C9.09 11.11 9.09 11.2 9.14 11.3L9.94 12.7C10 12.8 10.08 12.8 10.17 12.8L11.16 12.37C11.39 12.56 11.58 12.66 11.86 12.75L12 13.83C12 13.92 12.09 14 12.19 14H13.78C13.92 14 13.97 13.92 14 13.83L14.16 12.75C14.39 12.66 14.63 12.56 14.81 12.38L15.8 12.8C15.89 12.8 16.03 12.8 16.08 12.7L16.88 11.3C16.92 11.2 16.88 11.11 16.83 11.06L16 10.41V10Z",
  "heart": "M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z",
  "home": "M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z",
  "information": "M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z",
  "laptop": "M4,6H20V16H4M20,18A2,2 0 0,0 22,16V6C22,4.89 21.1,4 20,4H4C2.89,4 2,4.89 2,6V16A2,2 0 0,0 4,18H0V20H24V18H20Z",
  "magnify": "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z",
  "map-marker": "M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z",
  "moon-waning-crescent": "M2 12A10 10 0 0 0 15 21.54A10 10 0 0 1 15 2.46A10 10 0 0 0 2 12Z",
  "music": "M21,3V15.5A3.5,3.5 0 0,1 17.5,19A3.5,3.5 0 0,1 14,15.5A3.5,3.5 0 0,1 17.5,12C18.04,12 18.55,12.12 19,12.34V6.47L9,8.6V17.5A3.5,3.5 0 0,1 5.5,21A3.5,3.5 0 0,1 2,17.5A3.5,3.5 0 0,1 5.5,14C6.04,14 6.55,14.12 7,14.34V6L21,3Z",
  "music-clef-treble": "M13 11V7.5L15.2 5.29C16 4.5 16.15 3.24 15.59 2.26C15.14 1.47 14.32 1 13.45 1C13.24 1 13 1.03 12.81 1.09C11.73 1.38 11 2.38 11 3.5V6.74L7.86 9.91C6.2 11.6 5.7 14.13 6.61 16.34C7.38 18.24 9.06 19.55 11 19.89V20.5C11 20.76 10.77 21 10.5 21H9V23H10.5C11.85 23 13 21.89 13 20.5V20C15.03 20 17.16 18.08 17.16 15.25C17.16 12.95 15.24 11 13 11M13 3.5C13 3.27 13.11 3.09 13.32 3.03C13.54 2.97 13.77 3.06 13.88 3.26C14 3.46 13.96 3.71 13.8 3.87L13 4.73V3.5M11 11.5C10.03 12.14 9.3 13.24 9.04 14.26L11 14.78V17.83C9.87 17.53 8.9 16.71 8.43 15.57C7.84 14.11 8.16 12.45 9.26 11.33L11 9.5V11.5M13 18V12.94C14.17 12.94 15.18 14.04 15.18 15.25C15.18 17 13.91 18 13 18Z",
  "note-text": "M14,10H19.5L14,4.5V10M5,3H15L21,9V19A2,2 0 0,1 19,21H5C3.89,21 3,20.1 3,19V5C3,3.89 3.89,3 5,3M5,12V14H19V12H5M5,16V18H14V16H5Z",
  "palette": "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z",
  "pencil": "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z",
  "phone": "M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z",
  "play-circle": "M10,16.5V7.5L16,12M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z",
  "printer": "M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z",
  "refresh-circle": "M12 2A10 10 0 1 0 22 12A10 10 0 0 0 12 2M18 11H13L14.81 9.19A3.94 3.94 0 0 0 12 8A4 4 0 1 0 15.86 13H17.91A6 6 0 1 1 12 6A5.91 5.91 0 0 1 16.22 7.78L18 6Z",
  "run-fast": "M16.5,5.5A2,2 0 0,0 18.5,3.5A2,2 0 0,0 16.5,1.5A2,2 0 0,0 14.5,3.5A2,2 0 0,0 16.5,5.5M12.9,19.4L13.9,15L16,17V23H18V15.5L15.9,13.5L16.5,10.5C17.89,12.09 19.89,13 22,13V11C20.24,11.03 18.6,10.11 17.7,8.6L16.7,7C16.34,6.4 15.7,6 15,6C14.7,6 14.5,6.1 14.2,6.1L9,8.3V13H11V9.6L12.8,8.9L11.2,17L6.3,16L5.9,18L12.9,19.4M4,9A1,1 0 0,1 3,8A1,1 0 0,1 4,7H7V9H4M5,5A1,1 0 0,1 4,4A1,1 0 0,1 5,3H10V5H5M3,13A1,1 0 0,1 2,12A1,1 0 0,1 3,11H7V13H3Z",
  "selection": "M2,4C2,2.89 2.9,2 4,2H7V4H4V7H2V4M22,4V7H20V4H17V2H20A2,2 0 0,1 22,4M20,20V17H22V20C22,21.11 21.1,22 20,22H17V20H20M2,20V17H4V20H7V22H4A2,2 0 0,1 2,20M10,2H14V4H10V2M10,20H14V22H10V20M20,10H22V14H20V10M2,10H4V14H2V10Z",
  "skip-next": "M16,18H18V6H16M6,18L14.5,12L6,6V18Z",
  "skip-previous": "M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z",
  "snowflake": "M20.79,13.95L18.46,14.57L16.46,13.44V10.56L18.46,9.43L20.79,10.05L21.31,8.12L19.54,7.65L20,5.88L18.07,5.36L17.45,7.69L15.45,8.82L13,7.38V5.12L14.71,3.41L13.29,2L12,3.29L10.71,2L9.29,3.41L11,5.12V7.38L8.5,8.82L6.5,7.69L5.92,5.36L4,5.88L4.47,7.65L2.7,8.12L3.22,10.05L5.55,9.43L7.55,10.56V13.45L5.55,14.58L3.22,13.96L2.7,15.89L4.47,16.36L4,18.12L5.93,18.64L6.55,16.31L8.55,15.18L11,16.62V18.88L9.29,20.59L10.71,22L12,20.71L13.29,22L14.7,20.59L13,18.88V16.62L15.5,15.17L17.5,16.3L18.12,18.63L20,18.12L19.53,16.35L21.3,15.88L20.79,13.95M9.5,10.56L12,9.11L14.5,10.56V13.44L12,14.89L9.5,13.44V10.56Z",
  "spray": "M10,4H12V6H10V4M7,3H9V5H7V3M7,6H9V8H7V6M6,8V10H4V8H6M6,5V7H4V5H6M6,2V4H4V2H6M13,22A2,2 0 0,1 11,20V10A2,2 0 0,1 13,8V7H14V4H17V7H18V8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H13M13,10V20H18V10H13Z",
  "star": "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z",
  "stop-circle": "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M9,9H15V15H9",
  "vector-line": "M15,3V7.59L7.59,15H3V21H9V16.42L16.42,9H21V3M17,5H19V7H17M5,17H7V19H5",
  "volume-high": "M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z",
  "water": "M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",
  "waves": "M20,12H22V14H20C18.62,14 17.26,13.65 16,13C13.5,14.3 10.5,14.3 8,13C6.74,13.65 5.37,14 4,14H2V12H4C5.39,12 6.78,11.53 8,10.67C10.44,12.38 13.56,12.38 16,10.67C17.22,11.53 18.61,12 20,12M20,6H22V8H20C18.62,8 17.26,7.65 16,7C13.5,8.3 10.5,8.3 8,7C6.74,7.65 5.37,8 4,8H2V6H4C5.39,6 6.78,5.53 8,4.67C10.44,6.38 13.56,6.38 16,4.67C17.22,5.53 18.61,6 20,6M20,18H22V20H20C18.62,20 17.26,19.65 16,19C13.5,20.3 10.5,20.3 8,19C6.74,19.65 5.37,20 4,20H2V18H4C5.39,18 6.78,17.53 8,16.67C10.44,18.38 13.56,18.38 16,16.67C17.22,17.53 18.61,18 20,18Z",
  "weather-pouring": "M9,12C9.53,12.14 9.85,12.69 9.71,13.22L8.41,18.05C8.27,18.59 7.72,18.9 7.19,18.76C6.65,18.62 6.34,18.07 6.5,17.54L7.78,12.71C7.92,12.17 8.47,11.86 9,12M13,12C13.53,12.14 13.85,12.69 13.71,13.22L11.64,20.95C11.5,21.5 10.95,21.8 10.41,21.66C9.88,21.5 9.56,20.97 9.7,20.43L11.78,12.71C11.92,12.17 12.47,11.86 13,12M17,12C17.53,12.14 17.85,12.69 17.71,13.22L16.41,18.05C16.27,18.59 15.72,18.9 15.19,18.76C14.65,18.62 14.34,18.07 14.5,17.54L15.78,12.71C15.92,12.17 16.47,11.86 17,12M17,10V9A5,5 0 0,0 12,4C9.5,4 7.45,5.82 7.06,8.19C6.73,8.07 6.37,8 6,8A3,3 0 0,0 3,11C3,12.11 3.6,13.08 4.5,13.6V13.59C5,13.87 5.14,14.5 4.87,14.96C4.59,15.43 4,15.6 3.5,15.32V15.33C2,14.47 1,12.85 1,11A5,5 0 0,1 6,6C7,3.65 9.3,2 12,2C15.43,2 18.24,4.66 18.5,8.03L19,8A4,4 0 0,1 23,12C23,13.5 22.2,14.77 21,15.46V15.46C20.5,15.73 19.91,15.57 19.63,15.09C19.36,14.61 19.5,14 20,13.72V13.73C20.6,13.39 21,12.74 21,12A2,2 0 0,0 19,10H17Z",
  "web": "M16.36,14C16.44,13.34 16.5,12.68 16.5,12C16.5,11.32 16.44,10.66 16.36,10H19.74C19.9,10.64 20,11.31 20,12C20,12.69 19.9,13.36 19.74,14M14.59,19.56C15.19,18.45 15.65,17.25 15.97,16H18.92C17.96,17.65 16.43,18.93 14.59,19.56M14.34,14H9.66C9.56,13.34 9.5,12.68 9.5,12C9.5,11.32 9.56,10.65 9.66,10H14.34C14.43,10.65 14.5,11.32 14.5,12C14.5,12.68 14.43,13.34 14.34,14M12,19.96C11.17,18.76 10.5,17.43 10.09,16H13.91C13.5,17.43 12.83,18.76 12,19.96M8,8H5.08C6.03,6.34 7.57,5.06 9.4,4.44C8.8,5.55 8.35,6.75 8,8M5.08,16H8C8.35,17.25 8.8,18.45 9.4,19.56C7.57,18.93 6.03,17.65 5.08,16M4.26,14C4.1,13.36 4,12.69 4,12C4,11.31 4.1,10.64 4.26,10H7.64C7.56,10.66 7.5,11.32 7.5,12C7.5,12.68 7.56,13.34 7.64,14M12,4.03C12.83,5.23 13.5,6.57 13.91,8H10.09C10.5,6.57 11.17,5.23 12,4.03M18.92,8H15.97C15.65,6.75 15.19,5.55 14.59,4.44C16.43,5.07 17.96,6.34 18.92,8M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z",
  "white-balance-sunny": "M3.55 19.09L4.96 20.5L6.76 18.71L5.34 17.29M12 6C8.69 6 6 8.69 6 12S8.69 18 12 18 18 15.31 18 12C18 8.68 15.31 6 12 6M20 13H23V11H20M17.24 18.71L19.04 20.5L20.45 19.09L18.66 17.29M20.45 5L19.04 3.6L17.24 5.39L18.66 6.81M13 1H11V4H13M6.76 5.39L4.96 3.6L3.55 5L5.34 6.81L6.76 5.39M1 13H4V11H1M13 20H11V23H13",
};

function icon(name, cls = "") {
  const i = document.createElement("i");
  i.className = `kv-svg ${cls}`.trim();
  i.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${PATHS[name]}"/></svg>`;
  return i;
}

return { icon };
})();
/* qr.js */
const $qr = (() => {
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

function qrSvg(text) {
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

return { qrSvg };
})();
/* styles.js */
const $styles = (() => {
// 31 lyric animations. Every style returns { step(i) } where i is the word being sung.
// Lengths are in units: the stage is about 16 x 9 units (portrait: 9 wide).
const { icon } = $icons;

const OUT = "cubic-bezier(.16,1,.3,1)";
const BACK = "cubic-bezier(.34,1.56,.64,1)";
const INOUT = "cubic-bezier(.65,0,.35,1)";
const rnd = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

/* Words that travel between fixed places: slot(d) says where a word sits that is d words away. */
const slots = (cfg) => (S) => {
  const live = new Map();
  let trail, trailText = "";
  return {
    step(i) {
      const W = S.words, w = W[i];
      const lo = cfg.scope === "line" ? Math.max(w.first, i - (cfg.back ?? 0)) : i - (cfg.back ?? 0);
      const hi = i + (cfg.ahead || 0);
      const keep = new Set();
      const ms = Math.min(cfg.ms || 450, Math.max(200, w.dur * 850)); // fast words need fast moves
      for (let j = lo; j <= hi; j++) {
        if (!W[j]) continue;
        const p = cfg.slot(j - i, W[j], S, w);
        if (!p) continue;
        keep.add(j);
        let e = live.get(j);
        const fresh = !e;
        if (fresh) {
          e = cfg.make(W[j], S);
          S.root.append(e);
          live.set(j, e);
          S.enter(e, cfg.enter(j - i, W[j], S), p, ms, cfg.ease);
        } else S.pose(e, p, ms, cfg.ease);
        cfg.state?.(e, j - i, S, W[j], fresh);
      }
      for (const [j, e] of live) {
        if (keep.has(j)) continue;
        live.delete(j);
        S.pose(e, { ...e._p, ...(cfg.exit?.(j - i, S, W[j]) || { o: 0, b: 0.15 }) }, cfg.out || 320, cfg.exitEase || OUT);
        S.later(() => e.remove(), (cfg.out || 320) + 40);
      }
      if (cfg.trail) {
        const text = W.slice(Math.max(w.first, i - 2), i).map((x) => x.text).join(" ");
        if (text !== trailText) {
          trailText = text;
          if (trail) S.leave(trail, [{ opacity: 1 }, { opacity: 0 }], 160);
          trail = null;
          if (text) {
            trail = S.el("div", "kv-w", S.root, text);
            trail.style.cssText = `font-weight:700;color:var(--c);font-size:${S.fs(text, 0.72, { wt: 700 }) * S.u}px`;
            S.enter(trail, { o: 0, y: cfg.trail.y + 0.35 }, cfg.trail, 320);
          }
        }
      }
    },
  };
};

/* One layer per lyric line: build(S, line, box) returns { say(k, word) }. */
const byLine = (build) => (S) => {
  let id = -1, box, part;
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== id) {
        if (box) part.leave ? part.leave(box) : S.leave(box);
        id = w.line;
        box = S.el("div", "", S.root);
        box.style.cssText = "position:absolute;inset:0";
        part = build(S, S.lines[id], box, id);
      }
      part.say(w.k, w);
    },
  };
};

const cycle = (S, e, ms = 420) => S.anim(e, [{ filter: "blur(0px)" }, { filter: `blur(${S.u * 0.09}px)`, offset: 0.35 }, { filter: "blur(0px)" }], ms);
const extrude = (S, size, n, color, dx = 1, dy = 1) =>
  Array.from({ length: n }, (_, i) => `${((i + 1) * dx * size * S.u * 0.011).toFixed(2)}px ${((i + 1) * dy * size * S.u * 0.011).toFixed(2)}px 0 ${color}`).join(",");
const bulge = (S, e, amt = 0.42) => {
  const n = e.t.ls.length;
  e.t.ls.forEach((l, i) => {
    const q = n < 2 ? 0 : (i / (n - 1)) * 2 - 1;
    l.style.transform = `scaleY(${1 + amt * (1 - q * q)}) skewX(${(-q * 9).toFixed(1)}deg)`;
  });
};
/** A single font gets a stand-in, a list stays as it is. */
const fonts = (f) => (f.includes(",") ? f : `"${f}", sans-serif`);
const px = (S, v) => `${v * S.u}px`;

/* ---------- words in places ---------- */

const stackStyle = slots({
  back: 1, ahead: 1, ms: 430,
  make(w, S) {
    const e = S.word(w, { size: 2.3 });
    if (w.k === w.n - 1 && w.n > 1) {
      e.band = S.el("i", "kv-band", e.t);
      e.band.style.cssText = "inset:-.06em -.2em -.04em;transform:rotate(-1.5deg)";
    }
    return e;
  },
  slot: (d, w) => (d ? { y: d * 1.75, s: 0.3, c: w.k === w.n - 1 && w.n > 1 ? "--on" : "--c", k: d > 0 ? -8 : 0 } : { c: w.k === w.n - 1 && w.n > 1 ? "--on" : "--a" }),
  enter: (d) => ({ y: d * 1.75 + 1.1, s: 0.14, o: 0 }),
  exit: () => ({ y: -2.7, s: 0.12, o: 0 }),
  state: (e, d, S) => S.anim(e.t, [{ filter: "blur(0px)", transform: "scaleY(1)" }, { filter: `blur(${S.u * 0.1}px)`, transform: "scaleY(1.45)", offset: 0.28 }, { filter: "blur(0px)", transform: "scaleY(1)" }], 380),
});

const symbolsStyle = slots({
  back: 3, scope: "line", ms: 480,
  make: (w, S) => S.word(w, { size: 2.1, icon: true }),
  slot(d, w, S, cur) {
    const n = Math.min(3, cur.k);
    return d ? { y: -0.35 + n * 0.42 - 1.05 - (-d - 1) * 0.92, s: 0.42, c: "--c" } : { y: n * 0.42, r: (w.i % 2 ? 1 : -1) * 1.5, c: "--a" };
  },
  enter: () => ({ y: 1.9, o: 0, b: 0.22, s: 0.9 }),
  exit: () => ({ o: 0, b: 0.1 }),
});

const framesStyle = slots({
  back: 3, scope: "line", ms: 560,
  make(w, S) {
    const e = S.word(w, { size: 1.9, max: S.mw * 0.8 });
    e.frame = S.el("i", "kv-frame", e.t);
    S.el("i", "kv-sparkle", e.t, "✶");
    return e;
  },
  slot(d, w) {
    if (!d) return { y: 0.6, r: -4, c: "--a" };
    const at = [[-2.3, -1.15, 5], [1.9, -1.75, -3], [-0.7, -2.5, 4]][-d - 1];
    return { x: at[0] + rnd(w.i) * 0.5, y: at[1], r: at[2], s: 0.44, c: "--c" };
  },
  enter: () => ({ x: 3.6, y: 1.7, r: 16, s: 0.55, o: 0 }),
  exit: () => ({ y: -3.6, o: 0 }),
  state(e, d) { for (const n of e.t.children) { n.style.transition = "opacity .25s"; n.style.opacity = d ? 0 : 1; } },
});

const rollerStyle = slots({
  back: 1, ahead: 1, ms: 620, ease: "cubic-bezier(.4,.1,.15,1)",
  make: (w, S) => S.word(w, { size: 2.3, wt: 300 }),
  slot: (d, w) => (d ? { y: d * 1.55, s: 0.27, c: "--c" } : { r: w.i % 2 ? -3 : 3, c: "--a" }),
  enter: (d) => ({ y: d * 1.55 + 0.7, s: 0.08, o: 0 }),
  exit: () => ({ y: -2.2, s: 0.08, o: 0 }),
});

const stickerStyle = slots({
  back: 0, ms: 460, ease: BACK, out: 130, trail: { x: -0.7, y: -1.6, r: -7 },
  make(w, S) {
    const e = S.word(w, { size: 2.1, max: S.mw * 0.78 });
    e.style.color = "var(--on)";
    const b = S.el("i", "kv-band", e.t);
    b.style.cssText = "inset:-.12em -.3em -.1em;clip-path:polygon(0 12%,94% 0,100% 84%,4% 100%);transform-origin:0 50%";
    e.band = b;
    const tick = S.el("i", "", e.t, "〃");
    tick.style.cssText = "position:absolute;left:calc(100% + .22em);top:-.62em;font-size:.36em;font-style:normal;color:var(--b)";
    return e;
  },
  slot: () => ({ r: -7 }),
  enter: () => ({ s: 0.8, o: 0 }),
  exit: () => ({ o: 0 }),
  state(e, d, S, w, fresh) {
    if (fresh) S.anim(e.band, [{ transform: "scale(.12,.7)" }, { transform: "scale(1.14,.9)", offset: 0.45 }, { transform: "scale(.97,1.05)", offset: 0.7 }, { transform: "none" }], { duration: 640, easing: "ease-out" });
    if (fresh) S.anim(e.t, [{ transform: "scaleX(.7)" }, { transform: "scaleX(1.12)", offset: 0.45 }, { transform: "none" }], 640);
  },
});

const kickStyle = slots({
  back: 0, ms: 420, ease: BACK, out: 170,
  make(w, S) {
    const e = S.word(w, { size: [2.5, 1.8, 3][w.i % 3], wt: 900, icon: true, letters: true });
    return e;
  },
  slot: (d, w) => ({ c: "--a", x: (rnd(w.i) - 0.5) * 1.4, y: (rnd(w.i + 9) - 0.5) * 1.6 }),
  enter: (d, w) => ({ x: w.i % 2 ? 2.4 : -2.4, r: w.i % 2 ? 15 : -15, s: 0.72, o: 0 }),
  exit: (d, S, w) => ({ o: 0, x: w.i % 2 ? -2.6 : 2.6 }),
  state(e, d, S) {
    const n = e.t.ls.length;
    e.t.ls.forEach((l, i) => {
      const q = i - (n - 1) / 2;
      S.anim(l, [{ transform: "none" }, { transform: `translate(${q * 0.09}em,${q * q * 0.035 - 0.12}em) rotate(${q * 6}deg)`, offset: 0.4 }, { transform: "none" }], { duration: 620, delay: 60, easing: "ease-in-out" });
    });
  },
});

const outlinesStyle = slots({
  back: 0, ms: 420, out: 160, trail: { x: -0.5, y: -1.7 },
  make(w, S) {
    const e = S.word(w, { size: 2.2 });
    e.copies = [1, 2, 3, 4].map(() => S.el("span", "kv-echo", e.t, w.text));
    return e;
  },
  slot: () => ({ r: -4, y: 0.2, c: "--a" }),
  enter: () => ({ y: -0.5, r: 3, o: 0, s: 0.92 }),
  exit: () => ({ o: 0, y: 0.9 }),
  state(e, d, S, w) {
    e.copies.forEach((c, i) => {
      c.style.opacity = 0.75 - i * 0.17;
      S.anim(c, [{ transform: "none" }, { transform: `translate(${(i + 1) * 0.075}em,${-(i + 1) * 0.11}em) rotate(${(i + 1) * 1.4}deg)` }], { duration: 650 + w.dur * 500, easing: OUT, delay: i * 30 });
    });
  },
});

const reliefStyle = slots({
  back: 0, ms: 380, out: 200, trail: { x: -0.4, y: -1.7 },
  make(w, S) {
    const e = S.word(w, { size: 2.1, wt: 900 });
    e.t.style.textShadow = `${extrude(S, e.size, 5, "var(--b)", 1, 1)},${extrude(S, e.size, 10, "var(--c)", 1, 1)}`;
    S.el("i", "kv-sparkle", e.t, "✦");
    return e;
  },
  slot: () => ({ r: -6, y: 0.15, c: "--a" }),
  enter: () => ({ o: 0, x: 0.35, y: 0.5, s: 0.94 }),
  exit: () => ({ o: 0 }),
  state: (e, d, S, w) => S.anim(e.t, [{ transform: "none" }, { transform: "translate(-.03em,-.05em) rotate(1.4deg)" }], { duration: 500 + w.dur * 900, easing: "ease-out" }),
});

const bubblesStyle = slots({
  back: 2, scope: "line", ms: 520,
  make(w, S) {
    const e = S.word(w, { size: 1.55, max: S.mw * 0.62 });
    e.t.className = "kv-t kv-pill";
    e.t.append(icon("arrow-top-right", "kv-arrow"));
    return e;
  },
  slot: (d) => [{ x: 0.25, y: 0.7, c: "--on" }, { x: -0.6, y: -1.05, s: 0.5, o: 0.6, c: "--on" }, { x: 1.7, y: -1.95, s: 0.34, o: 0.36, c: "--on" }][-d],
  enter: () => ({ r: -9, s: 0.86, o: 0, y: 1.1 }),
  exit: () => ({ o: 0, y: -2.7, s: 0.2 }),
  state(e, d, S, w, fresh) { if (fresh) S.anim(e.t, [{ borderRadius: ".12em" }, { borderRadius: ".12em", offset: 0.25 }, { borderRadius: "1.2em" }], { duration: 620, easing: "ease-in-out" }); },
});

const speedStyle = (S) => {
  let kick = 1;
  const ps = Array.from({ length: 70 }, () => ({ a: Math.random() * 6.283, d: Math.random(), v: 0.25 + Math.random() }));
  let col = "";
  S.canvas((c, dt, w, h) => {
    col ||= S.css("--b") || "#fff";
    kick = Math.max(0.12, kick - dt * 2.2);
    c.strokeStyle = col;
    c.lineCap = "round";
    const R = Math.hypot(w, h) / 2;
    for (const p of ps) {
      p.d += dt * p.v * (0.25 + kick * 2.4);
      if (p.d > 1) { p.d = 0.08; p.a = Math.random() * 6.283; }
      const r = p.d * p.d * R, l = (0.01 + kick * 0.09) * R * p.d;
      c.globalAlpha = p.d * 0.8;
      c.lineWidth = 1 + p.d * 2;
      c.beginPath();
      c.moveTo(w / 2 + Math.cos(p.a) * r, h / 2 + Math.sin(p.a) * r);
      c.lineTo(w / 2 + Math.cos(p.a) * (r + l), h / 2 + Math.sin(p.a) * (r + l));
      c.stroke();
    }
  });
  const words = slots({
    ahead: 2, ms: 420, out: 380, exitEase: "cubic-bezier(.5,0,.9,.4)",
    make: (w, S) => S.word(w, { size: 2.6, wt: 900, icon: true }),
    slot: (d) => [{ y: 0.35, c: "--a" }, { x: 0.8, y: -1.45, s: 0.27, c: "--c" }, { x: -0.5, y: -2, s: 0.13, c: "--c", o: 0.7 }][d],
    enter: () => ({ s: 0.03, y: -2.2, o: 0 }),
    exit: () => ({ s: 4.2, y: 1.6, o: 0, b: 0.35 }),
    state: (e, d, S) => d || cycle(S, e.t, 360),
  })(S);
  return { step(i) { kick = 1; words.step(i); } };
};

const lensStyle = slots({
  back: 1, ahead: 1, ms: 440,
  make(w, S) {
    const e = S.word(w, { size: 2, letters: true, max: S.mw * 0.68 });
    bulge(S, e, 0.3);
    return e;
  },
  slot(d, w, S, cur) {
    const ph = cur.i % 3;
    if (!d) return ph === 2 ? { s: 1.45, c: "--b" } : { y: ph ? 0.85 : -0.85, c: "--a" };
    if (d === 1 && ph === 0) return { y: 1.15, o: 0.34, c: "--a" };
    if (d === -1 && ph === 1) return { y: -1.15, o: 0.34, c: "--a" };
    return null;
  },
  enter: (d, w) => (w.i % 3 === 2 ? { s: 0.7, sx: 1.7, o: 0, b: 0.4 } : { y: 2.2, o: 0, b: 0.2 }),
  exit: (d, S, w) => (w.i % 3 === 2 ? { sx: 1.7, o: 0, b: 0.4 } : { y: -2, o: 0, b: 0.25 }),
});

const lensSymbolsStyle = slots({
  back: 2, scope: "line", ms: 520,
  make(w, S) {
    const e = S.word(w, { size: 2.5, letters: true, icon: true });
    bulge(S, e, 0.4);
    return e;
  },
  slot: (d) => [{ y: 0.55, c: "--a" }, { y: -1.35, s: 0.4, c: "--c" }, { y: -2.15, s: 0.19, c: "--c" }][-d],
  enter: () => ({ y: 2.7, sy: 0.4, sx: 1.25, o: 0, b: 0.2 }),
  exit: () => ({ y: -2.7, s: 0.08, o: 0 }),
  state: (e, d, S) => cycle(S, e.t),
});

const twistStyle = slots({
  back: 2, scope: "line", ms: 620,
  make(w, S) {
    const e = S.word(w, { size: 2, wt: 900 });
    e.t.style.transition = "text-shadow .4s";
    return e;
  },
  slot: (d, w) => {
    const lead = w.k && w.k % 2 === 0;
    return [{ y: w.k ? -0.95 : 0, r: 5, c: lead ? "--b" : "--a" }, { y: 0.65, s: 0.62, r: -4, ry: 48, c: "--a", o: 0.8 }, { y: 1.75, s: 0.52, r: 6, ry: 148, c: "--a", o: 0.5 }][-d];
  },
  enter: () => ({ y: -2.4, rx: 80, ry: -50, o: 0 }),
  exit: () => ({ y: 2.7, ry: 230, s: 0.3, o: 0 }),
  state(e, d, S, w) { e.t.style.textShadow = !d && w.k ? extrude(S, e.size, 9, "var(--c)", -0.9, 0.9) : "none"; },
});

const orbitStyle = (S) => {
  const ring = S.el("div", "kv-w", S.root);
  ring.style.cssText = `width:${px(S, 6.6)};height:${px(S, 4.5)};border:${px(S, 0.05)} solid var(--b);border-radius:50%;opacity:.5`;
  let turn = 0;
  const words = slots({
    back: 4, ahead: 1, ms: 600, ease: "cubic-bezier(.35,.1,.15,1)",
    make: (w, S) => S.word(w, { size: 1.75, max: S.mw * 0.7 }),
    slot(d, w, S, cur) {
      if (w.line !== cur.line) return null;
      const finale = cur.k === cur.n - 1 && cur.n > 3;
      if (finale) {
        if (!d) return { y: 0.45, s: 1.45, c: "--b" };
        return d < -3 || d > 0 ? null : { x: (d + 2) * 2.1, y: -1.25, s: 0.38, c: "--a" };
      }
      return { 0: { y: 0.05, r: -2, c: "--a" }, 1: { y: 1.45, s: 0.5, r: 3, c: "--c" }, "-1": { x: 2.35, y: -0.95, r: 36, s: 0.5, c: "--a" }, "-2": { x: 0, y: -1.55, r: 2, s: 0.46, c: "--a" }, "-3": { x: -2.35, y: -0.95, r: -36, s: 0.5, c: "--a" }, "-4": { x: -3, y: 0.7, r: -80, s: 0.3, c: "--c", o: 0.5 } }[d];
    },
    enter: () => ({ y: 2.4, s: 0.2, o: 0 }),
    exit: () => ({ s: 0.1, o: 0 }),
  })(S);
  S.pose(ring, { r: 0, o: 0.5 }, 0);
  return {
    step(i) {
      const w = S.words[i], finale = w.k === w.n - 1 && w.n > 3;
      turn += 34;
      S.pose(ring, { r: turn, o: finale ? 0 : 0.5, s: finale ? 0.4 : 0.55 + Math.min(4, w.k) * 0.14, sx: 1 + 0.12 * (i % 2) }, 700, INOUT);
      words.step(i);
    },
  };
};

/* ---------- whole lines ---------- */

// Words flow like a paragraph; look(e, k) styles each one
const flow = (S, line, box, { size, wt = 800, up, family, stretch, letters, width = 7.5, align = "flex-start", gap = ".02em .26em" }) => {
  const cam = S.el("div", "kv-cam", box);
  cam.style.cssText = `display:flex;flex-wrap:wrap;align-items:baseline;justify-content:${align};gap:${gap};width:${px(S, width)};font-size:${px(S, 1)};line-height:1.02`;
  const es = line.words.map((w, k) => {
    const e = S.el("div", "kv-t", cam);
    const text = up ? w.text.toUpperCase() : w.text;
    const sz = S.fs(text, typeof size === "function" ? size(k, w) : size, { wt, family, stretch, max: width });
    e.style.cssText = `font-size:${px(S, sz)};font-weight:${wt};letter-spacing:-.02em;opacity:0;${family ? `font-family:${fonts(family)};` : ""}${stretch ? `font-stretch:${stretch};` : ""}`;
    if (letters) S.split(e, text);
    else e.textContent = text;
    return e;
  });
  return { cam, es };
};

const focusStyle = byLine((S, line, box, id) => {
  const { cam, es } = flow(S, line, box, { size: 1.5, width: 8.4 });
  const tilt = id % 2 ? 3 : -3;
  return {
    say(k) {
      es.forEach((e, j) => { if (j < k) { e.style.color = "var(--a)"; e.style.opacity = j < k - 3 ? 0.35 : 1; } });
      const e = es[k];
      e.style.color = "var(--b)";
      e.style.opacity = 1;
      S.anim(e, [{ filter: `blur(${S.u * 0.22}px)`, opacity: 0, transform: "translateX(.4em)" }, { filter: "blur(0px)", opacity: 1, transform: "none" }], 420);
      const near = es.slice(Math.max(0, k - 2), k + 1);
      S.camera(cam, near, { max: k ? 1.7 : 1.1, fw: 0.78, fh: 0.6, r: tilt, ms: 800, ease: "cubic-bezier(.3,.7,.2,1)" });
    },
  };
});

const stampStyle = byLine((S, line, box, id) => {
  const { cam, es } = flow(S, line, box, { size: (k) => ((k + id) % 2 ? 2.9 : 1.15), wt: 800, letters: true, width: 9.5 });
  es.forEach((e, k) => { e.style.rotate = `${(k + id) % 2 ? (k % 4 < 2 ? -7 : 6) : 1}deg`; });
  return {
    say(k) {
      es.forEach((e, j) => { if (j < k) { e.style.transition = "opacity .3s"; e.style.opacity = 0.2; } });
      const e = es[k];
      e.style.color = ["var(--c)", "var(--b)", "var(--a)", "var(--b)"][(k + id) % 4];
      e.style.opacity = 1;
      e.ls.forEach((l, i) => S.anim(l, [{ transform: "translateY(-.5em) scale(.1)", opacity: 0 }, { transform: "translateY(.05em) scale(1.12)", opacity: 1, offset: 0.65 }, { transform: "none", opacity: 1 }], { duration: 330, delay: i * 38, easing: "ease-out" }));
      S.camera(cam, k ? [es[k - 1], e] : e, { max: 1.25, fw: 0.84, ms: 600 });
    },
    leave(b) { S.leave(b, [{ transform: "none", opacity: 1 }, { transform: "translateY(12%)", opacity: 0 }], 300); },
  };
});

const accordionStyle = byLine((S, line, box) => {
  const cam = S.el("div", "kv-cam", box);
  cam.style.cssText = `font-family:"KV Archivo";font-size:${px(S, 1.35)};line-height:1.04;text-align:center;width:max-content;padding:.1em .3em`;
  const per = S.vw < 11 ? 2 : line.words.length > 6 ? 4 : 3;
  let row;
  const es = line.words.map((w, k) => {
    if (k % per === 0) { row = S.el("div", "", cam); row.style.whiteSpace = "nowrap"; }
    const e = S.el("span", "", row, w.text);
    e.row = Math.floor(k / per);
    e.style.cssText = "display:inline-block;margin:0 .13em;opacity:0;font-stretch:62%;font-weight:300;font-style:oblique 10deg";
    return e;
  });
  return {
    say(k) {
      es.forEach((e, j) => { if (j < k) { e.style.color = es[k].row - e.row > 1 ? "var(--c)" : "var(--a)"; } });
      const e = es[k];
      e.style.opacity = 1;
      e.style.color = "var(--b)";
      e.style.fontStretch = "104%";
      e.style.fontWeight = 760;
      S.camera(cam, es.slice(0, k + 1), { max: 2.6, fw: 0.68, fh: 0.7, ms: 620 });
      S.anim(e, [{ fontStretch: "62%", fontWeight: 300, opacity: 0 }, { fontStretch: "125%", fontWeight: 900, opacity: 1, offset: 0.45 }, { fontStretch: "104%", fontWeight: 760, opacity: 1 }], { duration: 640, easing: "ease-in-out" });
    },
  };
});

const flapsStyle = byLine((S, line, box) => {
  const cam = S.el("div", "kv-cam", box);
  cam.style.cssText = `width:${px(S, 5)};transform-style:preserve-3d`;
  const es = line.words.map((w, k) => {
    const t = w.text.toUpperCase();
    const size = S.fs(t, 2.3, { wt: 900, family: "KV Archivo", max: 5 });
    const e = S.el("div", "", cam);
    const inner = S.el("div", "", e, t);
    e.style.cssText = `perspective:${px(S, 9)};display:none;margin-bottom:${px(S, 0.04)}`;
    inner.style.cssText = `font:900 ${px(S, size)}/.84 "KV Archivo";text-align:center;transform-origin:50% 0;letter-spacing:-.02em;padding-top:.06em`;
    e.inner = inner;
    e.skew = k % 2 ? -7 : 7;
    return e;
  });
  return {
    say(k) {
      es.forEach((e, j) => { e.style.transition = "opacity .3s"; e.style.opacity = j < k ? 0.36 : 1; });
      const e = es[k];
      e.style.display = "block";
      e.style.color = "var(--a)";
      S.anim(e.inner, [{ transform: `skewY(${e.skew}deg) rotateX(-96deg)`, opacity: 0.2 }, { transform: `skewY(${e.skew}deg) rotateX(14deg)`, opacity: 1, offset: 0.6 }, { transform: `skewY(${e.skew}deg) rotateX(0deg)`, opacity: 1 }], { duration: 520, easing: "ease-out" });
      S.camera(cam, es.slice(Math.max(0, k - 3), k + 1), { max: 1.6, fh: 0.74, fw: 0.8, ms: 520 });
    },
  };
});

const slopeStyle = byLine((S, line, box, id) => {
  const cam = S.el("div", "kv-cam", box);
  cam.style.width = px(S, 9);
  let y = 0;
  const es = line.words.map((w, k) => {
    const t = w.text.toUpperCase();
    const size = S.fs(t, 2.5, { wt: 800, family: "KV Archivo", stretch: "condensed", max: 5.4 });
    const e = S.el("div", "", cam);
    const right = (k + id) % 2;
    e.style.cssText = `position:absolute;white-space:nowrap;font:800 ${px(S, size)}/.9 "KV Archivo";font-stretch:66%;letter-spacing:-.03em;top:${px(S, y)};${right ? `left:${px(S, 3.4)}` : `left:${px(S, 0.6 * (k % 3))}`};color:var(${["--c", "--a", "--b"][k % 3]});display:none;rotate:${[-5, -13, 8, -10][k % 4]}deg`;
    S.split(e, t);
    y += size * 0.72;
    return e;
  });
  return {
    say(k) {
      const e = es[k];
      e.style.display = "block";
      S.anim(e, [{ transform: "translateY(1.6em) scale(1.25)" }, { transform: "none" }], 620);
      e.ls.forEach((l, i) => S.anim(l, [{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: i * 45 }));
      S.camera(cam, es.slice(Math.max(0, k - 3), k + 1), { max: 1.5, fw: 0.8, fh: 0.74, ms: 640 });
    },
  };
});

const rideStyle = byLine((S, line, box, id) => {
  const cut = line.words.length < 2 ? 1 : Math.ceil(line.words.length / 2);
  const parts = [line.words.slice(0, cut), line.words.slice(cut)];
  const tilt = id % 2 ? 4 : -4;
  const mk = (ws, thin) => {
    const text = ws.map((w) => w.text).join(" ");
    const e = S.el("div", "kv-w", box, text);
    const wt = thin ? 300 : 800;
    e.style.fontWeight = wt;
    e.style.fontSize = px(S, S.fs(text, thin ? 2 : 2.2, { wt }));
    e.style.opacity = 0;
    return e;
  };
  let one, two;
  return {
    say(k) {
      if (!one) { one = mk(parts[0], true); S.enter(one, { y: 1.4, s: 0.55, o: 0 }, { r: tilt, c: "--a" }, 900); }
      if (k >= cut && !two) {
        two = mk(parts[1], false);
        S.pose(one, { y: -1.05, r: tilt, c: "--a", o: 0.55 }, 900, INOUT);
        S.enter(two, { y: 2.6, s: 0.4, o: 0 }, { y: 0.95, r: tilt, c: "--b" }, 900);
      }
    },
    leave(b) { S.leave(b, [{ transform: "none", opacity: 1 }, { transform: "translateY(-14%) scale(1.06)", opacity: 0 }], 420); },
  };
});

const COMMON = /^(the|a|an|and|or|of|to|in|on|at|is|it|i|im|i'm|my|me|we|be|by|for|so|no|under|over|with|der|die|das|den|dem|ein|eine|und|oder|ich|du|er|sie|es|wir|ist|im|am|an|auf|in|zu|mit|von|so|was|wie|dass)$/i;
const posterStyle = byLine((S, line, box) => {
  const cam = S.el("div", "kv-cam", box);
  cam.style.cssText = `display:flex;align-items:center;gap:${px(S, 0.55)};padding:${px(S, 0.4)};width:max-content`;
  const last = line.words.length - 1;
  let host;
  const es = line.words.map((w, k) => {
    const small = COMMON.test(w.text.replace(/[^\p{L}']/gu, "")) && k !== last && last > 0;
    if (small && host && !host.tag) {
      const e = S.el("div", "kv-tape", host, w.text);
      e.style.cssText = `position:absolute;left:28%;top:34%;font-size:.42em;rotate:7deg;font-weight:800;opacity:0;letter-spacing:-.01em`;
      host.tag = e;
      e.host = host;
      e.small = true;
      return e;
    }
    const e = S.el("div", small ? "kv-tape" : "", cam, w.text);
    const size = small ? 1 : S.fs(w.text, 3.6, { max: S.mw * 0.86 });
    e.style.cssText = `position:relative;white-space:nowrap;font-weight:800;letter-spacing:-.03em;font-size:${px(S, size)};line-height:1.05;opacity:0;${small ? "writing-mode:vertical-rl" : `color:var(--a);text-shadow:${extrude(S, size, 4, "var(--c)", 1, 1)}`}`;
    e.small = small;
    host = small ? null : e;
    return e;
  });
  return {
    say(k) {
      const e = es[k];
      e.style.transition = "none";
      e.style.opacity = 1;
      if (e.small) {
        S.anim(e, [{ transform: "scale(1.9) rotate(-14deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.2,1.4,.4,1)" });
        if (e.host) { e.host.style.transition = "color .25s"; e.host.style.color = "color-mix(in srgb, var(--a) 45%, transparent)"; }
      } else {
        S.anim(e, [{ transform: "translateX(1.1em)", opacity: 0 }, { transform: "none", opacity: 1 }], 380);
        es.forEach((o, j) => { if (j < k && !o.host) { o.style.transition = "opacity .3s"; o.style.opacity = 0.35; } });
      }
      S.camera(cam, e.host || e, { max: 1.15, fw: 0.86, ms: 520 });
    },
  };
});

const tilesStyle = byLine((S, line, box, id) => {
  if (id % 2 === 0) {
    let old;
    return {
      say(k, w) {
        if (old) S.leave(old, [{ opacity: 1 }, { opacity: 0, transform: "scale(.4) translateX(-60%)" }], 260);
        const e = S.el("div", "", box);
        e.style.cssText = "position:absolute;inset:0";
        const t = S.el("div", "kv-w", e);
        t.style.transform = "translate(-50%,-50%)";
        S.split(t, w.text);
        const size = Math.min(S.vh * 0.72, (S.vw * 1.35) / Math.max(1, w.text.length * 0.52));
        t.style.fontSize = px(S, size);
        t.style.color = "var(--a)";
        t.ls.forEach((l, i) => S.anim(l, [{ opacity: 0, transform: "translateY(.16em) rotate(9deg)", filter: `blur(${S.u * 0.2}px)` }, { opacity: 1, transform: `rotate(${(i % 3) - 1}deg)`, filter: "blur(0px)" }], { duration: 340, delay: i * 40 }));
        const over = Math.max(0, w.text.length * 0.52 * size - S.vw * 0.94) / 2;
        S.anim(e, [{ transform: `translateX(${over * S.u}px) scale(.82)` }, { transform: `translateX(${-over * S.u}px) scale(1.05)` }], { duration: Math.max(500, w.dur * 1000), easing: "ease-in-out" });
        const ic = S.icon(w);
        if (ic) { ic.style.cssText = `position:absolute;right:${px(S, 0.7)};top:${px(S, 1.3)};font-size:${px(S, 1.3)};color:var(--b)`; e.append(ic); }
        old = e;
      },
    };
  }
  const n = line.words.length, cols = S.vw < 11 ? 1 : 2, rows = Math.ceil(n / cols);
  const back = S.el("div", "", box);
  back.style.cssText = "position:absolute;inset:0;background:var(--b);opacity:.1";
  const tiles = [];
  return {
    say(k, w) {
      const r = Math.floor(k / cols), solo = k === n - 1 && n % cols === 1;
      const split = 0.5 + (rnd(id * 7 + r) - 0.5) * 0.34;
      const left = k % cols === 0;
      const e = S.el("div", "kv-tile", box, w.text);
      const width = solo || cols === 1 ? 1 : left ? split : 1 - split;
      const h = 84 / rows;
      e.style.cssText = `left:${(left || solo ? 0 : split) * 100}%;width:${width * 100}%;top:${8 + r * h}%;height:${h}%;background:var(--b);font-size:${px(S, S.fs(w.text, Math.min(2.4, (S.vh * h) / 170), { wt: 700, max: S.vw * width * 0.84 }))};transform-origin:${left ? "0" : "100%"} 50%`;
      tiles.forEach((t) => { t.style.transition = "background .35s,color .35s"; t.style.background = "color-mix(in srgb, var(--b) 24%, transparent)"; t.style.color = "var(--a)"; });
      tiles.push(e);
      const ic = S.icon(w);
      if (ic) { ic.style.cssText = "position:absolute;right:.3em;top:.4em;font-size:.45em"; e.append(ic); }
      S.anim(e, [{ transform: "scaleX(0)", color: "transparent" }, { transform: "scaleX(1.03)", offset: 0.6 }, { transform: "none" }], 460);
    },
  };
});

const bendStyle = byLine((S, line, box, id) => {
  let old, group = -1, ws = [], e;
  const next = (k) => {
    const g = Math.floor(k / 2);
    if (g === group) return false;
    group = g;
    ws = line.words.slice(g * 2, g * 2 + 2);
    if (old) S.leave(old, [{ transform: "none", opacity: 1 }, { transform: "scaleY(0)", opacity: 0 }], 170);
    old = e = S.el("div", "", box);
    e.style.cssText = "position:absolute;inset:0";
    return true;
  };
  return {
    say(k) {
      const fresh = next(k), kind = (group + id) % 4, text = ws.map((w) => w.text).join(" ");
      const j = k - group * 2;
      if (kind === 3) {
        const t = S.el("div", "kv-w", e, ws[j].text);
        const many = ws.length > 1;
        t.style.fontSize = px(S, S.fs(ws[j].text, 2.6, { max: many ? S.vw * 0.43 : S.mw }));
        S.enter(t, { y: j ? 3 : -3, o: 0, r: j ? -30 : 30 }, { x: many ? (j ? 0.225 : -0.225) * S.vw : 0, y: j ? 0.35 : -0.35, r: j ? 8 : -8, c: j ? "--c" : "--b" }, 620, BACK);
        return;
      }
      if (!fresh) {
        if (e.main) S.anim(e.main, [{ transform: "scale(1,1)" }, { transform: "scale(1.05,.84)", offset: 0.35 }, { transform: "scale(1,1)" }], 420);
        e.words?.[j] && (e.words[j].style.opacity = 1);
        return;
      }
      const t = S.el("div", "kv-w", e);
      const m = S.el("div", "", t);
      e.main = m;
      e.words = ws.map((w, n) => {
        const s = S.el("span", "", m, (n ? " " : "") + w.text);
        s.style.cssText = `white-space:pre;transition:opacity .15s;opacity:${n ? 0.18 : 1}`;
        return s;
      });
      t.style.fontSize = px(S, S.fs(text, 4.2, { max: S.vw * 0.92 }));
      if (kind === 1) {
        const b = S.el("i", "kv-band", t);
        b.style.cssText = `inset:-.5em -.9em;border-radius:.08em/.3em`;
        t.style.fontSize = px(S, S.fs(text, 2.4, { max: S.vw * 0.62 }));
        S.anim(b, [{ transform: "scale(.2,1.4)" }, { transform: "scale(1.06,.94)", offset: 0.6 }, { transform: "none" }], 560);
      }
      S.pose(t, { c: ["--b", "--on", "--a"][kind] }, 0);
      S.anim(m, [{ transform: "scale(1.5,.05)" }, { transform: "scale(.94,1.35)", offset: 0.5 }, { transform: "scale(1,1)" }], 520);
      if (kind === 2) S.anim(t, [{ letterSpacing: "-.02em" }, { letterSpacing: ".03em" }], { duration: 900 });
    },
  };
});

const tickerStyle = byLine((S, line, box, id) => {
  const kind = id % 3;
  let old;
  if (kind === 0) {
    const pill = S.el("div", "kv-w", box);
    pill.style.cssText = `width:${px(S, 5)};height:${px(S, 1.5)};background:var(--b);border-radius:9em`;
    S.pose(pill, { b: 0.22 }, 0);
    const belt = S.el("div", "", box, `${line.text}  ·  `.repeat(8));
    belt.style.cssText = `position:absolute;top:calc(50% - ${px(S, 1.75)});left:0;white-space:pre;font-size:${px(S, 0.55)};font-weight:500;color:var(--c)`;
    S.anim(belt, [{ transform: "translateX(-4%)" }, { transform: "translateX(-34%)" }], { duration: 16000, easing: "linear" });
    const b2 = belt.cloneNode(true);
    b2.style.top = `calc(50% + ${px(S, 1.15)})`;
    box.append(b2);
    S.anim(b2, [{ transform: "translateX(-34%)" }, { transform: "translateX(-4%)" }], { duration: 16000, easing: "linear" });
  }
  return {
    say(k, w) {
      if (old) { const o = old; S.pose(o, { ...o._p, x: kind === 0 ? -3 : 0, o: 0, b: 0.15 }, 240); S.later(() => o.remove(), 260); }
      const e = (old = S.word(w, { size: [1.05, 2.4, 0.95][kind], wt: kind === 0 ? 400 : 800, max: kind === 0 ? 4.4 : S.mw * 0.8 }));
      box.append(e);
      if (kind === 0) S.enter(e, { x: 3, o: 0 }, { c: "--on" }, 380);
      else if (kind === 1) {
        const b = S.el("i", "kv-band", e.t);
        b.style.cssText = "inset:-.02em -.12em;opacity:.28;border:.03em solid var(--b);transform-origin:0 50%";
        S.enter(e, { s: 0.55 }, { c: "--a" }, 420);
        S.anim(b, [{ transform: "scaleX(0)" }, { transform: "none" }], { duration: Math.min(700, 200 + w.dur * 500), easing: "ease-out" });
      } else S.enter(e, { sy: 3.4, o: 0, b: 0.12 }, { c: "--a" }, 300);
    },
  };
});

/* ---------- pages, scenes, screens ---------- */

const filler = (S, from, chars) => {
  let t = "", i = from;
  while (t.length < chars && S.lines.length) { t += `${S.lines[((i % S.lines.length) + S.lines.length) % S.lines.length].text} `; i++; }
  return t;
};

const paperVars = (S) => {
  S.root.style.setProperty("--pt", "color-mix(in srgb, var(--a) 40%, #3a2f33)");
  S.root.style.setProperty("--ph", "#1d1216");
  S.root.style.background = "color-mix(in srgb, var(--b) 12%, #e9e6ee)";
};

const newspaperStyle = (S) => {
  paperVars(S);
  const rows = [-3.1, -2.35, 1.15, 1.85, 2.65].map((y, n) => {
    const e = S.el("div", "kv-fill", S.root);
    e.style.cssText += `top:calc(50% + ${px(S, y)});font-size:${px(S, 0.5)};color:var(--pt);filter:blur(${S.u * [0.09, 0.05, 0, 0.02, 0.08][n]}px);opacity:${[0.4, 0.55, 0.9, 0.75, 0.45][n]}`;
    return e;
  });
  let row;
  S.el("div", "kv-grain", S.root);
  return {
    step(i) {
      const w = S.words[i], W = S.words;
      row?.remove();
      row = S.el("div", "kv-clip-row", S.root);
      const add = (t, css) => { const e = S.el("span", "", row, t); e.style.cssText = css; return e; };
      const side = `font-size:${px(S, 0.62)};color:var(--pt);font-weight:400`;
      const cut = Math.floor(w.k / 2) * 2, pair = [W[cut + w.first], w.k % 2 ? w : null].filter(Boolean).map((x) => x.text).join(" ");
      const room = S.vw < 11 ? 0 : 2;
      if (room) add(W.slice(Math.max(0, w.first + cut - room), w.first + cut).map((x) => x.text).join(" "), side);
      const t = add(pair, `background:var(--b);color:#2a0f06;font-weight:800;padding:.02em .22em .08em;font-size:${px(S, S.fs(pair, 1.35, { max: S.vw * 0.46 }))}`);
      if (room) add(W.slice(i + 1, i + 1 + room).map((x) => x.text).join(" "), side);
      S.anim(t, [{ transform: `scale(${w.k % 2 ? 1.08 : 1.28}) rotate(${i % 2 ? 2 : -2}deg)` }, { transform: "none" }], 240);
      S.anim(row, [{ marginLeft: `${(rnd(i) - 0.5) * S.u}px` }, { marginLeft: "0px" }], 300);
      rows.forEach((e, n) => {
        const full = filler(S, w.line + n * 3 + (i % 4), 110);
        e.textContent = full.slice(0, S.vw < 11 ? 38 : 54 + Math.floor(rnd(i + n) * 14));
        e.style.marginLeft = `${(rnd(i * 3 + n) - 0.5) * S.u * 1.4}px`;
        e.style.fontWeight = rnd(i + n * 5) > 0.72 ? 800 : 400;
      });
    },
  };
};

const markerStyle = (S) => {
  paperVars(S);
  let id = -1, page, marks;
  const build = (n) => {
    const p = S.el("div", "kv-page");
    p.style.cssText = `font-size:${px(S, S.vw < 11 ? 0.62 : 0.68)};left:50%;top:0;width:${px(S, S.vw * 1.9)};margin-left:${px(S, S.vw * -0.95)}`;
    p.append(`${filler(S, n + 9, 1100)}`);
    const cur = S.el("span", "cur", p);
    marks = S.lines[n].words.map((w, k) => { const m = S.el("mark", "", cur, w.text + (k < S.lines[n].words.length - 1 ? " " : "")); m.style.transitionDuration = `${Math.min(0.6, w.dur)}s`; return m; });
    p.append(` ${filler(S, n + 23, 1300)}`);
    S.root.prepend(p);
    cur.style.cssText = `display:inline-block;max-width:${S.W * 0.86}px`; // keeps the phrase in one piece
    p.y = S.H / 2 - cur.offsetTop - cur.offsetHeight / 2;
    const room = S.W * 0.4;
    p.x = Math.max(-room, Math.min(room, p.offsetWidth / 2 - cur.offsetLeft - cur.offsetWidth / 2));
    p.style.transformOrigin = `${p.offsetWidth / 2 - p.x}px ${S.H / 2 - p.y}px`;
    p.style.transform = `translate(${p.x}px,${p.y}px) rotate(-1.2deg)`;
    return p;
  };
  S.el("div", "kv-grain", S.root);
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== id) {
        id = w.line;
        const old = page;
        page = build(id);
        if (old) {
          S.anim(old, [{ transform: `translate(${old.x}px,${old.y}px) rotate(-1.2deg)`, filter: "blur(0px)", opacity: 1 }, { transform: `translate(${old.x}px,${old.y - S.H * 0.7}px) rotate(-1.2deg)`, filter: `blur(${S.u * 0.2}px)`, opacity: 0 }], { duration: 300, easing: "ease-in" });
          S.anim(page, [{ transform: `translate(${page.x}px,${page.y + S.H * 0.7}px) rotate(-1.2deg)`, filter: `blur(${S.u * 0.2}px)`, opacity: 0 }, { transform: `translate(${page.x}px,${page.y}px) rotate(-1.2deg)`, filter: "blur(0px)", opacity: 1 }], 460);
          S.later(() => old.remove(), 320);
        }
      }
      marks[w.k]?.classList.add("on");
    },
  };
};

const chromeStyle = (S) => {
  let id = -1, box;
  const bg = S.el("div", "", S.root);
  bg.style.cssText = "position:absolute;inset:0;transition:background .12s";
  return {
    step(i) {
      const w = S.words[i], g = w.first + Math.floor(w.k / 2) * 2, kind = (Math.floor(w.k / 2) + w.line) % 3;
      if (g !== id) {
        id = g;
        box?.remove();
        bg.style.background = ["#000", "#f6f6f6", "radial-gradient(56% 78% at 50% 50%, #fff 60%, #bdbdbd 100%)"][kind];
        box = S.el("div", "kv-w", S.root);
        const text = S.words.slice(g, Math.min(g + 2, w.first + w.n)).map((x) => x.text).join(" ");
        box.wide = S.fs(text.toUpperCase(), kind === 2 ? 1.05 : 3, { wt: 700, family: kind === 2 ? "KV Outfit" : "KV Bodoni", max: S.mw * 0.94 });
        box.style.fontSize = px(S, box.wide);
        S.pose(box, { sy: kind === 2 ? 1 : 1.55 }, 0);
        S.anim(box, [{ scale: "1.06" }, { scale: "1" }], { duration: 1800, easing: "ease-out" });
      }
      const e = S.el("span", kind === 2 ? "" : "kv-silver", box, (i > g ? " " : "") + w.text);
      e.style.whiteSpace = "pre";
      if (kind === 2) e.style.cssText = "white-space:pre;color:#1a1a1a;font-weight:500;letter-spacing:-.01em;text-shadow:-.5em 0 .1em rgba(0,0,0,.14)";
      else e.style.backgroundImage = kind ? "linear-gradient(100deg,#000 10%,#777 32%,#111 48%,#8a8a8a 70%,#000)" : "linear-gradient(100deg,#555 8%,#fff 30%,#8b8b8b 47%,#f4f4f4 66%,#777)";
      S.anim(e, [{ opacity: 0, clipPath: "inset(-10% 100% -10% 0)" }, { opacity: 1, clipPath: "inset(-10% -5% -10% 0)" }], { duration: 330, easing: "ease-out" });
    },
  };
};

const typing = (S, e, text, ms) => {
  // reveal characters with a timer so the caret follows
  if (S.jump) return void (e.textContent += text);
  const chars = [...text];
  const base = e.textContent;
  let n = 0;
  const each = Math.max(14, Math.min(70, ms / chars.length));
  const tick = () => { e.textContent = base + chars.slice(0, ++n).join(""); if (n < chars.length) S.later(tick, each); };
  tick();
};

const codeStyle = (S) => {
  const list = S.el("div", "kv-cam", S.root);
  let id = -1, rows = [], cur;
  const place = () => {
    rows.forEach((r, k) => {
      const d = rows.length - 1 - k;
      r.style.transition = S.jump ? "none" : `transform .45s ${OUT}, opacity .45s, filter .45s`;
      r.style.transform = `translate(-50%,-50%) translate(${S.W / 2}px,${S.H / 2 - (d ? 0.55 + d * 0.72 : 0) * S.u}px) scale(${d ? 0.5 : 1})`;
      r.style.opacity = [1, 0.55, 0.28, 0][Math.min(3, d)];
      r.style.filter = d > 1 ? `blur(${S.u * 0.03 * d}px)` : "none";
    });
    while (rows.length > 4) rows.shift().remove();
  };
  const shape = (l, n) => {
    const ws = l.words.map((w) => w.text.replace(/[.,;!?]+$/, ""));
    const c = ws.length, kind = c < 2 ? 0 : n % 3;
    return ws.map((t, k) => (kind === 0 ? [k ? " " : "// ", t, ""] : kind === 1 ? [k === 0 ? "" : k === c - 1 ? "(" : ".", t, k === c - 1 ? ")" : ""] : [k ? ". " : "", t, k === c - 1 ? ";" : ""]));
  };
  let bits;
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== id) {
        id = w.line;
        cur?.querySelector(".kv-block")?.remove();
        bits = shape(S.lines[id], id);
        cur = S.el("div", "", list);
        const full = bits.flat().join("");
        const icons = S.lines[id].words.filter((x) => S.icon(x)).length;
        cur.style.cssText = `position:absolute;white-space:pre;font-weight:700;letter-spacing:-.01em;font-size:${px(S, S.fs(full, 1.25, { max: S.mw * 0.92 - icons * 1.2 }))};color:var(${["--c", "--a", "--b"][id % 3]})`;
        S.el("span", "kv-block", cur);
        rows.push(cur);
        place();
      }
      const end = cur.querySelector(".kv-block"), [pre, text, post] = bits[w.k];
      end.before(pre);
      const ic = S.icon(w);
      if (ic) end.before(ic);
      const t = S.el("span", "");
      end.before(t);
      typing(S, t, text + post, w.dur * 700);
    },
  };
};

const searchBoxStyle = byLine((S, line, box, id) => {
  const kind = id % 3;
  if (kind === 0) {
    const f = S.el("div", "kv-w", box);
    f.style.fontSize = px(S, S.fs(`${line.text}      `, 0.95, { wt: 500, max: S.mw * 0.86 }));
    const field = S.el("div", "kv-field", f);
    field.style.minWidth = "11em";
    const t = S.el("span", "", field);
    S.el("i", "kv-caret", field);
    const go = icon("arrow-up");
    field.append(go);
    go.style.cssText = "margin-left:auto;font-style:normal;width:1.35em;height:1.35em;border-radius:50%;background:var(--b);color:var(--on);display:grid;place-items:center;font-size:.85em";
    S.enter(f, { y: 0.8, s: 0.9, o: 0 }, { r: -1 }, 420);
    return { say: (k, w) => typing(S, t, (k ? " " : "") + w.text, w.dur * 700) };
  }
  if (kind === 1) {
    const c = S.el("div", "kv-w", box);
    c.style.cssText = `font-size:${px(S, S.vw < 11 ? 0.85 : 1.05)};width:${px(S, Math.min(8.5, S.mw))}`;
    S.pose(c, {}, 0);
    const list = S.el("div", "", c);
    const f = S.el("div", "kv-field", c);
    f.style.cssText = "margin-top:.6em;height:1.7em;opacity:.92";
    S.el("i", "kv-caret", f);
    let t;
    return {
      say(k, w) {
        if (k % 2 === 0) {
          const b = S.el("div", "kv-bubble", list);
          t = S.el("span", "", b);
          S.anim(b, [{ transform: "scale(.4) translateY(1em)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: BACK });
        }
        typing(S, t, (k % 2 ? " " : "") + w.text, w.dur * 500);
      },
    };
  }
  const spot = S.el("div", "kv-w", box);
  spot.style.cssText = `width:${px(S, 9)};height:${px(S, 9)};border-radius:50%;background:radial-gradient(closest-side,#0b0708 35%,transparent)`;
  S.enter(spot, { s: 0.3, o: 0 }, {}, 700);
  const text = S.el("div", "", box);
  text.style.cssText = "position:absolute;inset:0";
  const { cam, es } = flow(S, line, text, { size: (k) => [1.1, 0.75, 1.5][k % 3], wt: 700, width: 5.6, align: "center" });
  return {
    say(k) {
      es[k].style.opacity = 1;
      es[k].style.color = k % 3 === 1 ? "#fff" : k % 3 ? "var(--b)" : "var(--a)";
      S.anim(es[k], [{ opacity: 0, filter: `blur(${S.u * 0.15}px)`, transform: "scale(1.5)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], 380);
      S.camera(cam, es.slice(0, k + 1), { max: 1.2, fw: 0.5, fh: 0.42, ms: 500 });
    },
  };
});

const titleCardsStyle = byLine((S, line, box, id) => {
  const kind = id % 4;
  const cw = Math.min(S.vw * 0.9, 11.5), ch = Math.min(S.vh * 0.74, cw * 0.62);
  const wrap = S.el("div", "kv-w", box);
  wrap.style.fontSize = px(S, 1);
  const card = S.el("div", "kv-card", wrap);
  const dark = kind === 1;
  card.style.cssText = `width:${px(S, cw)};height:${px(S, ch)};background:${dark ? "#0e0f15" : "#eceaef"};color:${dark ? "var(--a)" : "#1d1216"};letter-spacing:-.01em`;
  S.enter(wrap, { s: 0.94, o: 0 }, {}, 380);
  const label = (css, size, max = cw * 0.86) => {
    const e = S.el("div", "", card);
    e.style.cssText = `position:absolute;white-space:pre;font-weight:800;font-size:${px(S, S.fs(line.text, size, { max }))};${css}`;
    return e;
  };
  if (kind === 0) {
    const t = label("left:50%;top:50%;transform:translate(-50%,-50%)", 1.3);
    const s = S.el("span", "", t);
    S.el("i", "kv-caret", t).style.setProperty("--caret", "#2a7fff");
    let flip = false;
    return {
      say(k, w) {
        if (k === 0) s.style.background = "color-mix(in srgb, var(--b) 55%, transparent)";
        const p = k === 0 ? s : S.el("span", "");
        if (k) t.lastChild.before(p);
        typing(S, p, (k ? " " : "") + w.text, w.dur * 700);
        if (!flip && k >= line.words.length / 2) { flip = true; card.style.background = "#0e0f15"; t.style.color = "var(--a)"; }
      },
    };
  }
  if (kind === 1) {
    // a small map: the route grows with every word
    const n = line.words.length, pts = [[8, 88]];
    for (let k = 0; k < n; k++) { const [x, y] = pts.at(-1); const st = 84 / n; pts.push(k % 2 ? [x + st * 0.6, y] : [x + st * 1.1, y - Math.min(60 / n + 8, y - 14)]); }
    const last = pts.at(-1);
    const roads = Array.from({ length: 9 }, (_, k) => `<path d="M${k * 13 - 4} 0 L${k * 13 + 6 * rnd(id + k)} 100 M0 ${k * 13 + 3} L100 ${k * 13 - 5 * rnd(id * 3 + k)}"/>`).join("");
    card.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><g stroke="var(--c)" stroke-opacity=".28" stroke-width=".5" fill="none">${roads}</g><path class="r" d="M${pts.map((p) => p.join(" ")).join(" L")}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="var(--b)" stroke-width="1.6" stroke-linejoin="round"/></svg>`);
    const route = card.querySelector(".r");
    const pin = icon("map-marker");
    card.append(pin);
    pin.style.cssText = `position:absolute;left:${last[0]}%;top:${last[1]}%;transform:translate(-50%,-92%);font-size:${px(S, 1.1)};color:var(--a);opacity:0`;
    const t = label(`left:${px(S, 0.45)};bottom:${px(S, 0.35)};text-shadow:0 0 .3em #0e0f15,0 0 .2em #0e0f15`, 1);
    let len = 0;
    const total = pts.slice(1).reduce((a, p, k) => a + Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]), 0);
    return {
      say(k, w) {
        S.el("span", "", t, (k ? " " : "") + w.text);
        len += Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]) / total;
        route.style.transition = S.jump ? "none" : `stroke-dashoffset ${Math.max(0.25, Math.min(1.2, w.dur))}s ease-out`;
        route.style.strokeDashoffset = 1 - len;
        if (k === n - 1) { pin.style.opacity = 1; S.anim(pin, [{ translate: "0 -1.4em" }, { translate: "0 0" }], { duration: 420, easing: BACK }); }
      },
    };
  }
  if (kind === 2) {
    const t = label(`left:${px(S, 0.5)};bottom:${px(S, 0.35)}`, 1.1);
    return {
      say(k, w) {
        S.el("span", "", t, (k ? " " : "") + w.text);
        if (k > 5) return;
        const p = S.el("div", "kv-photo");
        t.before(p);
        if (S.song?.cover) p.style.backgroundImage = `url("${S.song.cover}")`;
        p.style.backgroundPosition = `${rnd(k + id) * 100}% ${rnd(k * 3 + id) * 100}%`;
        p.style.backgroundSize = `${130 + rnd(k) * 130}%`;
        const end = `translate(-50%,-50%) translate(${(rnd(k + 2) - 0.5) * 12}%,${(rnd(k + 5) - 0.5) * 8}%) rotate(${(rnd(k + id * 2) - 0.5) * 22}deg)`;
        S.anim(p, [{ transform: `${end} translateY(130%) rotate(24deg)` }, { transform: end }], 480);
      },
    };
  }
  const rows = Array.from({ length: 9 }, (_, k) => {
    const e = S.el("div", "kv-wall", card, `${line.text}   `.repeat(12));
    e.style.cssText += `;top:${k * 13 - 8}%;font-size:${px(S, 0.72)};rotate:-7deg;color:${k === 4 ? "#1d1216" : "var(--c)"};opacity:${1 - Math.abs(k - 4) * 0.17}`;
    S.anim(e, [{ transform: `translateX(${k % 2 ? -12 : 0}%)` }, { transform: `translateX(${k % 2 ? 0 : -12}%)` }], { duration: 14000, easing: "linear" });
    return e;
  });
  let pill;
  return {
    say(k, w) {
      pill?.remove();
      pill = S.word(w, { size: 1.7, max: cw * 0.7 });
      card.append(pill);
      S.el("i", "kv-band", pill.t).style.cssText = "inset:-.12em -.4em;border-radius:1em";
      S.enter(pill, { s: 0.7, o: 0 }, { c: "--on" }, 260, BACK);
      rows[4].style.color = "var(--a)";
    },
  };
});

const starrySkyStyle = (S) => {
  let col = "", kick = 0;
  const stars = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random(), p: Math.random() * 6 }));
  S.canvas((c, dt, w, h) => {
    col ||= S.css("--b") || "#fff";
    kick = Math.max(0, kick - dt * 1.5);
    c.fillStyle = col;
    for (const s of stars) {
      s.p += dt * (1 + s.r);
      s.x = (s.x + dt * 0.006 * (0.3 + s.r) * (1 + kick * 8)) % 1;
      c.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(s.p));
      const z = (1 + s.r * 2.4) * (1 + kick * 0.6);
      c.fillRect(s.x * w, s.y * h, z, z);
    }
  });
  const lines = byLine((S, line, box, id) => {
    const n = line.words.length, kind = id % 3, R = Math.min(S.vw * 0.36, 4.6);
    const len = line.words.map((w) => w.text.length + 1.2), sum = len.reduce((a, b) => a + b, 0);
    let run = 0;
    const mids = len.map((l) => (run += l) - l / 2).map((m) => m / sum);
    const small = Math.min(0.62, 10.5 / (sum * 1.15), 0.62 * (S.vw / 14));
    // free places on the sky: arc, zigzag or ring
    const at = (k) => {
      const q = n < 2 ? 0.5 : mids[k];
      if (kind === 0) { const a = Math.PI * (1.08 + q * 0.84); return [Math.cos(a) * R * 1.12, Math.sin(a) * R * 0.72 + 2, ((a - Math.PI * 1.5) * 180) / Math.PI * 0.62]; }
      if (kind === 1) return [(q - 0.5) * R * 1.9, (k % 2 ? 1 : -1) * 1.05, (rnd(id + k) - 0.5) * 22];
      const a = -Math.PI / 2 + (k / Math.max(3, n)) * Math.PI * 2;
      return [Math.cos(a) * R * 1.05, Math.sin(a) * 2.35, (rnd(k) - 0.5) * 14];
    };
    const svg = `<svg style="position:absolute;inset:0;width:100%;height:100%"><path d="M${line.words.map((_, k) => { const p = at(k); return `${S.W / 2 + p[0] * S.u} ${S.H / 2 + p[1] * S.u}`; }).join(" L")}" fill="none" stroke="var(--b)" stroke-width="${S.u * 0.045}" stroke-dasharray="${S.u * 0.22} ${S.u * 0.2}" opacity=".5"/></svg>`;
    box.insertAdjacentHTML("beforeend", svg);
    S.anim(box.firstChild, [{ opacity: 0 }, { opacity: 1 }], 900);
    const es = [];
    const max = Math.max(2.2, (R * 2.5) / Math.max(1, Math.min(n, 4)));
    return {
      say(k, w) {
        kick = 1;
        es.forEach((e, j) => { const p = at(j); S.pose(e, { x: p[0], y: p[1], r: p[2], s: small, c: "--c", o: 0.85 }, 520); });
        const e = S.word(w, { size: 2.2, max: S.mw * 0.6, letters: true });
        e.t.classList.add("kv-dotted");
        e.style.filter = "none";
        box.append(e);
        es.push(e);
        const p = at(k), big = Math.min(1.3, Math.max(0.8, (max * 1.5) / e.wide));
        const lim = Math.max(0, S.vw / 2 - (e.wide * big) / 2 - 0.3);
        S.enter(e, { s: big * 1.5, o: 0 }, { x: Math.max(-lim, Math.min(lim, p[0])), y: p[1], r: p[2] * 0.6, s: big, c: "--a" }, 420);
        e.t.ls.forEach((l, i) => S.anim(l, [{ opacity: 0 }, { opacity: 1 }], { duration: 120, delay: i * 35 }));
      },
      leave(b) { S.leave(b, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(1.15) rotate(5deg)", filter: `blur(${S.u * 0.25}px)` }], 420); },
    };
  })(S);
  return { step: (i) => lines.step(i) };
};

const STYLES = [
  { id: "stack", name: { en: "Stack", de: "Stapel" }, make: stackStyle },
  { id: "symbols", name: { en: "Symbols", de: "Symbole" }, make: symbolsStyle },
  { id: "frames", name: { en: "Frames", de: "Rahmen" }, make: framesStyle },
  { id: "roller", name: { en: "Roller", de: "Rolle" }, make: rollerStyle },
  { id: "tiles", name: { en: "Tiles", de: "Kacheln" }, make: tilesStyle },
  { id: "slope", name: { en: "Slope", de: "Schräg" }, make: slopeStyle },
  { id: "sticker", name: { en: "Sticker", de: "Aufkleber" }, make: stickerStyle },
  { id: "stamp", name: { en: "Stamp", de: "Stempel" }, make: stampStyle },
  { id: "bend", name: { en: "Bend", de: "Biegung" }, make: bendStyle },
  { id: "kick", name: { en: "Kick", de: "Rückstoß" }, make: kickStyle },
  { id: "accordion", name: { en: "Accordion", de: "Akkordeon" }, make: accordionStyle },
  { id: "lens", name: { en: "Lens", de: "Linse" }, make: lensStyle },
  { id: "lens-symbols", name: { en: "Lens with symbols", de: "Linse mit Symbolen" }, make: lensSymbolsStyle },
  { id: "ride", name: { en: "Ride", de: "Kamerafahrt" }, make: rideStyle },
  { id: "orbit", name: { en: "Orbit", de: "Umlauf" }, make: orbitStyle },
  { id: "focus", name: { en: "Focus", de: "Fokus" }, make: focusStyle },
  { id: "starry-sky", name: { en: "Starry sky", de: "Sternenhimmel" }, make: starrySkyStyle },
  { id: "outlines", name: { en: "Outlines", de: "Umrisse" }, make: outlinesStyle },
  { id: "relief", name: { en: "Relief", de: "Relief" }, make: reliefStyle },
  { id: "flaps", name: { en: "Flaps", de: "Klappen" }, make: flapsStyle },
  { id: "twist", name: { en: "Twist", de: "Drehung" }, make: twistStyle },
  { id: "speed", name: { en: "Speed", de: "Tempo" }, make: speedStyle },
  { id: "poster", name: { en: "Poster", de: "Plakat" }, make: posterStyle },
  { id: "ticker", name: { en: "Ticker", de: "Laufschrift" }, make: tickerStyle },
  { id: "newspaper", name: { en: "Newspaper", de: "Zeitung" }, make: newspaperStyle },
  { id: "chrome", name: { en: "Chrome", de: "Chrom" }, make: chromeStyle },
  { id: "marker", name: { en: "Marker", de: "Textmarker" }, make: markerStyle },
  { id: "bubbles", name: { en: "Bubbles", de: "Sprechblasen" }, make: bubblesStyle },
  { id: "search-box", name: { en: "Search box", de: "Suchfeld" }, make: searchBoxStyle },
  { id: "code", name: { en: "Code", de: "Code" }, make: codeStyle },
  { id: "title-cards", name: { en: "Title cards", de: "Titelkarten" }, make: titleCardsStyle },
];

return { OUT, BACK, INOUT, rnd, byLine, fonts, px, STYLES };
})();
/* styles-3d.js */
const $styles_3d = (() => {
// Lyric animations with real depth: the words stand in a room, and the room moves.
// Same rules as in styles.js: every style returns { step(i) }, lengths are in units.
const { BACK, INOUT, OUT, byLine, px, rnd } = $styles;

const MID = " translate(-50%,-50%)";
const at = (S, x, y, z) => `translate3d(${x * S.u}px,${y * S.u}px,${z * S.u}px)`;
const dark = (v, p) => `color-mix(in srgb, var(${v}) ${p}%, #07050c)`;
const quick = (w, ms) => Math.min(ms, Math.max(180, w.dur * 850)); // fast words need fast moves
// typeface of a line: say = the text as it is set, type = its css, fit = the size at which it stays inside max
const say = (f, t) => (f.up ? t.toLocaleUpperCase("de") : t);
const type = (f) => `font-family:${f.family};font-weight:${f.wt};font-stretch:${f.stretch || "normal"};letter-spacing:${f.ls || "-.02em"};`;
const fit = (S, f, text, size, max = S.mw) => S.fs(say(f, text), size * (f.k || 1), { ...f, max });
const wide = (S, f, text) => 1 / fit(S, f, text, 1e9, 1);
/** Gives a word its own pair of colours. */
const tint = (S, e, n) => { e.style.setProperty("--a", S.tone(n)); e.style.setProperty("--b", S.tone(n + 1)); return e; };
const tall = (S) => S.vw < 11;

/** A stage with a vanishing point. The returned world is moved, the things in it stay where they are. */
const space = (S, parent, deep) => {
  const v = S.el("div", "kv-space", parent);
  v.style.perspective = px(S, deep);
  const world = S.el("div", "kv-world", v);
  world.view = v;
  return world;
};
const put = (S, parent, text, size, css = "") => {
  const e = S.el("div", "kv-p", parent, text);
  e.style.cssText = `font-size:${px(S, size)};${css}`;
  return e;
};
const move = (S, e, t, ms, ease = OUT) => {
  e.style.transition = !ms || S.jump ? "none" : `transform ${ms}ms ${ease}, opacity ${Math.round(ms * 0.6)}ms ease`;
  e.style.transform = t;
};
/** Letters with thickness: chunky 16-bit voxel extrusion layers behind the front face. */
const solid = (S, parent, f, text, size, { n = 8, deep = 1.05 } = {}) => {
  const g = S.el("div", "kv-world kv-free", parent);
  for (let i = n - 1; i >= 0; i--) {
    const e = put(S, g, say(f, text), size, type(f) + (i ? `color:${dark("--b", 76 - (i / n) * 44)}` : ""));
    e.classList.add(i ? "kv-lay" : "kv-grad");
    e.style.transform = at(S, 0, 0, (0.5 - i / (n - 1)) * deep) + MID;
  }
  return g;
};
/** Shared crisp pixel-dithered horizontal bands + integer-snapped square pixel stars behind 3D scenes. */
const pxBack = (S, n = 24) => {
  const colors = [0, 1, 2, 3, 4, 5].map((k) => S.css(`--t${k}`) || "#f2e9d8");
  const pts = Array.from({ length: n }, (_, k) => ({
    x: rnd(k * 5 + 1),
    y: rnd(k * 9 + 3),
    s: k % 4 === 0 ? 4 : 2,
    c: k % 3 === 0 ? colors[k % colors.length] : "#f2efe8",
    ph: rnd(k * 13 + 2) * 6.28,
  }));
  let clock = 0;
  S.canvas((g, dt, w, h) => {
    clock += dt;
    g.imageSmoothingEnabled = false;
    const bandH = Math.max(12, Math.floor(h / 18));
    for (let row = 0; row * bandH < h; row++) {
      g.fillStyle = row % 2 === 0 ? "rgba(255,255,255,0.022)" : "rgba(0,0,0,0.075)";
      g.fillRect(0, row * bandH, w, bandH);
    }
    for (const p of pts) {
      g.globalAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(clock * 2.2 + p.ph));
      g.fillStyle = p.c;
      g.fillRect(Math.floor(p.x * w), Math.floor(p.y * h), p.s, p.s);
    }
    g.globalAlpha = 1;
  });
};
const stars = (S, n = 80) => {
  const p = Array.from({ length: n }, () => [Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() + 0.03]);
  const st = { v: 0.1 }, color = [0, 1, 2, 3, 4, 5].map((k) => S.css(`--t${k}`));
  S.canvas((g, dt, w, h) => {
    g.imageSmoothingEnabled = false;
    st.v += (0.09 - st.v) * Math.min(1, dt * 3);
    for (let k = 0; k < p.length; k++) {
      const q = p[k];
      g.fillStyle = color[k % 6];
      if ((q[2] -= st.v * dt) < 0.04) q[2] = 1;
      const raw = (0.026 * S.u) / q[2];
      const r = raw > 5 ? 6 : raw > 3 ? 4 : 2;
      g.globalAlpha = Math.min(0.82, 1.05 - q[2]);
      g.fillRect(Math.floor(w / 2 + ((q[0] / q[2]) * w) / 3), Math.floor(h / 2 + ((q[1] / q[2]) * h) / 3), r, r);
    }
    g.globalAlpha = 1;
  });
  return st;
};
/** Keeps the things near i alive: make(j) builds one, show(e, d, fresh) says how it looks d steps away. */
const around = (S, count, back, ahead, make, show) => {
  const live = new Map();
  return (i) => {
    for (const [j, e] of live) if (j < i - back || j > i + ahead) { live.delete(j); e.remove(); }
    for (let j = Math.max(0, i - back); j <= Math.min(count - 1, i + ahead); j++) {
      const fresh = !live.has(j);
      if (fresh) live.set(j, make(j));
      show(live.get(j), j - i, fresh, j);
    }
  };
};
/** A line whose words light up one after the other. */
const words = (S, e, line, f, n) => {
  e.textContent = "";
  return line.words.map((w, k) => { if (k) e.append(" "); return tint(S, S.el("span", "kv-say", e, say(f, w.text)), n + k); });
};
const light = (es, k) => es.forEach((e, j) => {
  e.style.color = j <= k ? "var(--a)" : "";
  e.classList.toggle("now", j === k);
  e.classList.toggle("kv-px-active", j === k);
});

/* ---------- one word at a time ---------- */

const block = (S) => {
  pxBack(S, 28);
  const world = space(S, S.root, 10);
  let old;
  return {
    step(i) {
      const w = S.words[i], d = i % 2 ? 1 : -1;
      if (old) {
        const o = old;
        S.anim(o, [{ transform: `${at(S, d * 8, 0, -7)} rotateX(0deg) rotateY(${d * 125}deg) scale3d(.02,.02,.02)` }], { duration: 230, easing: "cubic-bezier(.5,.1,.8,.6)" });
        S.later(() => o.remove(), 230);
      }
      const f = S.face(w.line), g = (old = tint(S, solid(S, world, f, w.text, fit(S, f, w.text, 3, S.mw * 0.84)), i));
      const total = Math.max(760, w.dur * 1000 + 350), into = quick(w, 480) / total;
      S.anim(g, [
        { transform: `${at(S, -d * 5, 1.5, -10)} rotateX(-75deg) rotateY(${-d * 100}deg) scale3d(.1,.1,.1)`, easing: OUT },
        { transform: `${at(S, 0, 0, 0)} rotateX(11deg) rotateY(${d * 36}deg) scale3d(1,1,1)`, offset: into, easing: "ease-in-out" },
        { transform: `${at(S, 0, 0, 0.3)} rotateX(-8deg) rotateY(${-d * 22}deg) scale3d(1,1,1)` },
      ], { duration: total, easing: "linear" });
    },
  };
};

const fold = (S) => {
  pxBack(S, 24);
  const world = space(S, S.root, 9);
  let old;
  // a paper strip: every letter hangs on the edge of the one before it
  const bend = (j, a) => `rotateY(${j ? (j % 2 ? -2 : 2) * a : a}deg)`;
  return {
    step(i) {
      const w = S.words[i], ms = quick(w, 520);
      if (old) {
        const o = old;
        o.parts.forEach((p, j) => S.anim(p, [{ transform: bend(j, 88) }], { duration: 210, easing: "ease-in" }));
        S.anim(o, [{ transform: `${at(S, 0, -4.6, -5)} rotateX(50deg) rotateY(0deg)` }], { duration: 300, easing: "ease-in" });
        S.later(() => o.remove(), 290);
      }
      const g = (old = S.el("div", "kv-world kv-free", world));
      const f = S.face(w.line), ls = [...say(f, w.text)], size = fit(S, f, w.text, 2.6, S.mw * 0.78 * (1 - Math.min(0.18, ls.length * 0.012)));
      let parent = g, sum = 0;
      g.parts = ls.map((c, j) => {
        const p = S.el("div", "kv-fold", parent, c), own = S.tone(i + j);
        p.style.cssText = `${type(f)}letter-spacing:0;font-size:${px(S, size)};left:${j ? "100%" : 0};background:${j % 2 ? `color-mix(in srgb, ${own} 80%, #000)` : own}`;
        sum += p.offsetWidth;
        parent = p;
        return p;
      });
      const d = i % 2 ? 1 : -1, end = `${at(S, -(sum / S.u) * 0.485, 0, 0)} rotateX(${-12 * d}deg) rotateY(${7 * d}deg)`;
      S.anim(g, [{ transform: `${at(S, 0, 2.6, -4)} rotateX(-60deg) rotateY(0deg)` }, { transform: end }], ms);
      g.parts.forEach((p, j) => S.anim(p, [{ transform: bend(j, 88) }, { transform: bend(j, 13) }], { duration: ms + 160, easing: "cubic-bezier(.3,1.25,.5,1)" }));
    },
  };
};

const shatter = (S) => {
  const sparks = [];
  const colors = [0, 1, 2, 3, 4, 5].map((k) => S.css(`--t${k}`) || "#f2e9d8");
  S.canvas((g, dt, w, h) => {
    g.imageSmoothingEnabled = false;
    const bandH = Math.max(12, Math.floor(h / 18));
    for (let row = 0; row * bandH < h; row++) {
      g.fillStyle = row % 2 === 0 ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.07)";
      g.fillRect(0, row * bandH, w, bandH);
    }
    for (let k = sparks.length - 1; k >= 0; k--) {
      const p = sparks[k];
      p.life += dt;
      if (p.life >= p.max) { sparks.splice(k, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += h * 0.24 * dt;
      g.globalAlpha = Math.max(0, 1 - p.life / p.max);
      g.fillStyle = p.c;
      g.fillRect(Math.floor(p.x), Math.floor(p.y), p.s, p.s);
    }
    g.globalAlpha = 1;
  });
  const world = space(S, S.root, 8);
  let old;
  const spin = (n, a) => `rotateX(${(rnd(n) - 0.5) * a}deg) rotateY(${(rnd(n + 3) - 0.5) * a}deg) rotateZ(${(rnd(n + 7) - 0.5) * a * 0.6}deg)`;
  return {
    step(i) {
      const w = S.words[i], ms = quick(w, 560);
      for (let k = 0; k < 18; k++) {
        const ang = (k / 18) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
        const spd = (0.14 + Math.random() * 0.36) * Math.min(S.W, S.H);
        sparks.push({ x: S.W / 2, y: S.H / 2, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - S.H * 0.08, s: k % 3 === 0 ? 5 : 3, c: colors[(i + k) % colors.length], life: 0, max: 0.45 + Math.random() * 0.3 });
      }
      if (sparks.length > 160) sparks.splice(0, sparks.length - 160);
      if (old) {
        const o = old;
        o.ls.forEach((l, j) => {
          const q = j - (o.ls.length - 1) / 2;
          S.anim(l, [{ transform: `${at(S, q * 0.9 + (rnd(i + j) - 0.5) * 4, (rnd(i * 3 + j) - 0.5) * 7, 4.5 + rnd(j + i) * 2)} ${spin(i + j * 5, 300)}`, opacity: 0 }], { duration: 380, easing: "cubic-bezier(.4,0,.9,.6)" });
        });
        S.later(() => o.remove(), 390);
      }
      const f = S.face(w.line), e = (old = put(S, world, null, fit(S, f, w.text, 3, S.mw * 0.86), type(f)));
      e.classList.add("kv-free");
      S.split(e, say(f, w.text)).forEach((l, j) => { l.style.color = S.tone(i + j); l.style.textShadow = "4px 4px 0 #09080c"; });
      const d = i % 2 ? 1 : -1, t = (a) => `rotateX(${a * 0.3}deg) rotateY(${a}deg)${MID}`;
      S.anim(e, [{ transform: t(-14 * d) }, { transform: t(14 * d) }], { duration: Math.max(900, w.dur * 1000 + 300), easing: "ease-in-out" });
      e.ls.forEach((l, j) => S.anim(l, [
        { transform: `${at(S, (rnd(i * 7 + j) - 0.5) * 13, (rnd(i * 5 + j * 3) - 0.5) * 9, -9 + rnd(j * 9 + i) * 12)} ${spin(i * 11 + j, 720)}`, opacity: 0 },
        { opacity: 1, offset: 0.45 },
        { transform: `${at(S, 0, 0, 0)} rotateX(0deg) rotateY(0deg) rotateZ(0deg)`, opacity: 1 },
      ], { duration: ms, delay: Math.min(140, j * 14) * (ms / 560) }));
    },
  };
};

/* ---------- a line at a time ---------- */

const cube = (S) => {
  pxBack(S, 22);
  return byLine((S, line, box, id) => {
    const roll = id % 2 === 1, W = roll ? Math.min(11, S.vw * 0.8) : Math.min(6, S.vw * 0.62), H = roll ? 3.4 : 3.9, D = roll ? H : W, f = S.face(id);
    const world = tint(S, space(S, box, 13), id);
    const face = (w, h, t) => {
      const e = S.el("div", "kv-face", world);
      e.style.cssText = `${type(f)}width:${px(S, w)};height:${px(S, h)};transform:${t}${MID}`;
      return e;
    };
    const side = [0, 1, 2, 3].map((n) => face(W, H, `${roll ? `rotateX(${-90 * n}deg)` : `rotateY(${90 * n}deg)`} translateZ(${px(S, D / 2)})`));
    for (const q of [1, -1]) face(D, roll ? H : D, `${roll ? `rotateY(${90 * q}deg)` : `rotateX(${90 * q}deg)`} translateZ(${px(S, (roll ? W : H) / 2)})`).style.background = dark("--b", 58);
    const fill = (j) => {
      const w = line.words[j], e = tint(S, side[((j % 4) + 4) % 4], id + j);
      e.textContent = w ? say(f, w.text) : "";
      e.style.fontSize = px(S, w ? fit(S, f, w.text, roll ? 2.5 : 1.9, W * 0.88) : 1);
    };
    let last = null;
    return {
      say(k, w) {
        if (last === null || k !== last + 1) for (let j = k - 2; j < k + 2; j++) fill(j);
        else fill(k + 1); // this side is turned away right now
        side.forEach((e, n) => { const on = n === k % 4; e.style.backgroundColor = on ? "var(--a)" : dark("--a", 52); e.style.color = on ? "var(--ton)" : `color-mix(in srgb, var(--a) 72%, #fff)`; });
        const t = roll ? `rotateY(18deg) rotateX(${90 * k - 9}deg)` : `rotateX(-15deg) rotateY(${17 - 90 * k}deg)`;
        move(S, world, `${at(S, 0, 0, -D / 2)} ${t}`, last === null ? 0 : quick(w, 460), "cubic-bezier(.3,1.3,.5,1)");
        if (last === null) S.anim(world.view, [{ transform: "scale(.15) rotate(-25deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: quick(w, 480), easing: BACK });
        last = k;
      },
      leave: (b) => S.leave(b, [{ transform: "none", opacity: 1 }, { transform: "translateY(-30%) scale(.3)", opacity: 0 }], 300),
    };
  })(S);
};

const carousel = (S) => {
  pxBack(S, 24);
  return byLine((S, line, box, id) => {
    const f = S.face(id);
    const base = tall(S) ? 1.45 : 1.8, gap = 0.75;
    const size = line.words.map((w) => fit(S, f, w.text, base, S.mw * 0.72));
    const len = line.words.map((w, k) => wide(S, f, w.text) * size[k] + gap);
    const sum = len.reduce((a, b) => a + b, 0), circ = Math.max(sum, 2 * Math.PI * (tall(S) ? 3 : 4.4)), r = circ / (2 * Math.PI);
    let pos = 0;
    const ang = len.map((l) => { const a = ((pos + l / 2) / sum) * 360; pos += l; return a; });
    const world = space(S, box, 11);
    for (const y of [-1.35, 1.35]) {
      const o = S.el("i", "kv-ring", world);
      o.style.cssText = `--c:${S.tone(id + (y > 0 ? 2 : 4))};width:${px(S, r * 2)};height:${px(S, r * 2)};transform:translateY(${px(S, y)}) rotateX(90deg)${MID}`;
    }
    const es = line.words.map((w, k) => tint(S, put(S, world, say(f, w.text), size[k], type(f) + "color:var(--a)"), id + k));
    let last = null;
    return {
      say(k, w) {
        const ms = quick(w, 560);
        es.forEach((e, j) => {
          const off = Math.cos(((ang[j] - ang[k]) * Math.PI) / 180);
          e.classList.toggle("kv-px-active", j === k);
          e.style.opacity = j === k ? 1 : 0.2 + 0.5 * Math.max(0, off);
          move(S, e, `rotateY(${ang[j]}deg) translateZ(${px(S, r)}) scale(${j === k ? 1.24 : 1})${MID}`, last === null ? 0 : ms);
        });
        move(S, world, `${at(S, 0, 0, -r)} rotateX(-10deg) rotateY(${-ang[k]}deg)`, last === null ? 0 : ms);
        if (last === null) S.anim(world.view, [{ transform: "translateY(35%) scale(.6)", opacity: 0 }, { transform: "none", opacity: 1 }], quick(w, 460));
        last = k;
      },
      leave: (b) => S.leave(b, [{ transform: "none", opacity: 1 }, { transform: "translateY(-35%) scale(.7)", opacity: 0 }], 320),
    };
  })(S);
};

/* ---------- the whole song in one place ---------- */

const crawl = (S) => {
  stars(S, 60);
  const v = S.el("div", "kv-space kv-fog", S.root), W = tall(S) ? S.vw * 0.92 : 10.5;
  v.style.perspective = px(S, 6.5);
  const plane = S.el("div", "kv-plane", v);
  plane.style.cssText = `width:${px(S, W)};margin-left:${px(S, -W / 2)};font-size:${px(S, tall(S) ? 1 : 1.15)}`;
  const rows = S.lines.map((l, j) => {
    const f = S.face(j), e = tint(S, S.el("div", "", plane, say(f, l.text)), j);
    e.style.cssText += `${type(f)}font-size:${f.k || 1}em`;
    return e;
  });
  let cur = -1, es;
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== cur) {
        if (rows[cur]) { rows[cur].textContent = say(S.face(cur), S.lines[cur].text); rows[cur].className = ""; }
        cur = w.line;
        es = words(S, rows[cur], S.lines[cur], S.face(cur), cur);
        rows[cur].className = "on";
      }
      light(es, w.k);
      const row = rows[cur], y = row.offsetTop + row.offsetHeight * (0.35 + (0.5 * (w.k + 1)) / w.n);
      move(S, plane, `rotateX(46deg) translateY(${-y}px)`, Math.max(500, Math.min(1400, w.dur * 1300)), "ease-out");
    },
  };
};

const drum = (S) => {
  pxBack(S, 20);
  const world = space(S, S.root, 11), r = 4.3, a = 29;
  let es, cur = -1;
  const show = around(S, S.lines.length, 3, 3, (j) => {
    const f = S.face(j), text = S.lines[j].text, one = fit(S, f, text, 1.5, S.mw * 0.86), many = one < 0.8 * (f.k || 1);
    const long = S.lines[j].words.reduce((a, w) => (w.text.length > a.length ? w.text : a), "");
    const e = tint(S, put(S, world, say(f, text), many ? fit(S, f, long, text.length < 40 ? 0.95 : 0.75, S.mw * 0.78) : one, type(f) + (many ? `white-space:normal;text-wrap:balance;text-align:center;width:${px(S, S.mw * 0.8)}` : "")), j);
    e.style.transform = `rotateX(${-a * j}deg) translateZ(${px(S, r)})${MID}`;
    return e;
  }, (e, d, fresh, j) => {
    if (e.es && d) { e.textContent = say(S.face(j), S.lines[j].text); e.es = null; }
    e.style.transition = S.jump ? "none" : "opacity .4s";
    e.style.opacity = [1, 0.62, 0.28, 0][Math.abs(d)];
    e.style.color = d ? "var(--a)" : "var(--fg)";
    if (!d && !e.es) es = e.es = words(S, e, S.lines[j], S.face(j), j);
  });
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== cur) {
        const far = cur < 0 || Math.abs(w.line - cur) > 3;
        cur = w.line;
        show(cur);
        move(S, world, `${at(S, 0, 0, -r)} rotateY(${cur % 2 ? 7 : -7}deg) rotateX(${a * cur}deg)`, far ? 0 : 620, "cubic-bezier(.3,1.3,.5,1)");
      }
      light(es, w.k);
      S.anim(es[w.k], [{ filter: "brightness(1.8)" }, { filter: "brightness(1)" }], 320);
    },
  };
};

const flight = (S) => {
  const st = stars(S, 110), world = space(S, S.root, 8), D = 7;
  // neighbours stand far apart, so that the next word never hides behind this one
  const spot = (j) => ({ x: Math.cos(j * 2.4) * (tall(S) ? 1.7 : 4.6), y: Math.sin(j * 2.4) * (tall(S) ? 4.6 : 2.9), r: (rnd(j * 2.3 + 8) - 0.5) * 26, ry: (rnd(j + 5) - 0.5) * 50 });
  const show = around(S, S.words.length, 1, 3, (j) => {
    const p = spot(j), w = S.words[j], f = S.face(w.line), e = tint(S, put(S, world, say(f, w.text), fit(S, f, w.text, 2.4, S.mw * 0.82), type(f) + "opacity:0;color:var(--a)"), j);
    e.p = p;
    e.offsetWidth;
    return e;
  }, (e, d, fresh, j) => {
    move(S, e, `${at(S, e.p.x, e.p.y, -j * D)} rotateZ(${e.p.r}deg) rotateY(${d ? e.p.ry : 0}deg)${MID}`, fresh ? 0 : quick(S.words[Math.max(0, j - d)], 520));
    e.style.opacity = d < 0 ? 0 : [1, 0.7, 0.42, 0.18][d];
    if (d < 0 && !S.jump) e.style.transitionDuration = ".3s,.16s,.3s";
  });
  return {
    step(i) {
      const p = spot(i);
      st.v = 1.5;
      show(i);
      move(S, world, `rotateZ(${-p.r}deg) ${at(S, -p.x, -p.y, i * D)}`, quick(S.words[i], 560));
    },
  };
};

const board = (S) => {
  pxBack(S, 18);
  const box = S.el("div", "kv-board", S.root), ABC = "ABCDEFGHIKLMNOPRSTUVWZ";
  let cur = -1, cols = 0, cells = [], spots = [];
  const lay = (line, n) => { // where every letter goes: break the line, then centre it
    const rows = [[]];
    let x = 0;
    line.words.forEach((w, k) => {
      const ls = [...w.text.toLocaleUpperCase("de")];
      if (x && x + 1 + Math.min(ls.length, n) > n) { rows.push([]); x = 0; } else if (x) x++;
      for (const c of ls) { if (x === n) { rows.push([]); x = 0; } rows[rows.length - 1].push([x++, c, k]); }
    });
    return rows;
  };
  const flap = (c, ch, delay) => {
    if (c.ch === ch) return;
    c.ch = ch;
    const id = (c.turn = (c.turn || 0) + 1);
    const put1 = (t, wait) => S.later(() => {
      if (c.turn !== id) return;
      c.t.textContent = t;
      S.anim(c.t, [{ transform: "rotateX(88deg)", filter: "brightness(.35)" }, { transform: "rotateX(0deg)", filter: "brightness(1)" }], { duration: 95, easing: "ease-in" });
    }, wait);
    if (ch !== " " && !S.jump) put1(ABC[Math.floor(rnd(delay + id * 7) * ABC.length)], delay);
    put1(ch, delay + (ch === " " || S.jump ? 0 : 75));
  };
  const grid = (line, f) => {
    const least = tall(S) ? 7 : 4;
    let n = tall(S) ? 9 : 16, rows, w, h;
    for (; ; n += 2) {
      rows = lay(line, n); w = Math.min(tall(S) ? 0.92 : 0.84, (S.vw * 0.9) / n); h = w * 1.5;
      if (Math.max(least, rows.length) * h < S.vh * 0.8 || n > 60) break;
    }
    const high = Math.max(least, rows.length);
    if (n !== cols || cells.length !== n * high || f !== type.last) {
      type.last = f;
      cols = n;
      box.textContent = "";
      box.style.cssText = `grid-template-columns:repeat(${n},${px(S, w)});grid-auto-rows:${px(S, h)};${type(f)}letter-spacing:0;font-size:${px(S, S.fs("W", w * 1.12, { ...f, max: w * 0.95 }))};perspective:${px(S, 6)}`;
      cells = Array.from({ length: n * high }, () => { const c = S.el("div", "", box); c.t = S.el("span", "", c, " "); c.ch = " "; return c; });
    }
    const top = Math.floor((high - rows.length) / 2);
    spots = line.words.map(() => []);
    rows.forEach((r, y) => { const x0 = Math.floor((n - (r.length ? r[r.length - 1][0] + 1 : 0)) / 2); for (const [x, c, k] of r) spots[k].push([(top + y) * n + x0 + x, c]); });
  };
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== cur) { cur = w.line; grid(S.lines[cur], S.base || S.plain(cur)); }
      const want = new Map();
      spots.forEach((s, k) => { if (k <= w.k) s.forEach(([at1, c], j) => want.set(at1, [c, k, j])); });
      cells.forEach((c, n) => {
        const [ch, k, j] = want.get(n) || [" ", -1, 0];
        if (k >= 0) c.style.color = S.tone(cur + k);
        c.style.background = k === w.k ? `color-mix(in srgb, ${S.tone(cur + k)} 34%, var(--bg))` : "";
        flap(c, ch, ch === " " ? (n % cols) * 7 : Math.min(j * 24, w.dur * 500));
      });
    },
  };
};

const globe = (S) => {
  pxBack(S, 26);
  const r = tall(S) ? 3.5 : 3.8, world = space(S, S.root, 11), lon = (j) => j * 25.7, lat = (j) => [0, 31, -31][j % 3];
  for (const t of ["rotateY(0deg)", "rotateY(60deg)", "rotateY(120deg)", "rotateX(90deg)", `translateY(${px(S, -r * 0.6)}) rotateX(90deg) scale(.8)`, `translateY(${px(S, r * 0.6)}) rotateX(90deg) scale(.8)`]) {
    const o = S.el("i", "kv-ring", world);
    o.style.cssText = `--c:${S.tone(world.childElementCount)};width:${px(S, r * 1.96)};height:${px(S, r * 1.96)};transform:${t}${MID}`;
  }
  const show = around(S, S.words.length, 7, 6, (j) => { const w = S.words[j], f = S.face(w.line); return tint(S, put(S, world, say(f, w.text), fit(S, f, w.text, 1, Math.min(4.4, S.mw * 0.5)), type(f) + "color:var(--a)"), j); }, (e, d, fresh, j) => {
    e.classList.toggle("kv-px-active", d === 0);
    move(S, e, `rotateY(${lon(j)}deg) rotateX(${lat(j)}deg) translateZ(${px(S, d ? r : r * 1.12)}) scale(${d ? 1 : 1.78})${MID}`, fresh ? 0 : quick(S.words[Math.max(0, j - d)], 480), d ? OUT : BACK);
    e.style.opacity = d ? (Math.abs(d) < 3 ? 0.7 : Math.abs(d) < 5 ? 0.36 : 0.15) : 1;
  });
  return { step(i) { show(i); move(S, world, `${at(S, 0, 0, -r)} rotateX(${-lat(i)}deg) rotateY(${-lon(i)}deg)`, quick(S.words[i], 560)); } };
};

const helix = (S) => {
  pxBack(S, 26);
  const r = tall(S) ? 2.7 : 3.9, a = 47, up = tall(S) ? 1.35 : 1.05, world = space(S, S.root, 10);
  const show = around(S, S.words.length, 6, 5, (j) => { const w = S.words[j], f = S.face(w.line); return tint(S, put(S, world, say(f, w.text), fit(S, f, w.text, 1.15, S.mw * 0.42), type(f) + "color:var(--a)"), j); }, (e, d, fresh, j) => {
    e.classList.toggle("kv-px-active", d === 0);
    move(S, e, `rotateY(${j * a}deg) ${at(S, 0, j * up, r)} scale(${d ? 1 : 1.92})${MID}`, fresh ? 0 : quick(S.words[Math.max(0, j - d)], 480), d ? OUT : BACK);
    e.style.opacity = d ? (1 - Math.abs(d) * 0.13) * (Math.cos((d * a * Math.PI) / 180) > 0 ? 0.75 : 0.32) : 1;
  });
  return { step(i) { show(i); move(S, world, `${at(S, 0, 0, -r)} rotateX(-7deg) rotateY(${-i * a}deg) translateY(${px(S, -i * up)})`, quick(S.words[i], 560)); } };
};

const room = (S) => {
  const P = 6.2, d = 8, world = space(S, S.root, P), W = tall(S) ? 9.6 : 14, H = tall(S) ? 11 : 7;
  for (const t of ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(270deg)", "rotateX(90deg)", "rotateX(-90deg)"]) {
    const w = S.el("i", "kv-wallgrid", world);
    w.style.cssText = `--c:${S.tone(world.childElementCount)};width:${px(S, d)};height:${px(S, d)};--g:${px(S, d / 8)};transform:${t} translateZ(${px(S, -d)}) scale(1.985)${MID}`; // walls that touch exactly make Chrome lose parts of them
  }
  let cur = -1, page, es;
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== cur) {
        const far = cur < 0;
        cur = w.line;
        // wall, ceiling, next wall, floor, and so on around the room
        const kind = cur % 4, yaw = 90 * (Math.floor(cur / 4) * 2 + (kind > 1 ? 1 : 0)), p = [0, -90, 0, 90][kind];
        if (page) { const o = page; o.style.transition = "opacity .5s"; o.style.opacity = 0; S.later(() => o.remove(), 520); }
        const f = S.face(cur), line = S.lines[cur], long = Math.max(...line.words.map((x) => wide(S, f, x.text)));
        const n = line.words.reduce((sum, x) => sum + wide(S, f, x.text) + 0.26, 0) / 0.57;
        page = S.el("div", "kv-p kv-page3", world);
        page.style.cssText = `${type(f)}width:${px(S, W)};font-size:${px(S, Math.min(3 * (f.k || 1), W / long, Math.sqrt((W * H) / (n * 0.74))))};transform:rotateY(${-yaw}deg) rotateX(${p}deg) translateZ(${px(S, -d)})${MID}`;
        es = line.words.map((x, k) => { const e = tint(S, S.el("span", "", page, say(f, x.text)), cur + k); e.style.opacity = 0; e.style.color = "var(--a)"; return e; });
        move(S, world, `${at(S, 0, 0, P)} rotateX(${-p}deg) rotateY(${yaw}deg)`, far ? 0 : 620, INOUT);
      }
      es.forEach((e, k) => {
        if (k <= w.k && !e.on) { e.on = true; e.style.opacity = 1; S.anim(e, [{ transform: `${at(S, 0, 0, 6)} rotateX(95deg)`, opacity: 0 }, { transform: `${at(S, 0, 0, 0)} rotateX(0deg)`, opacity: 1 }], { duration: quick(w, 480), easing: "cubic-bezier(.3,1.3,.5,1)" }); }
      });
    },
  };
};

const DEEP = [
  { id: "3d-block", name: { en: "Block", de: "Block" }, make: block },
  { id: "3d-cube", name: { en: "Cube", de: "Würfel" }, make: cube },
  { id: "3d-crawl", name: { en: "Crawl", de: "Vorspann" }, make: crawl },
  { id: "3d-carousel", name: { en: "Carousel", de: "Karussell" }, make: carousel },
  { id: "3d-drum", name: { en: "Drum", de: "Walze" }, make: drum },
  { id: "3d-flight", name: { en: "Flight", de: "Flug" }, make: flight },
  { id: "3d-globe", name: { en: "Globe", de: "Globus" }, make: globe },
  { id: "3d-helix", name: { en: "Helix", de: "Wendel" }, make: helix },
  { id: "3d-room", name: { en: "Room", de: "Raum" }, make: room },
  { id: "3d-fold", name: { en: "Fold", de: "Faltung" }, make: fold },
  { id: "3d-shatter", name: { en: "Shatter", de: "Splitter" }, make: shatter },
  { id: "3d-split-flap", name: { en: "Split-flap", de: "Klapptafel" }, make: board },
];

return { DEEP };
})();
/* texts.js */
const $texts = (() => {
// Everything the page says, in English and German.
const TEXTS = {
  en: {
    title: "Animated Lyrics", colors: "Colors", cover: "Cover", vivid: "Vivid", neon: "Neon", orange: "Orange", paper: "Paper", wave: "Wave", sunset: "Sunset", ocean: "Ocean", cyber: "Cyber", change: "Change colors",
    font: "Font", mixed: "Mixed", changeFont: "Change the font", all: "Mix everything", waveMode: "Wave Director", groups: "Groups of effects", styles: "Effects of the group",
    timing: "Show the text earlier or later", later: "Text later", earlier: "Text earlier", full: "Full screen", fullWindow: "Open in its own window for full screen", close: "Close",
    cast: "Cast", castTitle: "Cast Lyrics", castDevices: "Chromecast / Smart TV", castNone: "No Cast devices found on the local network.", castStart: "Cast", castStop: "Stop", castQrHint: "Scan with your phone or tablet", castCopy: "Copy", castCopied: "Copied!", castWindow: "2nd Screen / Projector Window", castFailed: "Casting failed",
    player: "Player", playing: "What is playing", loading: "Loading lyrics …", none: "There are no lyrics for this song.",
    idle: "Nothing is playing. Start a song and its lyrics appear here.",
    expired: "This page has expired. Open it again from Music Assistant.", point: ".",
  },
  de: {
    title: "Animierte Lyrics", colors: "Farben", cover: "Cover", vivid: "Bunt", neon: "Neon", orange: "Orange", paper: "Papier", wave: "Welle", sunset: "Abendrot", ocean: "Ozean", cyber: "Cyber", change: "Farben wechseln",
    font: "Schrift", mixed: "Gemischt", changeFont: "Schriftart wechseln", all: "Alles gemischt", waveMode: "Wellen-Regie", groups: "Effektgruppen", styles: "Effekte der Gruppe",
    timing: "Text früher oder später zeigen", later: "Text später", earlier: "Text früher", full: "Vollbild", fullWindow: "Für Vollbild im eigenen Fenster öffnen", close: "Schließen",
    cast: "Spiegeln", castTitle: "Lyrics spiegeln", castDevices: "Chromecast / Smart TV", castNone: "Keine Cast-Geräte im LAN gefunden.", castStart: "Spiegeln", castStop: "Stoppen", castQrHint: "Mit Smartphone oder Tablet scannen", castCopy: "Kopieren", castCopied: "Kopiert!", castWindow: "2nd Screen / Beamer-Fenster", castFailed: "Spiegeln fehlgeschlagen",
    player: "Player", playing: "Was gerade läuft", loading: "Lyrics werden geladen …", none: "Für diesen Song gibt es keine Lyrics.",
    idle: "Gerade läuft nichts. Starte einen Song, dann erscheinen hier die Lyrics.",
    expired: "Diese Seite ist abgelaufen. Öffne sie in Music Assistant noch einmal.", point: ",",
  },
};
const LANG = navigator.language.startsWith("de") ? "de" : "en";
const T = TEXTS[LANG];

return { LANG, T };
})();
/* styles-pc.js */
const $styles_pc = (() => {
// A desktop from the early 2000s. Every line opens a program that shows it.
// Drawn from scratch with CSS, no original artwork. Lengths are in units, see styles.js.
const { icon: drawing } = $icons;
const { OUT, px, rnd } = $styles;
const { LANG } = $texts;

const W = {
  en: {
    file: "File", edit: "Edit", format: "Format", view: "View", help: "Help", actions: "Actions", extras: "Tools", image: "Image", colors: "Colors", favorites: "Favorites", insert: "Insert", table: "Table",
    editor: "Notes", error: "Error", music: "Music", cancel: "Cancel", chat: "Conversation", says: "says:", writes: "is writing a message …", send: "Send", paint: "untitled - Paint", prompt: "Command prompt", folder: "C:\\Music>",
    home: "My homepage", net: "Internet", welcome: "Welcome to my homepage", guestbook: "Please sign my guestbook", visitor: "You are visitor no.", best: "best viewed in 800 x 600",
    player: "Music player", writer: "Document1 - Word processor", copy: "Copying earworm …", computer: "My computer", myMusic: "My music", bin: "Recycle bin", news: "New message",
    crash: "An earworm has been detected. The song goes on so that the good mood is not damaged.", stop: "TURN_IT_UP, SING_ALONG, DANCE",
  },
  de: {
    file: "Datei", edit: "Bearbeiten", format: "Format", view: "Ansicht", help: "Hilfe", actions: "Aktionen", extras: "Extras", image: "Bild", colors: "Farben", favorites: "Favoriten", insert: "Einfügen", table: "Tabelle",
    editor: "Editor", error: "Fehler", music: "Musik", cancel: "Abbrechen", chat: "Unterhaltung", says: "sagt:", writes: "schreibt gerade eine Nachricht …", send: "Senden", paint: "unbenannt - Malen", prompt: "Eingabeaufforderung", folder: "C:\\Musik>",
    home: "Meine Homepage", net: "Internet", welcome: "Willkommen auf meiner Homepage", guestbook: "Bitte ins Gästebuch eintragen", visitor: "Sie sind Besucher Nr.", best: "optimiert für 800 x 600",
    player: "Musikspieler", writer: "Dokument1 - Textverarbeitung", copy: "Kopiere Ohrwurm …", computer: "Arbeitsplatz", myMusic: "Meine Musik", bin: "Papierkorb", news: "Neue Nachricht",
    crash: "Es wurde ein Ohrwurm festgestellt. Der Song wird fortgesetzt, damit die gute Laune keinen Schaden nimmt.", stop: "LAUTER_DREHEN, MITSINGEN, TANZEN",
  },
}[LANG];

const PAINT = ["#e01010", "#1230e0", "#0a8a1c", "#d812c8", "#f07800", "#7a12a8", "#0090a8"];
// each with a stand-in for devices that do not have it
const UI = 'Tahoma, "DejaVu Sans Condensed", Verdana, sans-serif', MONO = '"Lucida Console", "Courier New", monospace', COMIC = '"Comic Sans MS", "Comic Neue", "KV Outfit", sans-serif', FAT = 'Impact, "Arial Black", "KV Outfit", sans-serif';
const small = (S) => S.vw < 11;
const wide = (S, t, f) => 1 / S.fs(t, 1e9, { ...f, max: 1 });
const css = (f) => `font-family:${f.family};font-weight:${f.wt};font-stretch:${f.stretch || "normal"};`;
/** The typeface chosen by the user, or the one that belongs to the program. */
const font = (S, family, wt = 400) => (S.base ? { family: S.base.family, wt: S.base.wt, stretch: S.base.stretch } : { family, wt });
/** Largest size at which a line wraps inside w x h, found by wrapping it. */
const fill = (S, line, f, w, h, max = 1.5) => {
  const ws = line.words.map((x) => wide(S, x.text, f) * 1.03), gap = Math.max(0.2, wide(S, "nn nn", f) - wide(S, "nnnn", f));
  for (let s = max; s > 0.2; s *= 0.96) {
    let rows = 1, x = 0;
    for (const v of ws) {
      if (x && x + (gap + v) * s > w) { rows++; x = 0; }
      x += (x ? gap * s : 0) + v * s;
    }
    if (rows * s * 1.3 <= h && Math.max(...ws) * s <= w) return s;
  }
  return 0.2;
};
/** Free space inside an element, in units. */
const room = (S, e) => {
  const c = getComputedStyle(e), n = (k) => parseFloat(c[k]) || 0;
  return [(e.clientWidth - n("paddingLeft") - n("paddingRight")) / S.u, (e.clientHeight - n("paddingTop") - n("paddingBottom")) / S.u];
};
/** Puts a text block into an element, as large as the whole line allows. */
const block = (S, parent, line, f, max) => {
  const e = S.el("div", "pc-in", parent);
  e.style.cssText = `${css(f)}font-size:${px(S, fill(S, line, f, ...room(S, parent), max))}`;
  return e;
};
const icon = (S, parent, name, color, size = 1.1) => {
  const e = drawing(name);
  parent.append(e);
  e.style.cssText = `color:${color};font-size:${size}em;line-height:1`;
  return e;
};
/** Writes a word letter by letter while it is sung. */
const typing = (S, e, w) => {
  const ls = [...w.text], step = Math.min(55, (w.dur * 650) / ls.length);
  ls.forEach((c, j) => S.later(() => { e.textContent += c; }, j * step));
};
const typed = (S, box) => {
  const at = S.el("span", "pc-caret");
  box.append(at);
  return (k, w) => { const e = document.createElement("span"); if (k) at.before(" "); at.before(e); typing(S, e, w); return e; };
};
const menu = (S, body, names) => { const m = S.el("div", "pc-menu", body); for (const n of names) S.el("span", "", m, n); };
const pop = (S, e, ms = 200) => S.anim(e, [{ transform: "scale(.2)", opacity: 0 }, { transform: "scale(1.12)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], ms);

/* Programs: w x h in units, build(S, body, line, box, id) returns say(k, word). */
const APPS = {
  editor: {
    name: (s) => `${s.title || "Lyrics"}.txt - ${W.editor}`, icon: ["note-text", "#6fb7ff"], w: 10, h: 5,
    build(S, body, line, box) {
      menu(S, body, [W.file, W.edit, W.format, W.view, "?"]);
      return typed(S, block(S, S.el("div", "pc-paper", body), line, font(S, MONO), 1.15));
    },
  },
  error: {
    name: (s) => s.artist || W.error, icon: ["alert", "#ffd800"], w: 8.4, h: 3.7,
    build(S, body, line, box) {
      const row = S.el("div", "pc-ask", body);
      icon(S, row, "close-circle", "#e02a1c", 4.4);
      const t = S.el("div", "pc-hold", row);
      const ok = S.el("div", "pc-btns", body);
      const b = S.el("b", "pc-btn", ok, "OK");
      S.el("b", "pc-btn", ok, W.cancel);
      const say = typed(S, block(S, t, line, font(S, UI), 0.95));
      return (k, w) => { say(k, w); if (k === line.words.length - 1) { b.classList.add("down"); box.point?.(b); } };
    },
  },
  chat: {
    name: (s) => `${s.artist || W.music} - ${W.chat}`, icon: ["account-multiple", "#4fc36a"], w: 9.4, h: 6,
    build(S, body, line, box, id) {
      menu(S, body, [W.file, W.edit, W.actions, W.extras, W.help]);
      const log = S.el("div", "pc-paper pc-chat", body), f = font(S, UI), who = S.song?.artist || W.music;
      for (const l of S.lines.slice(Math.max(0, id - 1), id)) { S.el("small", "", log, `${who} ${W.says}`); S.el("p", "", log, l.text); }
      S.el("small", "", log, `${who} ${W.says}`);
      const foot = S.el("div", "pc-send", body);
      S.el("span", "", foot, `${who} ${W.writes}`);
      S.el("b", "pc-btn", foot, W.send);
      const [w, h] = room(S, log), t = S.el("p", "new", log);
      t.style.cssText = `${css(f)}font-size:${px(S, fill(S, line, f, w - 0.7, h - 1, 1.05))};color:${PAINT[id % PAINT.length]}`;
      return typed(S, t);
    },
  },
  paint: {
    name: () => W.paint, icon: ["palette", "#ff9d3c"], w: 10.4, h: 6,
    build(S, body, line, box, id) {
      menu(S, body, [W.file, W.edit, W.view, W.image, W.colors, "?"]);
      const row = S.el("div", "pc-paint", body), tools = S.el("div", "pc-tools", row);
      ["selection", "eraser", "format-color-fill", "eyedropper", "magnify", "pencil", "brush", "spray", "format-text", "vector-line"].forEach((n, k) => { const b = S.el("span", k === 6 ? "on" : "", tools); icon(S, b, n, "#223", 0.95); });
      const page = S.el("div", "pc-paper pc-page", row), n = line.words.length;
            const bar = S.el("div", "pc-colors", body);
      ["#000", "#808080", "#800000", "#808000", "#008000", "#008080", "#000080", "#800080", "#fff", "#c0c0c0", "#f00", "#ff0", "#0f0", "#0ff", "#00f", "#f0f"].forEach((c) => { S.el("i", "", bar).style.background = c; });
      const [across, high] = room(S, page), size = Math.min(...[0, 1].map((k) => fill(S, line, S.face(id + k), across * 0.86, high * 0.9, 1.7)));
      return (k, w) => {
        const e = S.el("span", "", page, w.text), g = S.face(id + (k % 2));
        e.style.cssText = `${css(g)}font-size:${px(S, size * (0.9 + rnd(id + k) * 0.14))};color:${PAINT[(id + k) % PAINT.length]};rotate:${((rnd(id * 3 + k) - 0.5) * 12).toFixed(1)}deg`;
        S.anim(e, [{ clipPath: "inset(-20% 100% -20% -10%)" }, { clipPath: "inset(-20% -10% -20% -10%)" }], { duration: Math.min(420, w.dur * 700), easing: "linear" });
        box.point?.(e, k === n - 1 ? 0 : 1);
      };
    },
  },
  prompt: {
    name: () => W.prompt, icon: ["console", "#dcdcdc"], w: 10.4, h: 5,
    build(S, body, line, box, id) {
      const f = font(S, MONO), t = S.el("div", "pc-dos", body), prev = S.lines[id - 1];
      t.style.cssText = css(f);
      S.el("p", "", t, "Earworm XL [Version 5.1]");
      if (prev) S.el("p", "", t, W.folder + prev.text);
      const p = S.el("p", "new", t, W.folder), say = typed(S, p);
      const [wd, hg] = room(S, t);
      p.style.fontSize = px(S, fill(S, { words: [{ text: W.folder }, ...line.words] }, f, wd, hg - (prev ? 1.9 : 1.1), 1.05));
      return say;
    },
  },
  web: {
    name: (s) => `${s.title || W.home} - ${W.net}`, icon: ["web", "#58b3ff"], w: 10.8, h: 6.4,
    build(S, body, line, box, id) {
      menu(S, body, [W.file, W.edit, W.view, W.favorites, W.extras, "?"]);
      const nav = S.el("div", "pc-nav", body);
      for (const [n, c] of [["arrow-left-circle", "#2e9c35"], ["arrow-right-circle", "#8fc293"], ["close-box", "#d8402c"], ["refresh-circle", "#2e9c35"], ["home", "#e59a1c"]]) icon(S, nav, n, c, 1.6);
      S.el("span", "", nav, "http://www.my-homepage.example/lyrics.html");
      const page = S.el("div", "pc-paper pc-web", body);
      S.el("marquee", "", page, `+++ ${W.welcome} +++ ${S.song?.title || W.music} +++ ${W.guestbook} +++`);
      const hold = S.el("div", "pc-hold big", page);
      S.el("small", "", page, `${W.visitor} ${String(1337 + id * 7).padStart(6, "0")}  ·  ${W.best}`);
      const t = block(S, hold, line, font(S, COMIC, 700), 1.25);
      return (k, w) => { if (k) t.append(" "); const e = S.el("span", "", t, w.text); e.style.color = PAINT[(id + k) % PAINT.length]; pop(S, e, Math.min(260, w.dur * 700)); };
    },
  },
  player: {
    name: (s) => `${s.title || W.music} - ${W.player}`, icon: ["play-circle", "#ff9b2f"], w: 9.6, h: 6.2, cls: "pc-player",
    build(S, body, line, box, id) {
      const stage = S.el("div", "pc-vis", body), bars = S.el("div", "bars", stage);
      for (let k = 0; k < 26; k++) { const b = S.el("i", "", bars); b.style.cssText = `animation-duration:${(0.35 + rnd(k + id) * 0.55).toFixed(2)}s;animation-delay:-${rnd(k * 3).toFixed(2)}s;background:linear-gradient(${["#ff5fd2,#7a3cff", "#5dff8f,#0a9a6a", "#ffd23f,#ff5a1c"][id % 3]})`; }
      const hold = S.el("div", "pc-hold big", stage);
      const foot = S.el("div", "pc-keys", body), run = S.el("div", "run", foot), dot = S.el("i", "", run);
      for (const n of ["play-circle", "stop-circle", "skip-previous", "skip-next", "volume-high"]) icon(S, foot, n, "#e9f2ff", n === "play-circle" ? 2.1 : 1.4);
      const n = line.words.length, t = block(S, hold, line, font(S, UI, 700), 1.2);
      return (k, w) => { if (k) t.append(" "); const e = S.el("span", "", t, w.text); pop(S, e, 180); dot.style.left = `${((k + 1) / n) * 100}%`; };
    },
  },
  writer: {
    name: () => W.writer, icon: ["file-word-box", "#2b62c4"], w: 10.8, h: 6.2,
    build(S, body, line, box, id) {
      menu(S, body, [W.file, W.edit, W.view, W.insert, W.format, W.extras, W.table, "?"]);
      const tools = S.el("div", "pc-nav", body);
      for (const n of ["file-outline", "folder-open", "content-save", "printer", "content-cut", "content-copy", "content-paste", "format-bold", "format-italic", "format-underline", "format-align-center"]) icon(S, tools, n, "#2c4d86", 1.15);
      const sheet = S.el("div", "pc-sheet", body), hold = S.el("div", "pc-art", sheet), page = block(S, hold, { words: line.words.map((x) => ({ text: `${x.text}l` })) }, font(S, FAT), 1.6);
      const look = [["#ffe14a,#ff7a00", "#8a2b00"], ["#7ae0ff,#1440d8", "#0a1c66"], ["#ff8adf,#8a16d8", "#3f0a66"], ["#a8ff5e,#0f8f2a", "#064a16"]];
      return (k, w) => {
        const e = S.el("span", "", page, w.text), [grad, side] = look[(id + k) % look.length];
        e.style.cssText = `background-image:linear-gradient(${grad});filter:drop-shadow(.035em .035em 0 ${side}) drop-shadow(.035em .035em 0 ${side});transform:skewY(${k % 2 ? 5 : -5}deg)`;
        S.anim(e, [{ transform: "scale(2.2) skewY(20deg)", opacity: 0 }, { transform: `skewY(${k % 2 ? 5 : -5}deg)`, opacity: 1 }], { duration: Math.min(320, w.dur * 700), easing: OUT });
      };
    },
  },
  copy: {
    name: () => W.copy, icon: ["content-copy", "#f3c64b"], w: 8.8, h: 4.6,
    build(S, body, line, box) {
      const top = S.el("div", "pc-fly", body);
      icon(S, top, "folder-music", "#f3c64b", 3);
      icon(S, top, "file-music", "#5b8de8", 1.7).className += " page";
      icon(S, top, "head-cog", "#e88f5b", 3);
      const t = S.el("div", "pc-text", body);
      const bar = S.el("div", "pc-progress", body), run = S.el("i", "", bar), n = line.words.length, say = typed(S, block(S, t, line, font(S, UI), 0.95));
      return (k, w) => { say(k, w); run.style.width = `${((k + 1) / n) * 100}%`; };
    },
  },
};
const ORDER = ["editor", "chat", "paint", "error", "web", "prompt", "writer", "player", "copy"];

const oldPc = (S) => {
  const desk = S.el("div", "pc", S.root), ui = small(S) ? 0.4 : 0.36, foot = ui * 2.1;
  desk.style.fontSize = px(S, ui);
  S.el("div", "pc-hill far", desk); S.el("div", "pc-hill", desk);
  const icons = S.el("div", "pc-icons", desk);
  for (const [n, c, t] of [["laptop", "#dfe8f7", W.computer], ["folder-music", "#ffd766", W.myMusic], ["web", "#7cc4ff", W.net], ["delete", "#e8eef8", W.bin]]) { const e = S.el("div", "", icons); icon(S, e, n, c, 2.7); S.el("span", "", e, t); }
  const layer = S.el("div", "pc-layer", desk), bar = S.el("div", "pc-task", desk), start = S.el("b", "pc-start", bar);
  icon(S, start, "music-clef-treble", "#fff", 1.15); start.append("Start");
  const tabs = S.el("div", "pc-tabs", bar), tray = S.el("div", "pc-tray", bar);
  icon(S, tray, "volume-high", "#fff", 1.05);
  const clock = S.el("span", "", tray);
  const mouse = S.el("div", "pc-mouse", desk);
  mouse.innerHTML = '<svg viewBox="0 0 12 19"><path d="M.7.9v14.6l3.4-3.2 2.2 5.2 2.3-1-2.2-5h4.8z" fill="#fff" stroke="#000" stroke-width=".9"/></svg>';

  const song = S.song || {}, open = [], shift = S.app.dice || 0;
  let cur = -1, app, count = 0, top = 5;
  const go = (x, y, ms = 420) => { mouse.style.transition = S.jump ? "none" : `transform ${ms}ms cubic-bezier(.4,.1,.2,1)`; mouse.style.transform = `translate(${x}px,${y}px)`; };
  const point = (e, end) => {
    const a = e.getBoundingClientRect(), b = desk.getBoundingClientRect();
    go(a.left - b.left + a.width * (end ? 0.98 : 0.6), a.top - b.top + a.height * 0.6, 260);
  };
  const shut = (o) => {
    const at = open.indexOf(o);
    if (at >= 0) open.splice(at, 1);
    o.tab?.remove();
    S.anim(o.e, [{ transform: "none", opacity: 1 }, { transform: "translateY(12%) scale(.7)", opacity: 0 }], { duration: 170, easing: "ease-in" });
    S.later(() => o.e.remove(), 180);
  };
  const front = (o) => {
    for (const p of open) { p.e.classList.toggle("on", p === o); p.tab.classList.toggle("on", p === o); }
    o.e.style.zIndex = ++top;
  };
  /** Opens a window and returns its parts; at = place in units, or by chance. */
  const show = (kind, line, id, at) => {
    const a = APPS[kind], w = Math.min(a.w, S.vw * 0.94), h = small(S) ? a.h * 1.2 : Math.min(a.h, S.vh - foot - 0.5);
    const room = [S.vw - w, S.vh - foot - h], n = ++count;
    const x = at ? at[0] : room[0] * (0.12 + rnd(n * 3.7 + shift) * 0.76), y = at ? at[1] : room[1] * (0.08 + rnd(n * 5.3 + shift) * 0.84);
    const e = S.el("div", `pc-win ${a.cls || ""}`, layer), head = S.el("div", "pc-bar", e), title = a.name(song);
    e.style.cssText = `left:${px(S, x)};top:${px(S, y)};width:${px(S, w)};height:${px(S, h)}`;
    icon(S, head, ...a.icon); S.el("span", "", head, title);
    for (const c of ["min", "max", "close"]) S.el("i", c, head);
    const body = S.el("div", "pc-body", e), tab = S.el("div", "pc-tab", tabs);
    icon(S, tab, ...a.icon); S.el("span", "", tab, title);
    const o = { e, tab, x, y, w, h };
    open.push(o);
    front(o);
    while (open.length > (small(S) ? 4 : 5)) shut(open[0]);
    S.anim(e, [{ transform: `translate(${-x * S.u * 0.4}px,${(S.vh - y - h / 2) * S.u * 0.6}px) scale(.12)`, opacity: 0.3 }, { transform: "none", opacity: 1 }], { duration: 190, easing: "ease-out" });
    o.say = a.build(S, body, line, { w, h, point }, id);
    if (!at) go((x + w * 0.55) * S.u, (y + ui) * S.u);
    return o;
  };
  /** Short lines: one message box per word, each a bit further down. */
  const cascade = (line, id) => {
    const n = line.words.length, w = Math.min(8.4, S.vw * 0.94), h = small(S) ? 3.7 * 1.2 : 3.7;
    const dx = Math.min(1.1, (S.vw - w - 0.3) / n), dy = Math.min(0.95, (S.vh - foot - h - 0.3) / n);
    const x0 = (S.vw - w - dx * (n - 1)) * (0.3 + rnd(id) * 0.4), y0 = (S.vh - foot - h - dy * (n - 1)) * 0.45;
    return { say: (k, x) => show("error", { words: [x] }, id, [x0 + dx * k, y0 + dy * k]).say(0, x) };
  };
  const balloon = (line, id) => {
    const e = S.el("div", "pc-balloon", layer), f = font(S, UI);
    e.style.zIndex = 9999;
    const head = S.el("b", "", e);
    icon(S, head, "information", "#2a62d8", 1.3); head.append(` ${song.artist || W.news}`);
    const t = S.el("div", "", e);
    t.style.cssText = `${css(f)}font-size:${px(S, fill(S, line, f, Math.min(9, S.vw * 0.86), 2.4, 1.25))}`;
    e.style.maxWidth = px(S, Math.min(10, S.vw * 0.94));
    S.anim(e, [{ transform: "scale(.1)", opacity: 0 }, { transform: "none", opacity: 1 }], 220);
    go((S.vw - 1.6) * S.u, (S.vh - foot * 0.6) * S.u);
    const words = line.words.map((w, k) => { if (k) t.append(" "); const s = S.el("span", "", t, w.text); s.style.opacity = 0; return s; });
    return { say: (k) => { words[k].style.opacity = 1; }, end: () => { S.anim(e, [{ opacity: 1 }, { opacity: 0 }], 160); S.later(() => e.remove(), 170); } };
  };
  const crash = (line, id) => {
    const e = S.el("div", "pc-blue", desk), f = font(S, MONO, 700);
    S.el("p", "", e, W.crash);
    const t = S.el("div", "", e), say = typed(S, t);
    t.style.cssText = `${css(f)}font-size:${px(S, fill(S, line, f, S.vw * 0.86, S.vh * 0.44, 1.8))}`;
    S.el("p", "", e, `*** STOP: 0x000000${(id * 13 + 16).toString(16).toUpperCase().padStart(2, "0")} (${W.stop})`);
    return { say, end: () => e.remove() };
  };
  return {
    step(i) {
      const w = S.words[i];
      clock.textContent = new Date().toLocaleTimeString(LANG, { hour: "2-digit", minute: "2-digit" });
      if (w.line !== cur) {
        cur = w.line;
        app?.end?.();
        const line = S.lines[cur], n = line.words.length, turn = cur + shift;
        if (turn % 13 === 12 && n > 2) app = crash(line, cur);
        else if (n <= 4 && turn % 3 === 0 && line.words.every((x) => x.dur > 0.16)) app = cascade(line, cur);
        else if (n <= 5 && turn % 4 === 1) app = balloon(line, cur);
        else app = show(ORDER[turn % ORDER.length], line, cur);
      }
      app.say(w.k, w);
    },
  };
};

const PC = [{ id: "old-pc", name: { en: "Old PC", de: "Alter PC" }, make: oldPc }];

return { PC };
})();
/* kinetic-core.js */
const $kinetic_core = (() => {
// Kinetic UI – core helpers: hashing, palettes, font styles, shuffled archetype deck, spring camera, motion blur.

/** @typedef {{x:number,y:number,z:number}} KVec3 */
/** @typedef {{x:number,y:number,z:number,rx:number,ry:number,rz:number,s:number}} KPose */
/** @typedef {{id:string,bg:string,fg:string,accent:string,accentFg:string,muted:string,border:string,selBg:string,selFg:string}} KPalette */
/** @typedef {{id:string,family:string,weight:number,heldWeight:number,transform:string,tracking:string,style:string,outlineChance:number}} KFontStyle */
/** @typedef {{index:number,from:number,to:number,archetype:string,origin:KVec3,rot:{rx:number,ry:number,rz:number},hard:boolean,transition:string,isUiTransition:boolean,camProfile:string,camSide:number,letterAnim:string,palette:KPalette,fontStyle:KFontStyle}} KSection */

const K_DEG = Math.PI / 180;

/** FNV-1a 32 bit, returns a float in [0,1). */
function kHash(str) {
  let h = 0x811c9dc5;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 15;
  h = Math.imul(h, 0x2c1b3c6d);
  h ^= h >>> 12;
  return (h >>> 0) / 4294967296;
}

const kRand = (songId, tag, n) => kHash(`${songId}|${tag}|${n}`);

function kNorm(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Curated high-contrast editorial & kinetic color palettes. */
const K_PALETTES = [
  {
    id: "acid",
    bg: "#0e100f",
    fg: "#f4f6f0",
    accent: "#d4ff00",
    accentFg: "#0e100f",
    muted: "#8a9188",
    border: "#2d332f",
    selBg: "#d4ff00",
    selFg: "#0e100f",
  },
  {
    id: "swiss",
    bg: "#f4f0e8",
    fg: "#111111",
    accent: "#e62e1b",
    accentFg: "#f4f0e8",
    muted: "#6e685f",
    border: "#181818",
    selBg: "#e62e1b",
    selFg: "#f4f0e8",
  },
  {
    id: "cobalt",
    bg: "#0b1020",
    fg: "#f1f4ff",
    accent: "#3d78ff",
    accentFg: "#ffffff",
    muted: "#7f8eb8",
    border: "#253463",
    selBg: "#3d78ff",
    selFg: "#ffffff",
  },
  {
    id: "chrome",
    bg: "#131316",
    fg: "#f0f0f3",
    accent: "#ff4d00",
    accentFg: "#ffffff",
    muted: "#8c8c96",
    border: "#32323a",
    selBg: "#ff4d00",
    selFg: "#ffffff",
  },
  {
    id: "amber",
    bg: "#14110d",
    fg: "#f7f0e2",
    accent: "#ffb300",
    accentFg: "#14110d",
    muted: "#9a8c76",
    border: "#3c3123",
    selBg: "#ffb300",
    selFg: "#14110d",
  },
  {
    id: "magenta",
    bg: "#130b14",
    fg: "#faf2fb",
    accent: "#ff248c",
    accentFg: "#ffffff",
    muted: "#9b7b9f",
    border: "#3f2242",
    selBg: "#ff248c",
    selFg: "#ffffff",
  },
  {
    id: "ice",
    bg: "#e9eff5",
    fg: "#0e131a",
    accent: "#0077ff",
    accentFg: "#ffffff",
    muted: "#5f6e80",
    border: "#1a2430",
    selBg: "#0077ff",
    selFg: "#ffffff",
  },
  {
    id: "toxic",
    bg: "#090d0b",
    fg: "#ebfff2",
    accent: "#00e676",
    accentFg: "#090d0b",
    muted: "#6d967f",
    border: "#1d3828",
    selBg: "#00e676",
    selFg: "#090d0b",
  },
];

/** Five distinct typographic presets applied across editorial/spatial sections. */
const K_FONT_STYLES = [
  {
    id: "editorial",
    family: '"KV Outfit", "Helvetica Neue", sans-serif',
    weight: 600,
    heldWeight: 900,
    transform: "none",
    tracking: "-0.02em",
    style: "normal",
    outlineChance: 0.14,
  },
  {
    id: "brutal",
    family: '"KV Archivo", "Impact", sans-serif',
    weight: 700,
    heldWeight: 900,
    transform: "uppercase",
    tracking: "0.03em",
    style: "normal",
    outlineChance: 0.22,
  },
  {
    id: "mono",
    family: 'Consolas, ui-monospace, monospace',
    weight: 500,
    heldWeight: 800,
    transform: "none",
    tracking: "-0.015em",
    style: "normal",
    outlineChance: 0.08,
  },
  {
    id: "condensed",
    family: '"KV Archivo", "Arial Narrow", sans-serif',
    weight: 600,
    heldWeight: 900,
    transform: "uppercase",
    tracking: "0.01em",
    style: "normal",
    outlineChance: 0.18,
  },
  {
    id: "italicSerif",
    family: '"KV Bodoni", Georgia, "Times New Roman", serif',
    weight: 500,
    heldWeight: 900,
    transform: "none",
    tracking: "0em",
    style: "italic",
    outlineChance: 0.1,
  },
];

/** Hero shared-window GUIs + curated print/spatial archetypes. */
const K_HERO_WINDOWS = ["gutefrage", "google", "vscode", "chatgpt", "wiki"];

const K_CREATIVE_DECK = [
  "gutefrage",
  "google",
  "vscode",
  "chatgpt",
  "wiki",
  "dm",
  "youtube",
  "terminal",
  "receipt",
  "mail",
  "blog",
  "sheet",
  "ticket",
  "popups",
  "stamp",
];

const K_REPEAT_POOL = ["popups", "gutefrage", "chatgpt", "google", "ticket", "stamp"];

const K_TRANSITIONS = ["whipPan", "diveZoom", "pullBack", "tiltSwing", "snapCut"];

const K_UI_TRANSITIONS = ["portalFlip", "stackDrop", "irisWipe", "origamiFold", "glitchSlice"];

const K_CAM_PROFILES = [
  "sideDepthClose",
  "lowHero",
  "highOverlook",
  "macroTrack",
  "orbitSweep",
  "establishingPush",
];

/** Reference pixel unit (1.4x hi-res scale) so 3D box placement matches fixed CSS px sizes at every resolution. */
const K_UNIT = 67;

const K_ARCH_SIZE = {
  wiki: [1092, 518],
  gutefrage: [1036, 490],
  mail: [1036, 462],
  google: [1008, 518],
  chatgpt: [1008, 476],
  youtube: [1008, 462],
  sheet: [1008, 476],
  dm: [980, 462],
  terminal: [980, 420],
  blog: [952, 462],
  vscode: [910, 476],
  receipt: [728, 476],
};

function kArchFootprint(archetype, secLen) {
  if (K_ARCH_SIZE[archetype]) return K_ARCH_SIZE[archetype];
  return [812, Math.max(448, secLen * 189)];
}

const K_LETTER_ANIMS = [
  "frontalSlam",
  "depthPop",
  "fromLeft3d",
  "fromRight3d",
  "fromTopFront",
  "fromBottomFront",
  "flipX3d",
  "turnY3d",
  "frontalSpin",
  "helix3d",
];

const kPick = (arr, r) => arr[Math.min(arr.length - 1, Math.floor(r * arr.length))];
const kSign = (r) => (r < 0.5 ? -1 : 1);

function kShuffleDeck(items, songId, round, avoidFirst) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(kRand(songId, `deck_${round}`, i) * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  if (avoidFirst && arr.length > 1 && arr[0] === avoidFirst) {
    const tmp = arr[0];
    arr[0] = arr[1];
    arr[1] = tmp;
  }
  return arr;
}

/**
 * Splits lyrics into sections of 4..7 lines (or at long pauses / hooks) and assigns
 * a diverse GUI/print archetype via shuffled deck, plus palette, font style, 3D pose & letter animation.
 * @returns {{sections: KSection[], lineSection: Int32Array, repeatCount: Int32Array}}
 */
function kBuildSections(lines, songId) {
  const n = lines.length;
  const lineSection = new Int32Array(n);
  const repeatCount = new Int32Array(n);
  const seen = new Map();
  const isRepeat = new Array(n).fill(false);
  for (let j = 0; j < n; j++) {
    const key = kNorm(lines[j].text);
    const c = key ? (seen.get(key) || 0) + 1 : 0;
    if (key) seen.set(key, c);
    repeatCount[j] = c;
    isRepeat[j] = c > 1;
  }

  /** @type {{from:number,to:number}[]} */
  const ranges = [];
  let from = 0;
  let target = 4 + Math.floor(kRand(songId, "len", 0) * 4);
  for (let j = 1; j <= n; j++) {
    let cut = j === n;
    if (!cut) {
      const count = j - from;
      cut =
        count >= target ||
        lines[j].t - lines[j - 1].end > 2.5 ||
        (isRepeat[j] && !isRepeat[j - 1] && count >= 2);
    }
    if (cut) {
      ranges.push({ from, to: j - 1 });
      from = j;
      target = 4 + Math.floor(kRand(songId, "len", ranges.length) * 4);
    }
  }

  /** @type {KSection[]} */
  const sections = [];
  let origin = { x: 0, y: 0, z: 0 };
  let prevRy = 0;
  let prevRx = 0;
  let prevLetterAnim = "";
  let prevPaletteId = "";
  let prevFontId = "";
  let prevUiTrans = "";
  let prevCamProfile = "";
  let deckRound = 0;
  let animRound = 0;
  let animDeck = kShuffleDeck(K_LETTER_ANIMS, songId, animRound++, null);

  const heroFirst = kShuffleDeck(K_HERO_WINDOWS, songId, 99, null);
  const restDeck = kShuffleDeck(
    K_CREATIVE_DECK.filter((x) => !K_HERO_WINDOWS.includes(x)),
    songId,
    deckRound++,
    null,
  );
  let deck = [];
  for (let i = 0; i < Math.max(heroFirst.length, restDeck.length); i++) {
    if (i < heroFirst.length) deck.push(heroFirst[i]);
    if (i < restDeck.length) deck.push(restDeck[i]);
  }
  let repeatIdx = 0;

  const ryPool = [-32, -22, -13, -6, 0, 6, 13, 22, 32];
  const rxPool = [-16, -10, -5, 0, 5, 10, 16];
  const rzPool = [-7, -3.5, 0, 0, 3.5, 7];
  /** @type {{cx:number,cy:number,cz:number,w:number,h:number}[]} */
  const boxes = [];

  ranges.forEach((r, s) => {
    let reps = 0;
    for (let j = r.from; j <= r.to; j++) {
      if (isRepeat[j]) reps++;
    }
    const prevArch = sections[s - 1]?.archetype;

    let archetype;
    if (s >= 2 && (reps >= 2 || isRepeat[r.from]) && kRand(songId, "repuse", s) < 0.45) {
      archetype = K_REPEAT_POOL[repeatIdx % K_REPEAT_POOL.length];
      repeatIdx++;
      if (archetype === prevArch) {
        archetype = K_REPEAT_POOL[repeatIdx % K_REPEAT_POOL.length];
        repeatIdx++;
      }
    } else {
      if (!deck.length) deck = kShuffleDeck(K_CREATIVE_DECK, songId, deckRound++, prevArch);
      archetype = deck.shift();
      if (archetype === prevArch && deck.length) {
        deck.push(archetype);
        archetype = deck.shift();
      }
    }

    let palette = kPick(K_PALETTES, kRand(songId, "pal", s));
    if (palette.id === prevPaletteId) {
      palette = kPick(K_PALETTES, kRand(songId, "pal2", s + 53));
    }
    prevPaletteId = palette.id;

    let fontStyle = kPick(K_FONT_STYLES, kRand(songId, "fst", s));
    if (fontStyle.id === prevFontId) {
      fontStyle = kPick(K_FONT_STYLES, kRand(songId, "fst2", s + 67));
    }
    prevFontId = fontStyle.id;

    const canUiSwap = s > 0 && archetype !== prevArch;
    const isUiTransition = canUiSwap && kRand(songId, "uiswap", s) < 0.55;
    let transition;
    if (isUiTransition) {
      transition = kPick(K_UI_TRANSITIONS, kRand(songId, "uitrans", s));
      if (transition === prevUiTrans) {
        transition = kPick(K_UI_TRANSITIONS, kRand(songId, "uitrans2", s + 89));
      }
      prevUiTrans = transition;
    } else {
      transition =
        s === 0
          ? "whipPan"
          : reps >= 2 || isRepeat[r.from]
            ? kRand(songId, "trrep", s) < 0.55
              ? "snapCut"
              : "diveZoom"
            : kPick(K_TRANSITIONS, kRand(songId, "trans", s));
    }

    const secLen = r.to - r.from + 1;
    const [cw, ch] = kArchFootprint(archetype, secLen);
    const axisX = kRand(songId, "axis", s) < 0.5;
    const sg = kSign(kRand(songId, "sgn", s));
    const zSign = kSign(kRand(songId, "z", s));
    const zm = kRand(songId, "zm", s);
    const ox = kRand(songId, "ox", s);
    const oy = kRand(songId, "oy", s);
    let cx = 0;
    let cy = 0;
    let cz = 0;

    if (s > 0 && isUiTransition) {
      const prevBox = boxes[s - 1];
      cx = prevBox.cx + (ox - 0.5) * 70;
      cy = prevBox.cy + (oy - 0.5) * 50;
      cz = Math.max(-260, Math.min(260, prevBox.cz + zSign * (18 + zm * 24)));
    } else if (s > 0) {
      const prevBox = boxes[s - 1];
      const pw = prevBox.w;
      const ph = prevBox.h;
      const gap = 45 + kRand(songId, "gap", s) * 45;
      const effSg = prevBox.cx > 1600 ? -1 : prevBox.cx < -1600 ? 1 : sg;
      const vDir = prevBox.cy > 1200 ? -1 : prevBox.cy < -1200 ? 1 : 1;
      let dxPx = 0;
      let dyPx = 0;
      let dzPx = 0;

      if (transition === "diveZoom") {
        dxPx = axisX ? effSg * ((pw + cw) * 0.42 + gap * 0.7) : effSg * (90 + ox * 130);
        dyPx = axisX ? vDir * (55 + oy * 110) : vDir * ((ph + ch) * 0.46 + gap * 0.7);
        dzPx = zSign * (95 + 45 * zm);
      } else if (transition === "pullBack" || (!axisX && transition === "tiltSwing")) {
        dxPx = effSg * ((pw + cw) * 0.38 + gap * 0.65);
        dyPx = vDir * ((ph + ch) * 0.38 + gap * 0.65);
        dzPx = zSign * (55 + 65 * zm);
      } else if (axisX) {
        dxPx = effSg * ((pw + cw) * 0.44 + gap * 0.75);
        dyPx = vDir * (45 + oy * 120);
        dzPx = zSign * (45 + 55 * zm);
      } else {
        dxPx = effSg * (70 + ox * 150);
        dyPx = vDir * ((ph + ch) * 0.46 + gap * 0.75);
        dzPx = zSign * (45 + 50 * zm);
      }

      dxPx = Math.max(-860, Math.min(860, dxPx));
      dyPx = Math.max(-540, Math.min(540, dyPx));
      const dist = Math.hypot(dxPx, dyPx);
      if (dist > 940) {
        const k = 940 / dist;
        dxPx *= k;
        dyPx *= k;
      }
      dzPx = Math.max(-140, Math.min(140, dzPx));

      cx = prevBox.cx + dxPx;
      cy = prevBox.cy + dyPx;
      cz = Math.max(-260, Math.min(260, prevBox.cz + dzPx));
    }

    boxes.push({ cx, cy, cz, w: cw, h: ch });
    origin = {
      x: cx / K_UNIT,
      y: cy / K_UNIT,
      z: cz / K_UNIT,
    };

    let ry = s === 0 ? (kRand(songId, "ry0", 0) - 0.5) * 8 : kPick(ryPool, kRand(songId, "ry", s));
    let rx = s === 0 ? (kRand(songId, "rx0", 0) - 0.5) * 5 : kPick(rxPool, kRand(songId, "rx", s));
    if (s > 0 && transition === "tiltSwing") {
      ry = sg * (22 + kRand(songId, "tsry", s) * 12);
      rx = zSign * (10 + kRand(songId, "tsrx", s) * 6);
    } else if (s > 0 && Math.abs(ry - prevRy) < 6 && Math.abs(rx - prevRx) < 4) {
      ry = kPick(ryPool, kRand(songId, "ry2", s + 31));
      rx = kPick(rxPool, kRand(songId, "rx2", s + 47));
    }
    if (s > 0) {
      if (Math.abs(ry - prevRy) > 36) ry = prevRy + Math.sign(ry - prevRy) * 36;
      if (Math.abs(rx - prevRx) > 18) rx = prevRx + Math.sign(rx - prevRx) * 18;
    }
    const rz = s === 0 ? 0 : kPick(rzPool, kRand(songId, "rzs", s));
    const hard =
      s > 0 &&
      (transition === "snapCut" ||
        Math.abs(ry - prevRy) >= 24 ||
        Math.abs(rx - prevRx) >= 12 ||
        archetype !== prevArch);
    prevRy = ry;
    prevRx = rx;

    if (!animDeck.length) {
      animDeck = kShuffleDeck(K_LETTER_ANIMS, songId, animRound++, prevLetterAnim);
    }
    let letterAnim = animDeck.shift();
    if (letterAnim === prevLetterAnim && animDeck.length) {
      animDeck.push(letterAnim);
      letterAnim = animDeck.shift();
    }
    prevLetterAnim = letterAnim;

    let camProfile;
    if (prevCamProfile !== "sideDepthClose" && kRand(songId, "camprf_sd", s) < 0.3) {
      camProfile = "sideDepthClose";
    } else {
      const others = K_CAM_PROFILES.filter((p) => p !== "sideDepthClose" && p !== prevCamProfile);
      camProfile = kPick(others, kRand(songId, "camprf", s));
    }
    prevCamProfile = camProfile;
    const camSide = kSign(kRand(songId, "camside", s));

    for (let j = r.from; j <= r.to; j++) lineSection[j] = s;
    sections.push({
      index: s,
      from: r.from,
      to: r.to,
      archetype,
      origin: { ...origin },
      rot: { rx, ry, rz },
      hard,
      transition,
      isUiTransition,
      camProfile,
      camSide,
      letterAnim,
      palette,
      fontStyle,
    });
  });

  return { sections, lineSection, repeatCount };
}

/**
 * Rotate v by rz about Z, then rx about X, then ry about Y (degrees).
 * Matches CSS transform order: "rotateY(ry) rotateX(rx) rotateZ(rz)".
 */
function kRotate3(v, rx = 0, ry = 0, rz = 0) {
  const cz = Math.cos(rz * K_DEG), sz = Math.sin(rz * K_DEG);
  const cx = Math.cos(rx * K_DEG), sx = Math.sin(rx * K_DEG);
  const cy = Math.cos(ry * K_DEG), sy = Math.sin(ry * K_DEG);
  const x0 = v.x * cz - v.y * sz;
  const y0 = v.x * sz + v.y * cz;
  const z0 = v.z;
  const x1 = x0;
  const y1 = y0 * cx - z0 * sx;
  const z1 = y0 * sx + z0 * cx;
  return { x: x1 * cy + z1 * sy, y: y1, z: -x1 * sy + z1 * cy };
}

/** Legacy alias for 2-axis rotation. */
const kRotate = (v, rx, ry) => kRotate3(v, rx, ry, 0);

/**
 * Formats a 3D camera pose as a primitive transform list so Chromium's C++ GPU Compositor
 * blends each primitive (translate3d / scale3d / rotate) linearly at native display refresh rate
 * without any JavaScript rAF loop or polar matrix-decomposition swing.
 * @param {number} W
 * @param {number} H
 * @param {KPose} pose
 */
function kPoseTransform(W, H, pose) {
  const s = Math.max(0.35, pose.s);
  return `translate3d(${(W * 0.5).toFixed(1)}px,${(H * 0.5).toFixed(1)}px,0) scale3d(${s.toFixed(4)},${s.toFixed(4)},${s.toFixed(4)}) rotateZ(${(-pose.rz).toFixed(3)}deg) rotateX(${(-pose.rx).toFixed(3)}deg) rotateY(${(-pose.ry).toFixed(3)}deg) translate3d(${(-pose.x).toFixed(2)}px,${(-pose.y).toFixed(2)}px,${(-pose.z).toFixed(2)}px)`;
}

const K_CAM_DUR = {
  glide: 920,
  pullBack: 1080,
  tiltSwing: 1020,
  diveZoom: 980,
  uiSwap: 820,
  punch: 760,
  line: 720,
  word: 640,
};

const K_CAM_TRANSITIONS = {
  glide: `transform ${K_CAM_DUR.glide}ms cubic-bezier(0.32, 0.08, 0.16, 1)`,
  pullBack: `transform ${K_CAM_DUR.pullBack}ms cubic-bezier(0.36, 0.04, 0.18, 1)`,
  tiltSwing: `transform ${K_CAM_DUR.tiltSwing}ms cubic-bezier(0.34, 0.06, 0.16, 1)`,
  diveZoom: `transform ${K_CAM_DUR.diveZoom}ms cubic-bezier(0.28, 0.04, 0.14, 1)`,
  uiSwap: `transform ${K_CAM_DUR.uiSwap}ms cubic-bezier(0.28, 0.06, 0.16, 1)`,
  punch: `transform ${K_CAM_DUR.punch}ms cubic-bezier(0.26, 0.08, 0.14, 1)`,
  line: `transform ${K_CAM_DUR.line}ms cubic-bezier(0.34, 0.06, 0.18, 1)`,
  word: `transform ${K_CAM_DUR.word}ms cubic-bezier(0.36, 0.06, 0.2, 1)`,
};

class KSpring {
  constructor(x = 0) {
    this.x = x;
    this.v = 0;
    this.lead = x;
    this.target = x;
  }
  step(dt, k, c, leadRate) {
    this.lead += (this.target - this.lead) * Math.min(1, dt * leadRate);
    const a = k * (this.lead - this.x) - c * this.v;
    this.v += a * dt;
    this.x += this.v * dt;
  }
}

const K_AXES = ["x", "y", "z", "rx", "ry", "rz", "s"];
const K_POS_AXES = ["x", "y", "z"];
const K_ROT_AXES = ["rx", "ry", "rz"];

/**
 * Multi-tuned spring virtual camera:
 * - Position snaps cleanly with minimal ringing
 * - Rotation lags slightly for cinematic gimbal follow-through
 * - Supports velocity impulses and smooth idle drift
 */
class KCamera {
  constructor() {
    /** @type {Record<string, KSpring>} */
    this.sp = {};
    for (const a of K_AXES) this.sp[a] = new KSpring(a === "s" ? 1 : 0);
    this.setTuning(false);
    this.time = 0;
  }
  setTuning(mode, energy = 0.35) {
    const m = mode === true ? "punch" : mode === false || !mode ? "glide" : mode;
    let z = 0.86;
    if (m === "punch") {
      this.kp = 42;
      this.kr = 30;
      this.ks = 36;
      z = 0.84;
      this.leadRate = 15;
    } else if (m === "diveZoom") {
      this.kp = 28;
      this.kr = 20;
      this.ks = 34;
      z = 0.85;
      this.leadRate = 12;
    } else if (m === "pullBack") {
      this.kp = 21;
      this.kr = 16;
      this.ks = 20;
      z = 0.88;
      this.leadRate = 9.5;
    } else if (m === "tiltSwing") {
      this.kp = 26;
      this.kr = 18;
      this.ks = 24;
      z = 0.83;
      this.leadRate = 11;
    } else if (m === "uiSwap") {
      this.kp = 34;
      this.kr = 24;
      this.ks = 30;
      z = 0.87;
      this.leadRate = 13;
    } else if (m === "smoothTrack") {
      this.kp = 13;
      this.kr = 11;
      this.ks = 12;
      z = 0.96;
      this.leadRate = 7.5;
    } else if (m === "flow" || m === "track") {
      const e = Math.min(1, Math.max(0, energy));
      this.kp = 18 + e * 20;
      this.kr = 13 + e * 16;
      this.ks = 16 + e * 18;
      z = 0.9 - e * 0.09;
      this.leadRate = 9 + e * 7;
    } else {
      // "glide"
      this.kp = 27;
      this.kr = 20;
      this.ks = 25;
      z = 0.86;
      this.leadRate = 11;
    }
    this.cp = 2 * z * Math.sqrt(this.kp);
    this.cr = 2 * z * Math.sqrt(this.kr);
    this.cs = 2 * z * Math.sqrt(this.ks);
  }
  /** @param {KPose} pose */
  setTarget(pose, mode = "glide", energy = 0.35) {
    this.setTuning(mode, energy);
    for (const a of K_AXES) this.sp[a].target = pose[a];
  }
  /** @param {Partial<KPose>} patch */
  nudgeTarget(patch) {
    for (const a of K_AXES) {
      if (patch[a] !== undefined) this.sp[a].target = patch[a];
    }
  }
  /** Add an instantaneous velocity kick (e.g. on emphasis words or hard cuts). */
  impulse(vel) {
    for (const a of K_AXES) {
      if (vel[a]) this.sp[a].v += vel[a];
    }
  }
  /** @param {KPose} pose */
  snap(pose) {
    for (const a of K_AXES) {
      this.sp[a].target = pose[a];
      this.sp[a].lead = pose[a];
      this.sp[a].x = pose[a];
      this.sp[a].v = 0;
    }
  }
  /** @returns {boolean} true while springs are still moving */
  update(dt) {
    const clamped = Math.min(0.05, Math.max(0, dt));
    this.time += clamped;
    let left = clamped;
    while (left > 1e-6) {
      const h = Math.min(1 / 120, left);
      for (const a of K_POS_AXES) this.sp[a].step(h, this.kp, this.cp, this.leadRate);
      for (const a of K_ROT_AXES) this.sp[a].step(h, this.kr, this.cr, this.leadRate);
      this.sp.s.step(h, this.ks, this.cs, this.leadRate);
      left -= h;
    }
    let settled = true;
    for (const a of K_AXES) {
      const p = this.sp[a];
      const vTol = a === "s" ? 0.0015 : 0.35;
      const xTol = a === "s" ? 0.0004 : 0.04;
      if (Math.abs(p.v) >= vTol || Math.abs(p.target - p.x) >= xTol || Math.abs(p.target - p.lead) >= xTol) {
        settled = false;
      }
    }
    if (settled) {
      for (const a of K_AXES) {
        this.sp[a].x = this.sp[a].target;
        this.sp[a].lead = this.sp[a].target;
        this.sp[a].v = 0;
      }
      return false;
    }
    return true;
  }
  clone() {
    const c = new KCamera();
    c.kp = this.kp;
    c.cp = this.cp;
    c.kr = this.kr;
    c.cr = this.cr;
    c.ks = this.ks;
    c.cs = this.cs;
    c.leadRate = this.leadRate;
    c.time = this.time;
    for (const a of K_AXES) {
      const src = this.sp[a];
      const dst = c.sp[a];
      dst.x = src.x;
      dst.v = src.v;
      dst.lead = src.lead;
      dst.target = src.target;
    }
    return c;
  }
  advance(sec) {
    let left = Math.max(0, Math.min(3.5, sec));
    let moving = true;
    while (left > 1e-6) {
      const h = Math.min(1 / 60, left);
      if (moving) {
        moving = this.update(h);
      } else {
        this.time += h;
      }
      left -= h;
    }
    return moving;
  }
  pose(driftAmt = 0, pushZoom = 0) {
    const p = this.sp;
    const t = this.time;
    const dx = driftAmt * (Math.sin(t * 0.95) * 6 + Math.cos(t * 0.48) * 3);
    const dy = driftAmt * (Math.cos(t * 0.78) * 4.5);
    const drx = driftAmt * (Math.sin(t * 0.62) * 1.1);
    const dry = driftAmt * (Math.cos(t * 0.54) * 1.5);
    const drz = driftAmt * (Math.sin(t * 0.46) * 0.85);
    return {
      x: p.x.x + dx,
      y: p.y.x + dy,
      z: p.z.x,
      rx: p.rx.x + drx,
      ry: p.ry.x + dry,
      rz: p.rz.x + drz,
      s: Math.max(0.35, p.s.x + pushZoom),
    };
  }
  bake(W, H, opts = {}) {
    const {
      minSec = 1.6,
      maxSec = 2.6,
      fps = 20,
      driftAmt = 0.55,
      pushZoomRate = 0.025,
    } = opts;
    const sim = this.clone();
    const dt = 1 / fps;
    const keyframes = [{ transform: kPoseTransform(W, H, sim.pose(driftAmt, 0)) }];
    let t = 0;
    let moving = true;
    while (t < maxSec - 1e-6) {
      const step = Math.min(dt, maxSec - t);
      if (moving) {
        moving = sim.update(step);
      } else {
        sim.time += step;
      }
      t += step;
      keyframes.push({ transform: kPoseTransform(W, H, sim.pose(driftAmt, pushZoomRate * t)) });
      if (!moving && t >= minSec) break;
    }
    return { keyframes, durationMs: Math.round(t * 1000) };
  }
  transform(W, H, driftAmt = 1, pushZoom = 0) {
    const p = this.sp;
    const t = this.time;
    const dx = driftAmt * (Math.sin(t * 0.78) * 4.5 + Math.cos(t * 0.39) * 2);
    const dy = driftAmt * (Math.cos(t * 0.64) * 3.5);
    const drx = driftAmt * (Math.sin(t * 0.52) * 0.9);
    const dry = driftAmt * (Math.cos(t * 0.46) * 1.2);
    const drz = driftAmt * (Math.sin(t * 0.41) * 0.6);
    const s = Math.max(0.35, p.s.x + pushZoom);

    const az = -(p.rz.x + drz) * K_DEG;
    const ax = -(p.rx.x + drx) * K_DEG;
    const ay = -(p.ry.x + dry) * K_DEG;
    const cz = Math.cos(az), sz = Math.sin(az);
    const cx = Math.cos(ax), sx = Math.sin(ax);
    const cy = Math.cos(ay), sy = Math.sin(ay);

    // A = Rz(az) * Rx(ax)
    const a00 = cz, a01 = -sz * cx, a02 = sz * sx;
    const a10 = sz, a11 = cz * cx, a12 = -cz * sx;
    const a21 = sx, a22 = cx;

    // M = s * (A * Ry(ay))
    const m00 = (a00 * cy - a02 * sy) * s, m01 = a01 * s, m02 = (a00 * sy + a02 * cy) * s;
    const m10 = (a10 * cy - a12 * sy) * s, m11 = a11 * s, m12 = (a10 * sy + a12 * cy) * s;
    const m20 = (-a22 * sy) * s, m21 = a21 * s, m22 = (a22 * cy) * s;

    const wx = p.x.x, wy = p.y.x, wz = p.z.x;
    const tx = W * 0.5 + dx - (m00 * wx + m01 * wy + m02 * wz);
    const ty = H * 0.5 + dy - (m10 * wx + m11 * wy + m12 * wz);
    const tz = -(m20 * wx + m21 * wy + m22 * wz);

    return `matrix3d(${m00.toFixed(6)},${m10.toFixed(6)},${m20.toFixed(6)},0,${m01.toFixed(6)},${m11.toFixed(6)},${m21.toFixed(6)},0,${m02.toFixed(6)},${m12.toFixed(6)},${m22.toFixed(6)},0,${tx.toFixed(2)},${ty.toFixed(2)},${tz.toFixed(2)},1)`;
  }
  screenSpeed(W, H) {
    const p = this.sp;
    const s = Math.abs(p.s.x);
    const sx = Math.abs(p.x.v) * s + Math.abs(p.ry.v) * K_DEG * W * 0.48 + Math.abs(p.rz.v) * K_DEG * W * 0.22;
    const sy = Math.abs(p.y.v) * s + Math.abs(p.rx.v) * K_DEG * H * 0.48;
    return { sx, sy };
  }
}

let kBlurUid = 0;
const kNextUid = () => ++kBlurUid;

/** Directional SVG motion blur reserved for fast section whip-pans. */
class KMotionBlur {
  constructor(doc, parent, uid) {
    const NS = "http://www.w3.org/2000/svg";
    this.id = `kv-k-mb-${uid}`;
    this.svg = doc.createElementNS(NS, "svg");
    this.svg.setAttribute("width", "0");
    this.svg.setAttribute("height", "0");
    this.svg.setAttribute("aria-hidden", "true");
    this.svg.style.cssText = "position:absolute;width:0;height:0;pointer-events:none";
    const f = doc.createElementNS(NS, "filter");
    f.setAttribute("id", this.id);
    f.setAttribute("x", "-6%");
    f.setAttribute("y", "-6%");
    f.setAttribute("width", "112%");
    f.setAttribute("height", "112%");
    f.setAttribute("color-interpolation-filters", "sRGB");
    this.gauss = doc.createElementNS(NS, "feGaussianBlur");
    this.gauss.setAttribute("stdDeviation", "0 0");
    f.append(this.gauss);
    this.svg.append(f);
    parent.append(this.svg);
    this.on = false;
    this.last = "";
    this.bx = 0;
    this.by = 0;
    this.offTicks = 0;
  }
  reset(target) {
    this.bx = 0;
    this.by = 0;
    this.offTicks = 0;
    if (this.on) {
      target.style.filter = "none";
      this.on = false;
    }
  }
  apply(target, sx, sy) {
    const tx = Math.min(3.5, sx * 0.0009);
    const ty = Math.min(3.5, sy * 0.0009);
    this.bx += (tx - this.bx) * 0.4;
    this.by += (ty - this.by) * 0.4;
    const dx = Math.round(this.bx * 2) / 2;
    const dy = Math.round(this.by * 2) / 2;
    if (Math.max(dx, dy) < 2.8) {
      this.bx *= 0.5;
      this.by *= 0.5;
      if (this.on) {
        this.offTicks++;
        if (this.offTicks >= 1) {
          target.style.filter = "none";
          this.on = false;
          this.offTicks = 0;
        }
      }
      return;
    }
    this.offTicks = 0;
    const v = `${dx} ${dy}`;
    if (v !== this.last) {
      this.gauss.setAttribute("stdDeviation", v);
      this.last = v;
    }
    if (!this.on) {
      target.style.filter = `url(#${this.id})`;
      this.on = true;
    }
  }
  destroy() {
    this.svg.remove();
  }
}

function kStartsWithUpper(text) {
  const cleaned = String(text || "").replace(/^[\s"'„“‚‘«»‹›—–\-….,!?;:]+/, "");
  if (!cleaned) return true;
  return /^\p{Lu}/u.test(cleaned);
}

/** Merges lines that don't start with an uppercase letter into the previous paragraph (bounded by gap & length). */
function kMergeContinuationLines(rawLines) {
  const merged = [];
  const wordMap = [];

  for (let i = 0; i < rawLines.length; i++) {
    const raw = rawLines[i];
    if (!raw || !raw.words?.length) continue;
    const prev = merged[merged.length - 1];
    const gap = prev ? raw.t - prev.end : Infinity;
    const canMerge =
      prev &&
      !kStartsWithUpper(raw.text) &&
      gap <= 2.5 &&
      prev.words.length + raw.words.length <= 24;

    if (canMerge) {
      prev.text = `${prev.text} ${raw.text}`.trim();
      prev.end = Math.max(prev.end, raw.end);
      prev.timed = Boolean(prev.timed && raw.timed);
      prev._parts.push(raw);
      for (let k = 0; k < raw.words.length; k++) {
        const w = raw.words[k];
        const mk = prev.words.length;
        prev.words.push(w);
        wordMap[w.i] = { line: merged.length - 1, k: mk };
      }
    } else {
      const idx = merged.length;
      const lineObj = {
        t: raw.t,
        end: raw.end,
        text: raw.text,
        words: raw.words.slice(),
        timed: Boolean(raw.timed),
        _parts: [raw],
      };
      merged.push(lineObj);
      for (let k = 0; k < raw.words.length; k++) {
        const w = raw.words[k];
        wordMap[w.i] = { line: idx, k };
      }
    }
  }

  return { lines: merged, wordMap };
}

/** Start times (s) for the words of a line that has no word timestamps (character-length interpolation). */
function kCharSchedule(line) {
  if (line?._parts?.length > 1) {
    return line._parts.flatMap((part) => kCharSchedule(part));
  }
  const toks = line.words.map((w) => w.text);
  const wt = toks.map((x) => x.length + 1 + (/[,.!?;:]$/.test(x) ? 2 : 0));
  const sum = wt.reduce((a, b) => a + b, 0) || 1;
  const lineDur = Math.max(0.25, (line.end || line.t + 1.5) - line.t);
  const sing = Math.min(lineDur * 0.9, sum * 0.085 + 0.2);
  let acc = 0;
  return wt.map((w) => {
    const t = line.t + (sing * acc) / sum;
    acc += w;
    return t;
  });
}

/**
 * Detects elongated / sustained ("lang gezogene") words via duration, duration-per-char,
 * repeated letters (e.g. "sooo", "jaaa"), or phrase-end sustain in untimed lines.
 */
function kIsHeldWord(word, line, idx) {
  if (!word) return false;
  const text = String(word.text || "");
  const bare = text.replace(/[^\p{L}\p{N}]/gu, "");
  const bareLen = Math.max(1, bare.length);
  const dur = Number(word.dur) || 0;

  if (dur >= 0.62) return true;
  if (dur >= 0.44 && dur / bareLen >= 0.105) return true;
  if (/(.)\1{2,}/iu.test(bare)) return true;
  if (/[~…]$|\.{3}$/.test(text)) return true;

  if (line && !line.timed && line.words?.length) {
    const lineDur = Math.max(0, (line.end || 0) - (line.t || 0));
    const avgWordDur = lineDur / line.words.length;
    if (idx === line.words.length - 1 && lineDur >= 2.1 && avgWordDur >= 0.65 && bareLen >= 2) {
      return true;
    }
  }
  return false;
}

function kIsEmphasis(word, songId) {
  const bareLen = word.text.replace(/[^\p{L}\p{N}]/gu, "").length;
  return /[!?]$/.test(word.text) || bareLen >= 7 || word.dur > 0.55 || kRand(songId, "emph", word.i) < 0.2;
}

return { kHash, kRand, kNorm, K_PALETTES, K_FONT_STYLES, K_UI_TRANSITIONS, K_CAM_PROFILES, K_UNIT, kBuildSections, kRotate3, kRotate, kPoseTransform, K_CAM_DUR, K_CAM_TRANSITIONS, KCamera, kNextUid, KMotionBlur, kMergeContinuationLines, kCharSchedule, kIsHeldWord, kIsEmphasis };
})();
/* kinetic-archetypes.js */
const $kinetic_archetypes = (() => {
const { kRand, kIsHeldWord } = $kinetic_core;
// Kinetic UI – Shared-Window GUI archetypes (Google autocomplete, VS Code Explorer, ChatGPT window,
// Wikipedia TOC article, YouTube feed, Terminal, Receipt, Mail, Blog, Swiss Sheet)
// + 3 spatial 3D archetypes (Boarding Pass Tickets, Popups, Stamps).
// All lyric font sizes are scaled in px directly to match each container's native UI text scale.

/** @typedef {{songId:string,lineIdx:number,section:KSection,repeatCount:number,nextText:string|null,side:number,timecode:string}} KCtx */

const K_STYLE_ID = "kv-k-art-css";
const K_STYLE_VER = "17";
const K_HIRES = 1.4;

const K_GF_AUTHORS = [
  "nina_09",
  "lukas.m",
  "KalleB",
  "jule_ffm",
  "derTyp42",
  "mira.wav",
  "tobi_hh",
  "svenjaK",
];

const K_GF_CATS = ["Musik", "Songtexte", "Kultur", "Frage", "Top-Thema"];

const K_DM_USERS = [
  { name: "mira", color: "#ff4d6d" },
  { name: "kalle", color: "#38bdf8" },
  { name: "jule", color: "#a3e635" },
  { name: "tobi", color: "#f59e0b" },
  { name: "nina", color: "#c084fc" },
];

const K_ROUTES = [
  ["DRS", "BER"],
  ["HAM", "TYO"],
  ["FRA", "NYC"],
  ["LEJ", "LON"],
  ["MUC", "LAX"],
  ["BER", "PAR"],
  ["CGN", "ROM"],
  ["STR", "SEO"],
];

const K_VSC_TYPES = [
  { ext: ".js", tag: "JS", bg: "#f7df1e", fg: "#111" },
  { ext: ".ts", tag: "TS", bg: "#3178c6", fg: "#fff" },
  { ext: ".css", tag: "#", bg: "#38bdf8", fg: "#06212a" },
  { ext: ".json", tag: "{}", bg: "#f59e0b", fg: "#111" },
  { ext: ".txt", tag: "T", bg: "#cbd5e1", fg: "#0f172a" },
  { ext: ".woff2", tag: "F", bg: "#f8fafc", fg: "#0f172a" },
  { ext: ".md", tag: "M", bg: "#60a5fa", fg: "#061926" },
];

const K_CG_REPLIES = [
  "Meinst du das wörtlich oder im Kontext des Tracks?",
  "Verstanden — schick die nächste Zeile.",
  "Notiert. Soll ich das weiter ausführen?",
  "Klingt eindeutig — weiter geht's.",
  "Okay, abgespeichert im Kontext.",
];

const K_BLOG_TAGS = ["ESSAY", "LOGBOOK", "DISPATCH", "FIELD NOTE", "ARCHIVE"];

function kSvg(doc, d, size = 16, fill = "currentColor") {
  const NS = "http://www.w3.org/2000/svg";
  const sz = Math.round(size * K_HIRES);
  const svg = doc.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(sz));
  svg.setAttribute("height", String(sz));
  svg.setAttribute("fill", fill);
  svg.style.flexShrink = "0";
  const p = doc.createElementNS(NS, "path");
  p.setAttribute("d", d);
  svg.append(p);
  return svg;
}

function kBarcodeSvg(doc, w = 54, h = 14) {
  const NS = "http://www.w3.org/2000/svg";
  const rw = Math.round(w * K_HIRES);
  const rh = Math.round(h * K_HIRES);
  const svg = doc.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 48 12");
  svg.setAttribute("width", String(rw));
  svg.setAttribute("height", String(rh));
  svg.setAttribute("fill", "currentColor");
  const bars = [
    [0, 3], [5, 1], [8, 4], [14, 2], [18, 1], [21, 3], [26, 2], [30, 4], [36, 1], [39, 2], [43, 5],
  ];
  for (const [x, bw] of bars) {
    const r = doc.createElementNS(NS, "rect");
    r.setAttribute("x", String(x));
    r.setAttribute("y", "0");
    r.setAttribute("width", String(bw));
    r.setAttribute("height", "12");
    svg.append(r);
  }
  return svg;
}

/**
 * Computes a container-matched pixel font size:
 * stays at `targetPx` (at most slightly larger than the container's UI text),
 * and scales smoothly down toward `minPx` only when a line or long word would otherwise overflow `availPx`.
 */
function kFitPx(text, targetPx, minPx, availPx, isMono = false) {
  const str = String(text || "").trim();
  if (!str) return targetPx;
  const charW = isMono ? 0.64 : 0.56;
  const longestWord = str.split(/\s+/).reduce((m, w) => Math.max(m, w.length), 1);
  // Fit longest single word within 92% of container width, and entire segment comfortably within ~1.45 lines
  const byWord = (availPx * 0.92) / (longestWord * charW);
  const bySeg = (availPx * 1.45) / (Math.max(1, str.length) * charW);
  const px = Math.min(targetPx, byWord, bySeg);
  return Math.round(Math.max(minPx, px) * 10) / 10;
}

/** Injects scoped CSS for shared-window GUIs, spatial archetypes, comma breaks, parens & slap overlays. */
function kEnsureStyles(doc) {
  if (!doc) return;
  let style = doc.getElementById(K_STYLE_ID);
  if (style && style.dataset.v === K_STYLE_VER) return;
  if (!style) {
    style = doc.createElement("style");
    style.id = K_STYLE_ID;
    doc.head.append(style);
  }
  style.dataset.v = K_STYLE_VER;
  const rawCss = `
.kv-k-secwin, .kv-k-secwin *, .kv-k-line, .kv-k-line *{box-sizing:border-box}
.kv-k-secwin{
  position:absolute;left:0;top:0;
  font-size:16px;
  transform-origin:0 0;
  transform-style:preserve-3d;
  backface-visibility:hidden;
  opacity:1;
  visibility:visible;
  pointer-events:none;
  transition:opacity var(--k-fade-in, 620ms) cubic-bezier(0.22, 1, 0.36, 1);
}
.kv-k-secwin > div,
.kv-k-line,
.kv-k-box,
.kv-k-row,
.kv-k-seg,
.kv-k-paren-row,
.kv-k-paren-inline,
.kv-k-w,
.kv-k-g,
.kv-k-gg-card,
.kv-k-gg-list,
.kv-k-gf-list,
.kv-k-gf-body,
.kv-k-dm-list,
.kv-k-dm-col,
.kv-k-vs-body,
.kv-k-vs-panel,
.kv-k-vs-tree,
.kv-k-cg-feed,
.kv-k-cg-dock,
.kv-k-cg-input,
.kv-k-wk-grid,
.kv-k-wk-side,
.kv-k-wk-toc,
.kv-k-yt-feed,
.kv-k-tm-list,
.kv-k-rc-list,
.kv-k-ml-list,
.kv-k-bg-list,
.kv-k-sh-list,
.kv-k-ticket-main{
  transform-style:preserve-3d;
}
.kv-k-secwin.kv-k-sec-wait{
  opacity:0;
  visibility:hidden;
  contain:layout style paint;
  transition:none;
}
.kv-k-secwin.kv-k-sec-out{
  opacity:0;
  visibility:visible;
  transition:opacity var(--k-fade-out, 580ms) cubic-bezier(0.32, 0, 0.2, 1);
}
.kv-k-sec-wait .kv-k-gg-caret,.kv-k-sec-out .kv-k-gg-caret,
.kv-k-sec-wait .kv-k-tm-cur,.kv-k-sec-out .kv-k-tm-cur{
  animation:none;
}
.kv-k-line.kv-k-sp-wait{
  opacity:0;
  visibility:hidden;
  transition:none;
}
.kv-k-line.kv-k-sp-active{
  opacity:1;
  visibility:visible;
  transition:opacity var(--k-fade-in, 540ms) cubic-bezier(0.22, 1, 0.36, 1);
}
.kv-k-line.kv-k-sp-out{
  opacity:0;
  visibility:visible;
  transition:opacity var(--k-fade-out, 500ms) cubic-bezier(0.32, 0, 0.2, 1);
}
.kv-k-line{color:var(--k-fg,#f4f4f4);font-size:16px}
.kv-k-box{overflow:visible}

/* Collision-free stacked segment layout */
.kv-k-row{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  flex:1 1 auto;
  min-width:0;
  gap:0.2em;
  line-height:1.25;
  max-width:100%;
}
.kv-k-seg{
  position:static;
  display:flex;
  flex-wrap:wrap;
  align-items:baseline;
  column-gap:0.32em;
  row-gap:0.14em;
  max-width:100%;
}
.kv-k-paren-row{
  position:static;
  display:flex;
  flex-wrap:wrap;
  align-items:baseline;
  column-gap:0.26em;
  row-gap:0.1em;
  font-size:max(10px, 0.54em);
  line-height:1.26;
  opacity:0.78;
  color:var(--k-muted,currentColor);
}
.kv-k-paren-top{margin-bottom:0.08em}
.kv-k-paren-bottom{margin-top:0.12em}
.kv-k-paren-only{font-size:max(11px, 0.62em);opacity:0.9;color:var(--k-fg,currentColor)}
.kv-k-paren-inline{
  position:static;
  display:inline-flex;
  flex-wrap:wrap;
  align-items:baseline;
  column-gap:0.22em;
  font-size:max(10px, 0.54em);
  line-height:1.2;
  opacity:0.78;
  align-self:flex-end;
  padding-bottom:0.08em;
  color:var(--k-muted,currentColor);
}

/* Word wrappers */
.kv-k-w{
  position:relative;
  z-index:1;
  display:inline-block;
  flex:0 0 auto;
  transform:translate3d(0,var(--ky,0em),var(--kz,11px))!important;
  transition:transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.kv-k-w.kv-k-hot{z-index:3;color:inherit;--kz:17px}
.kv-k-paren-row .kv-k-w,.kv-k-paren-inline .kv-k-w{--kz:5px}
.kv-k-g{
  display:inline-block;
  white-space:nowrap;
  text-shadow:var(--k-text-shadow, 0 4px 10px rgba(0,0,0,.44), 0 1px 2px rgba(0,0,0,.3));
  transition:text-shadow 200ms ease-out;
}
.kv-k-w.kv-k-hot .kv-k-g{
  text-shadow:var(--k-text-shadow-hot, 0 7px 16px rgba(0,0,0,.52), 0 2px 4px rgba(0,0,0,.34));
}
.kv-k-row.kv-k-fs-italic .kv-k-g{padding-right:0.09em}
.kv-k-sel{
  position:absolute;left:0;top:0;
  z-index:0;pointer-events:none;
  transform-origin:0 0;
  border-radius:3px;
  background:var(--k-sel-bg,var(--k-accent,#d4ff00));
  opacity:0;
  transform:translate3d(0,0,0) scale(0,1);
  transition:transform 220ms cubic-bezier(0.22, 1, 0.36, 1),opacity 180ms ease-out;
}

/* Held / elongated words: unmistakably bold + gentle scale so it stays inside the container */
.kv-k-w.kv-k-held{font-size:1.1em;--kz:19px}
.kv-k-w.kv-k-held .kv-k-g{
  font-weight:var(--k-held-wt,900)!important;
  color:var(--k-accent,#d4ff00);
  letter-spacing:0.015em;
  padding:0 0.03em;
}
.kv-k-w.kv-k-accent .kv-k-g{color:var(--k-accent,#d4ff00)}
.kv-k-w.kv-k-outline .kv-k-g{
  color:var(--k-fg,#ffffff);
  border:1.5px solid var(--k-fg,#ffffff);
  padding:0 0.14em 0.02em;
}
.kv-k-w.kv-k-pill{margin:0 0.04em}
.kv-k-w.kv-k-pill .kv-k-g{
  background:var(--k-accent,#d4ff00);
  color:var(--k-accent-fg,#111111);
  padding:0.02em 0.18em 0.05em;
}
.kv-k-w.kv-k-end-hl{--kz:16px}
.kv-k-w.kv-k-end-hl::before{
  content:"";
  position:absolute;
  inset:-0.04em -0.14em;
  z-index:-1;
  border-radius:4px;
  background:var(--k-accent,#d4ff00);
  opacity:0;
  transition:opacity 220ms ease-out;
  pointer-events:none;
}
.kv-k-w.kv-k-end-hl.on::before{opacity:1}
.kv-k-w.kv-k-end-hl .kv-k-g{
  color:var(--k-accent-fg,#111111)!important;
  font-weight:var(--k-held-wt,900)!important;
  text-shadow:none;
}
.kv-k-fs-condensed{font-stretch:condensed}

/* Single word after comma at end of sentence: slapped bold on top */
.kv-k-w.kv-k-slap{
  position:absolute!important;
  right:-0.15em;
  top:-0.48em;
  z-index:20;
  font-size:1.24em;
  line-height:0.98;
  padding:0.08em 0.24em 0.1em;
  background:var(--k-accent,#d4ff00);
  color:var(--k-accent-fg,#111111);
  border:2px solid var(--k-bg,#0e100f);
  box-shadow:4px 4px 0 rgba(0,0,0,.48);
  pointer-events:none;
  transform:translate3d(0,0,24px) rotate(var(--k-slap-rot,-4deg))!important;
}
.kv-k-w.kv-k-slap.kv-k-slap-long{font-size:1.08em}
.kv-k-w.kv-k-slap .kv-k-g{
  font-weight:900!important;
  color:var(--k-accent-fg,#111111)!important;
  text-transform:uppercase;
}

/* Shared-window line container override so lines flow inside the window */
.kv-k-secwin .kv-k-line{
  position:relative!important;
  left:auto!important;top:auto!important;
  transform:none!important;
  width:100%;
  backface-visibility:visible;
  contain:none;
  transition:opacity 280ms cubic-bezier(0.22, 1, 0.36, 1);
}
.kv-k-secwin .kv-k-line.kv-k-past{opacity:0.78}
.kv-k-secwin .kv-k-line.kv-k-active{opacity:1}

@keyframes kv-k-blink{0%,49%{opacity:1}50%,100%{opacity:0}}

.kv-k-win-gutefrage,
.kv-k-win-wiki,
.kv-k-win-receipt,
.kv-k-win-blog,
.kv-k-box.kv-k-ticket{
  --k-text-shadow:0 3px 8px rgba(15,23,42,.22), 0 1px 2px rgba(15,23,42,.16);
  --k-text-shadow-hot:0 6px 14px rgba(15,23,42,.28), 0 2px 4px rgba(15,23,42,.18);
}

/* ================================================================
   0) GUTEFRAGE.NET Q&A CARD (white card + blue header + answers)
   ================================================================ */
.kv-k-win-gutefrage{
  width:740px;
  background:#ffffff;color:#1b2430;
  border:1px solid #cfd8e3;
  border-radius:12px;
  box-shadow:8px 10px 0 rgba(0,0,0,.42);
  font-family:"KV Outfit","Helvetica Neue",Arial,sans-serif;
  --k-bg:#ffffff;--k-fg:#1b2430;--k-muted:#5c6b7c;--k-border:#d7e0ea;--k-accent:#0066cc;--k-accent-fg:#ffffff;--k-sel-bg:#0066cc;
}
.kv-k-gf-top{
  display:flex;align-items:center;justify-content:space-between;gap:14px;
  padding:10px 18px;
  border-radius:11px 11px 0 0;
  background:#0066cc;color:#ffffff;
}
.kv-k-gf-brand{
  display:inline-flex;align-items:center;gap:8px;
  font-size:17px;font-weight:800;letter-spacing:-0.02em;
}
.kv-k-gf-mark{
  display:inline-flex;align-items:center;justify-content:center;
  width:24px;height:24px;border-radius:6px;
  background:#ffffff;color:#0066cc;font-weight:900;font-size:14px;
}
.kv-k-gf-ask{
  background:#0052a3;color:#ffffff;border:1px solid rgba(255,255,255,.32);
  padding:5px 12px;border-radius:999px;font-size:11px;font-weight:700;
}
.kv-k-gf-qbox{
  padding:14px 20px 12px;border-bottom:1px solid #e4eaf1;background:#f8fbff;
}
.kv-k-gf-qmeta{
  display:flex;align-items:center;gap:8px;margin-bottom:6px;
  font-size:11px;color:#5c6b7c;font-weight:600;
}
.kv-k-gf-chip{
  background:#e1eefc;color:#0052a3;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;
}
.kv-k-gf-qtitle{
  font-size:20px;font-weight:800;color:#111924;line-height:1.2;letter-spacing:-0.015em;
}
.kv-k-gf-list{display:flex;flex-direction:column;padding:6px 0 10px}
.kv-k-box.kv-k-gutefrage-item{
  display:flex;align-items:flex-start;gap:12px;
  padding:10px 18px;border-left:4px solid transparent;border-bottom:1px solid #edf2f7;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-gutefrage-item{
  background:#eef5ff;border-left-color:#0066cc;
}
.kv-k-gf-av{
  flex:0 0 auto;width:30px;height:30px;border-radius:50%;
  background:#0066cc;color:#fff;font:800 12px/30px "KV Archivo",sans-serif;text-align:center;
  margin-top:2px;
}
.kv-k-gf-body{flex:1 1 auto;min-width:0}
.kv-k-gf-meta{
  font-size:11px;color:#5c6b7c;font-weight:600;margin-bottom:3px;
  display:flex;align-items:center;gap:8px;
}
.kv-k-gf-vote{
  flex:0 0 auto;align-self:center;
  padding:4px 9px;border-radius:6px;
  background:#edf2f7;color:#0052a3;
  font:800 11px/1 "KV Archivo",sans-serif;
}
.kv-k-line.kv-k-active .kv-k-gf-vote{background:#0066cc;color:#fff}

/* ================================================================
   0B) DM / LIVE MESSENGER FEED (dark rapid-fire channel)
   ================================================================ */
.kv-k-win-dm{
  width:700px;
  background:#14151a;color:#f1f3f9;
  border:1px solid #2b2e3a;border-radius:14px;
  box-shadow:8px 10px 0 rgba(0,0,0,.44);
  font-family:"KV Outfit",system-ui,sans-serif;
  --k-bg:#14151a;--k-fg:#f1f3f9;--k-muted:#8a90a2;--k-border:#2b2e3a;--k-accent:#a3e635;--k-accent-fg:#111408;--k-sel-bg:#a3e635;
}
.kv-k-dm-head{
  display:flex;align-items:center;justify-content:space-between;
  padding:10px 16px;background:#1a1c24;border-bottom:1px solid #2b2e3a;
  border-radius:13px 13px 0 0;
  font-size:13px;font-weight:700;
}
.kv-k-dm-ch{display:inline-flex;align-items:center;gap:8px}
.kv-k-dm-live{width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block}
.kv-k-dm-sub{font-size:11px;color:#8a90a2;font-weight:500}
.kv-k-dm-list{display:flex;flex-direction:column;padding:6px 0 10px}
.kv-k-box.kv-k-dm-item{
  display:flex;align-items:flex-start;gap:12px;
  padding:8px 16px;border-left:3px solid transparent;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-dm-item{
  background:rgba(163,230,53,.09);border-left-color:var(--k-accent,#a3e635);
}
.kv-k-dm-av{
  flex:0 0 auto;width:30px;height:30px;border-radius:7px;
  display:inline-flex;align-items:center;justify-content:center;
  font:900 13px/1 "KV Archivo",sans-serif;color:#101214;margin-top:2px;
}
.kv-k-dm-col{flex:1 1 auto;min-width:0}
.kv-k-dm-meta{
  display:flex;align-items:baseline;gap:8px;margin-bottom:2px;
  font-size:11px;color:#8a90a2;
}
.kv-k-dm-meta b{color:#eef0f6;font-weight:700}
.kv-k-dm-react{
  display:inline-flex;align-items:center;gap:4px;
  margin-top:4px;padding:2px 7px;border-radius:999px;
  background:#232633;border:1px solid #35394b;
  font:700 10px/1.2 ui-monospace,monospace;color:#d6ff70;
}

/* ================================================================
   1) GOOGLE SEARCH WINDOW (single dropdown, lines = suggestions)
   ================================================================ */
.kv-k-win-google{
  width:720px;
  padding:22px 28px 26px;
  background:#202124;
  border:1px solid #35373b;
  border-radius:18px;
  box-shadow:8px 10px 0 rgba(0,0,0,.42);
  font-family:"KV Outfit","Arial",sans-serif;
  --k-bg:#303134;--k-fg:#e8eaed;--k-muted:#9aa0a6;--k-border:#3c4043;--k-accent:#8ab4f8;--k-accent-fg:#171717;--k-sel-bg:#8ab4f8;
}
.kv-k-gg-logo{
  text-align:center;font-size:48px;font-weight:700;letter-spacing:-0.04em;
  color:#ffffff;margin-bottom:14px;line-height:1;
}
.kv-k-gg-card{
  background:#303134;
  border:1px solid #3c4043;
  border-radius:24px;
  box-shadow:0 3px 0 rgba(0,0,0,.28);
  padding:0 0 14px;
}
.kv-k-gg-bar{
  display:flex;align-items:center;gap:12px;
  padding:11px 16px 11px 18px;
  border-bottom:1px solid #4a4d52;
  margin:0 12px 4px;
}
.kv-k-gg-stats{
  padding:2px 22px 6px;font-size:10px;color:#8e949b;letter-spacing:.01em;
}
.kv-k-gg-query{
  flex:1 1 auto;font-size:17px;font-weight:500;color:#e8eaed;
  display:flex;align-items:center;min-height:24px;
}
.kv-k-gg-caret{
  display:inline-block;width:2px;height:1.1em;margin-left:2px;
  background:#e8eaed;animation:kv-k-blink 1s infinite;
}
.kv-k-gg-ki{
  flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;
  padding:6px 12px;border-radius:999px;
  background:#3c4043;border:1px solid #52565c;
  color:#e8eaed;font-size:12px;font-weight:600;
}
.kv-k-gg-list{display:flex;flex-direction:column;padding:4px 0 10px}
.kv-k-box.kv-k-google-item{
  display:flex;align-items:flex-start;gap:14px;
  padding:8px 20px;color:#e8eaed;
  border-radius:0;background:transparent;border-left:3px solid transparent;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-google-item{
  background:#3c4043;border-left-color:#8ab4f8;
}
.kv-k-gg-ico{margin-top:4px;color:#9aa0a6}
.kv-k-gg-btns{
  display:flex;justify-content:center;gap:12px;padding:6px 16px 6px;
}
.kv-k-gg-btn{
  background:#3c4043;color:#e8eaed;border-radius:4px;
  padding:8px 16px;font-size:12px;font-weight:500;
}
.kv-k-gg-foot{
  text-align:right;padding:4px 20px 0;font-size:10px;color:#9aa0a6;
}

/* ================================================================
   2) VS CODE EXPLORER WINDOW (lines = filenames in tree)
   ================================================================ */
.kv-k-win-vscode{
  width:650px;
  background:#011d24;
  border:1px solid #0f3a46;
  box-shadow:8px 10px 0 rgba(0,0,0,.44);
  font-family:Consolas,ui-monospace,monospace;
  --k-bg:#011d24;--k-fg:#d2f1f5;--k-muted:#6c9da6;--k-border:#0f3a46;--k-accent:#38bdf8;--k-accent-fg:#011d24;--k-sel-bg:#38bdf8;
}
.kv-k-vs-menu{
  display:flex;align-items:center;gap:16px;
  padding:7px 14px;background:#042630;border-bottom:1px solid #0e3844;
  font:500 12px/1 "KV Outfit",sans-serif;color:#a7d3db;
}
.kv-k-vs-body{display:flex;align-items:stretch}
.kv-k-vs-act{
  width:46px;flex:0 0 auto;background:#03212a;border-right:1px solid #0d3642;
  display:flex;flex-direction:column;align-items:center;gap:18px;padding:14px 0;
  color:#5f8f99;
}
.kv-k-vs-act-on{
  color:#e2f8fb;width:100%;display:flex;justify-content:center;
  border-left:2px solid #e2f8fb;padding:4px 0;
}
.kv-k-vs-panel{flex:1 1 auto;min-width:0;padding-bottom:14px}
.kv-k-vs-head{
  display:flex;justify-content:space-between;align-items:center;
  padding:10px 16px;font:600 11px/1 "KV Outfit",sans-serif;
  letter-spacing:.08em;color:#8cb8c2;border-bottom:1px solid #0a303b;
}
.kv-k-vs-proj{
  display:flex;align-items:center;justify-content:space-between;
  padding:8px 14px;font:700 12px/1 "KV Outfit",sans-serif;
  color:#cdebf0;background:#02242d;
}
.kv-k-vs-static{
  display:flex;align-items:center;gap:8px;padding:5px 14px;
  font-size:13px;color:#80aeb8;
}
.kv-k-vs-folder{
  display:inline-block;width:14px;height:11px;background:#c58b3a;
  border-top:2px solid #e5b262;flex-shrink:0;
}
.kv-k-vs-tree{display:flex;flex-direction:column;padding:2px 0}
.kv-k-box.kv-k-vscode-item{
  display:flex;align-items:center;gap:10px;
  padding:6px 16px 6px var(--vs-pad,28px);
  position:relative;border-left:2px solid transparent;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-vscode-item{
  background:#093744;border-left-color:var(--k-accent,#38bdf8);
}
.kv-k-vs-badge{
  flex:0 0 auto;min-width:20px;height:18px;padding:0 3px;
  display:inline-flex;align-items:center;justify-content:center;
  font:800 10px/1 "KV Archivo",sans-serif;border-radius:2px;
}
.kv-k-vs-ext{
  margin-left:auto;padding-left:10px;
  font-size:11px;color:#5c8e99;flex:0 0 auto;
}

/* ================================================================
   3) CHATGPT WINDOW (lines type in bottom bar -> sent as blue pills)
   ================================================================ */
.kv-k-win-chatgpt{
  width:720px;
  background:#070709;
  border:1px solid #22242b;
  border-radius:16px;
  padding:14px 22px 20px;
  box-shadow:8px 10px 0 rgba(0,0,0,.46);
  font-family:"KV Outfit",system-ui,sans-serif;
  --k-bg:#070709;--k-fg:#f2f3f5;--k-muted:#8e929f;--k-border:#252830;--k-accent:#3b82f6;--k-accent-fg:#ffffff;--k-sel-bg:#3b82f6;
}
.kv-k-cg-warn{
  text-align:center;font-size:11px;color:#787c88;margin-bottom:14px;
}
.kv-k-cg-feed{
  display:flex;flex-direction:column;gap:12px;
  min-height:110px;padding:4px 0 18px;
}
.kv-k-cg-sent{
  display:flex!important;justify-content:flex-end;
}
.kv-k-cg-sent .kv-k-box.kv-k-cg-msg{
  background:#1f4788;color:#ffffff;
  padding:10px 18px;border-radius:20px;
  max-width:82%;width:auto;
}
.kv-k-cg-reply{
  display:flex;flex-direction:column;gap:8px;
  align-self:flex-start;max-width:82%;padding:2px 4px;
  color:#d4d6dc;font-size:13px;line-height:1.4;
}
.kv-k-cg-icons{
  display:flex;align-items:center;gap:12px;color:#787c88;
}
.kv-k-cg-dock{
  display:flex;align-items:center;gap:12px;
  background:#1c1d22;border:1px solid #2f323b;border-radius:28px;
  padding:10px 12px 10px 18px;
}
.kv-k-cg-plus{font-size:20px;font-weight:400;color:#b4b8c4;line-height:1}
.kv-k-cg-input{
  flex:1 1 auto;min-width:0;min-height:28px;
  display:flex;align-items:center;
}
.kv-k-cg-ph{font-size:15px;color:#7b7f8d}
.kv-k-cg-live .kv-k-box.kv-k-cg-msg{
  background:transparent;padding:2px 0;color:#ffffff;width:100%;
}
.kv-k-cg-chip{
  flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;
  padding:6px 11px;border-radius:999px;
  border:1px solid #343742;color:#cfd3de;font-size:12px;font-weight:500;
}
.kv-k-cg-send{
  flex:0 0 auto;width:34px;height:34px;border-radius:50%;
  background:#2563eb;color:#ffffff;
  display:flex;align-items:center;justify-content:center;
}

/* ================================================================
   4) WIKIPEDIA ARTICLE (lines = chapters in Inhaltsverzeichnis)
   ================================================================ */
.kv-k-win-wiki{
  width:780px;
  background:#ffffff;color:#202122;
  border:1px solid #c8ccd1;
  box-shadow:8px 10px 0 rgba(0,0,0,.36);
  font-family:"KV Outfit",sans-serif;
  --k-bg:#ffffff;--k-fg:#202122;--k-muted:#54595d;--k-border:#c8ccd1;--k-accent:#3366cc;--k-accent-fg:#ffffff;--k-sel-bg:#3366cc;
}
.kv-k-wk-top{
  display:flex;align-items:center;gap:16px;
  padding:12px 22px;border-bottom:1px solid #eaecf0;
}
.kv-k-wk-brand{display:flex;align-items:center;gap:10px}
.kv-k-wk-wordmark{
  font-family:Georgia,"Times New Roman",serif;
  font-size:18px;letter-spacing:.08em;line-height:1.05;color:#000;
}
.kv-k-wk-wordmark small{
  display:block;font-size:9px;letter-spacing:.02em;color:#54595d;
}
.kv-k-wk-search{
  margin-left:auto;width:270px;padding:7px 10px;
  border:1px solid #a2a9b1;color:#72777d;font-size:12px;
  display:flex;align-items:center;gap:8px;
}
.kv-k-wk-grid{display:flex;align-items:flex-start;gap:24px;padding:18px 24px 24px}
.kv-k-wk-side{
  flex:0 0 47%;min-width:0;padding-right:16px;border-right:1px solid #eaecf0;
}
.kv-k-wk-toc-head{
  display:flex;align-items:center;gap:10px;margin-bottom:10px;
  font-size:13px;font-weight:700;color:#202122;
}
.kv-k-wk-toc-head span{
  font-weight:400;font-size:11px;color:#54595d;
  background:#f8f9fa;padding:2px 6px;border-radius:2px;
}
.kv-k-wk-start{font-size:13px;font-weight:700;margin-bottom:6px;color:#202122}
.kv-k-wk-toc{display:flex;flex-direction:column;gap:4px}
.kv-k-box.kv-k-wiki-item{
  display:flex;align-items:baseline;gap:8px;
  padding:4px 8px 4px var(--wk-pad,6px);
  border-left:2px solid transparent;
  color:#3366cc;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-wiki-item{
  color:#111111;border-left-color:#3366cc;background:#eaf3ff;
}
.kv-k-wk-num{
  flex:0 0 auto;font:600 11px/1 sans-serif;color:#72777d;
}
.kv-k-wk-art{flex:1 1 auto;min-width:0}
.kv-k-wk-title{
  font-family:Georgia,"Times New Roman",serif;
  font-size:28px;font-weight:400;line-height:1.15;color:#000;
  border-bottom:1px solid #a2a9b1;padding-bottom:6px;margin-bottom:6px;
}
.kv-k-wk-tabs{
  display:flex;gap:16px;font-size:12px;margin-bottom:14px;
  border-bottom:1px solid #eaecf0;
}
.kv-k-wk-tabs b{padding-bottom:6px;border-bottom:2px solid #000;color:#000}
.kv-k-wk-tabs span{color:#3366cc}
.kv-k-wk-redir{font-size:11px;font-style:italic;color:#54595d;margin-bottom:10px}
.kv-k-wk-sub{
  font-family:Georgia,serif;font-size:16px;color:#000;
  border-bottom:1px solid #eaecf0;padding-bottom:4px;margin:10px 0 8px;
}
.kv-k-wk-p{font-size:12px;line-height:1.55;color:#202122}
.kv-k-wk-link{color:#3366cc}

/* ================================================================
   5) YOUTUBE PAGE (one video header + live comment/chapter feed)
   ================================================================ */
.kv-k-win-youtube{
  width:720px;background:#0f0f0f;color:#f1f1f1;
  border:1px solid #2b2b2b;border-radius:14px;padding:16px 20px 18px;
  box-shadow:8px 10px 0 rgba(0,0,0,.44);
  font-family:"KV Outfit",sans-serif;
  --k-bg:#0f0f0f;--k-fg:#f1f1f1;--k-muted:#aaaaaa;--k-border:#2b2b2b;--k-accent:#ff0033;--k-accent-fg:#ffffff;--k-sel-bg:#ff0033;
}
.kv-k-yt-player{
  display:flex;align-items:center;gap:14px;
  padding-bottom:12px;margin-bottom:10px;border-bottom:1px solid #272727;
}
.kv-k-yt-scr{
  position:relative;width:112px;height:64px;background:#1d1d1d;border-radius:6px;
  display:flex;align-items:center;justify-content:center;flex:0 0 auto;
}
.kv-k-yt-bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:#3a3a3a}
.kv-k-yt-bar i{display:block;height:100%;background:#ff0033}
.kv-k-yt-headtitle{font-size:16px;font-weight:700;color:#fff}
.kv-k-yt-sub{font-size:11px;color:#aaa;margin-top:4px;display:flex;gap:10px;align-items:center}
.kv-k-yt-red{background:#ff0033;color:#fff;padding:2px 6px;font-size:9px;font-weight:800;border-radius:3px}
.kv-k-yt-feed{display:flex;flex-direction:column;gap:6px}
.kv-k-box.kv-k-youtube-item{
  display:flex;align-items:flex-start;gap:12px;
  padding:8px 10px;border-radius:8px;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-youtube-item{background:#1f1f1f}
.kv-k-yt-ts{
  flex:0 0 auto;padding:4px 7px;border-radius:4px;
  background:#263850;color:#3ea6ff;font:700 11px/1 ui-monospace,monospace;
  margin-top:3px;
}

/* ================================================================
   6) TERMINAL WINDOW (single shell buffer, lines = $ commands)
   ================================================================ */
.kv-k-win-terminal{
  width:700px;background:var(--k-bg,#0d100e);color:var(--k-fg,#eef4ee);
  border:1.5px solid var(--k-border,#29342d);
  box-shadow:8px 8px 0 var(--k-accent,#d4ff00);
  padding:0 20px 18px;
  font-family:Consolas,ui-monospace,monospace;
}
.kv-k-tm-bar{
  display:flex;align-items:center;justify-content:space-between;
  margin:0 -20px 12px;padding:8px 16px;
  border-bottom:1px solid var(--k-border,#29342d);
  font-size:11px;color:var(--k-muted,#7f9185);
}
.kv-k-tm-dots{display:flex;gap:6px}
.kv-k-tm-dots i{width:9px;height:9px;border:1px solid currentColor;display:block}
.kv-k-tm-list{display:flex;flex-direction:column;gap:6px}
.kv-k-box.kv-k-terminal-item{
  display:flex;align-items:baseline;gap:10px;padding:4px 0;
}
.kv-k-tm-ps{color:var(--k-accent,#d4ff00);font-weight:800;font-size:15px;flex:0 0 auto}
.kv-k-tm-cur{
  display:none;width:0.55em;height:1.05em;margin-left:4px;vertical-align:-0.15em;
  background:var(--k-accent,#d4ff00);animation:kv-k-blink 0.9s steps(1) infinite;
}
.kv-k-line.kv-k-active .kv-k-tm-cur{display:inline-block}

/* ================================================================
   7) RECEIPT (single continuous paper strip)
   ================================================================ */
.kv-k-win-receipt{
  width:520px;background:#f4efe4;color:#141414;
  border:1.5px solid #181818;padding:18px 22px;
  box-shadow:8px 10px 0 rgba(0,0,0,.35);
  font-family:Consolas,ui-monospace,monospace;
  --k-bg:#f4efe4;--k-fg:#141414;--k-muted:#676157;--k-border:#181818;--k-accent:#d92d1c;--k-accent-fg:#ffffff;--k-sel-bg:#d92d1c;
}
.kv-k-rc-head{
  text-align:center;padding-bottom:10px;margin-bottom:10px;
  border-bottom:1.5px dashed #181818;font-size:11px;letter-spacing:.12em;
}
.kv-k-rc-head b{display:block;font-size:15px;letter-spacing:.06em;margin-bottom:3px}
.kv-k-rc-list{display:flex;flex-direction:column;gap:6px}
.kv-k-box.kv-k-receipt-item{
  display:flex;align-items:baseline;gap:10px;padding:4px 4px;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-receipt-item{background:rgba(217,45,28,.08)}
.kv-k-rc-qty{font-size:11px;color:#676157;flex:0 0 auto}
.kv-k-rc-foot{
  display:flex;align-items:center;justify-content:space-between;
  padding-top:10px;margin-top:12px;border-top:1.5px dashed #181818;
  font-size:11px;color:#141414;
}

/* ================================================================
   8) EMAIL INBOX WINDOW (lines = email rows)
   ================================================================ */
.kv-k-win-mail{
  width:740px;background:var(--k-bg,#121318);color:var(--k-fg,#f1f2f6);
  border:1.5px solid var(--k-border,#2d303c);padding:0 0 12px;
  box-shadow:8px 10px 0 rgba(0,0,0,.42);
  font-family:"KV Outfit",sans-serif;
}
.kv-k-ml-top{
  display:flex;align-items:center;justify-content:space-between;
  padding:11px 18px;border-bottom:1.5px solid var(--k-border,#2d303c);
  font:700 12px/1 "KV Archivo",sans-serif;letter-spacing:.08em;text-transform:uppercase;
}
.kv-k-ml-cnt{
  background:var(--k-accent,#3d78ff);color:var(--k-accent-fg,#fff);
  padding:3px 8px;font-size:10px;
}
.kv-k-ml-list{display:flex;flex-direction:column}
.kv-k-box.kv-k-mail-item{
  display:flex;align-items:center;gap:12px;
  padding:9px 18px;border-bottom:1px solid var(--k-border,#262832);
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-mail-item{
  border-left:4px solid var(--k-accent,#3d78ff);background:rgba(255,255,255,.04);
}
.kv-k-ml-dot{
  width:7px;height:7px;background:var(--k-accent,#3d78ff);flex:0 0 auto;
}
.kv-k-line.kv-k-past .kv-k-ml-dot{opacity:0.25}
.kv-k-ml-from{
  width:92px;flex:0 0 auto;font:700 11px/1 ui-monospace,monospace;
  color:var(--k-muted,#8e93a4);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
}

/* ================================================================
   9) EDITORIAL BLOG ARTICLE (single article, lines = paragraphs)
   ================================================================ */
.kv-k-win-blog{
  width:680px;background:#f7f5ef;color:#141414;
  border:1.5px solid #181818;border-top:6px solid var(--k-accent,#e62e1b);
  padding:18px 26px 22px;box-shadow:8px 8px 0 rgba(0,0,0,.38);
  font-family:"KV Outfit",sans-serif;
  --k-bg:#f7f5ef;--k-fg:#141414;--k-muted:#636058;--k-border:#d2cdc2;
}
.kv-k-bg-meta{
  display:flex;align-items:center;justify-content:space-between;
  padding-bottom:10px;margin-bottom:12px;border-bottom:1px solid #d2cdc2;
  font:700 10px/1 "KV Archivo",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#636058;
}
.kv-k-bg-tag{background:var(--k-accent,#e62e1b);color:var(--k-accent-fg,#fff);padding:3px 8px}
.kv-k-bg-title{
  font-size:21px;font-weight:800;letter-spacing:-.02em;margin-bottom:12px;color:#111;
}
.kv-k-bg-list{display:flex;flex-direction:column;gap:8px}
.kv-k-box.kv-k-blog-item{padding:6px 0 6px 12px;border-left:3px solid transparent}
.kv-k-line.kv-k-active .kv-k-box.kv-k-blog-item{border-left-color:var(--k-accent,#e62e1b)}

/* ================================================================
   10) SWISS POSTER SHEET (single poster grid)
   ================================================================ */
.kv-k-win-sheet{
  width:720px;background:var(--k-bg,#0e100f);color:var(--k-fg,#f4f6f0);
  border:2px solid var(--k-fg,#f4f6f0);padding:18px 24px 22px;
}
.kv-k-sh-top{
  display:flex;justify-content:space-between;align-items:baseline;
  padding-bottom:10px;margin-bottom:14px;border-bottom:2px solid var(--k-accent,#d4ff00);
  font:900 12px/1 "KV Archivo",sans-serif;letter-spacing:.14em;text-transform:uppercase;
}
.kv-k-sh-list{display:flex;flex-direction:column;gap:10px}
.kv-k-box.kv-k-sheet-item{display:flex;align-items:flex-start;gap:16px;padding:4px 0}
.kv-k-sh-num{
  flex:0 0 38px;font:900 18px/1 "KV Outfit",sans-serif;color:var(--k-accent,#d4ff00);
  border-right:1.5px solid var(--k-border,#333);padding-right:10px;
}

/* ================================================================
   SPATIAL 3D ARCHETYPES (self-contained pixel scale)
   ================================================================ */
.kv-k-box.kv-k-ticket{
  width:560px;font-size:16px;
  background:#f4efe4;color:#161616;border:1.5px solid #1a1a1a;
  display:flex;align-items:stretch;
  box-shadow:6px 6px 0 rgba(0,0,0,.35);
  --k-fg:#161616;--k-bg:#f4efe4;--k-muted:#666055;--k-border:#1a1a1a;
}
.kv-k-ticket-main{flex:1 1 auto;min-width:0;padding:12px 18px 16px}
.kv-k-ticket-head{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  margin:-12px -18px 12px;padding:7px 14px;
  background:var(--k-accent,#e62e1b);color:var(--k-accent-fg,#fff);
  font:900 11px/1 "KV Archivo",sans-serif;letter-spacing:.14em;text-transform:uppercase;
}
.kv-k-ticket-stub{
  flex:0 0 auto;width:104px;padding:10px 12px;border-left:2px dashed #1a1a1a;
  display:flex;flex-direction:column;justify-content:space-between;gap:8px;
  background:#ebe4d5;font:700 10px/1.25 ui-monospace,monospace;color:#1a1a1a;
}
.kv-k-ticket-stub small{display:block;font-size:8px;letter-spacing:.12em;color:#666055}
.kv-k-ticket-stub b{font-size:13px;font-weight:900}

.kv-k-box.kv-k-popups{
  width:540px;font-size:16px;
  background:var(--k-bg,#15161b);color:var(--k-fg,#f3f4f8);
  border:1.5px solid var(--k-border,#323542);
  padding:0 18px 14px;
  box-shadow:7px 8px 0 rgba(0,0,0,.42);
}
.kv-k-pop-foot{
  display:flex;justify-content:flex-end;gap:8px;margin-top:12px;padding-top:10px;
  border-top:1px solid var(--k-border,#2c2f3b);
}
.kv-k-pop-btn{
  padding:5px 14px;border-radius:5px;font:700 11px/1 "KV Outfit",sans-serif;
  border:1px solid var(--k-border,#3c4050);color:var(--k-muted,#9aa0b2);
}
.kv-k-pop-ok{
  background:var(--k-accent,#d4ff00);color:var(--k-accent-fg,#111);border-color:transparent;
}
.kv-k-box.kv-k-popups .kv-k-bar{
  display:flex;align-items:center;gap:7px;
  margin:0 -18px 12px;padding:8px 14px;
  border-bottom:1px solid var(--k-border,#323542);
  font:600 11px/1 "KV Outfit",sans-serif;color:var(--k-muted,#8e93a4);
}
.kv-k-box.kv-k-popups .kv-k-dot{
  width:9px;height:9px;border-radius:50%;background:var(--k-border,#44485a);display:inline-block;
}
.kv-k-box.kv-k-popups .kv-k-badge{
  margin-left:auto;background:var(--k-accent,#d4ff00);color:var(--k-accent-fg,#111);
  padding:2px 7px;font-size:10px;font-weight:800;
}

.kv-k-box.kv-k-stamp{
  width:540px;font-size:16px;
  background:var(--k-bg,#131316);color:var(--k-fg,#f0f0f3);
  border:2px solid var(--k-fg,#f0f0f3);padding:0 18px 16px;
}
.kv-k-stamp-bar{
  display:flex;align-items:center;justify-content:space-between;gap:14px;
  margin:0 -18px 12px;padding:6px 14px;
  background:var(--k-accent,#ff4d00);color:var(--k-accent-fg,#111);
  font:900 11px/1 "KV Archivo",sans-serif;letter-spacing:.14em;text-transform:uppercase;
}
`;
  style.textContent =
    rawCss.replace(/(-?\d+(?:\.\d+)?)px\b/g, (_, n) => `${Math.round(Number(n) * K_HIRES * 10) / 10}px`) +
    "\n.kv-k-sel{width:100px;height:100px}\n";
}

/** Split word text into individual animatable letter spans (grapheme/surrogate safe). */
function kBuildChars(S, container, text, visible = false) {
  const chars = [];
  for (const ch of [...String(text || "")]) {
    const span = S.el("span", "kv-k-ch", container, ch === " " ? "\u00a0" : ch);
    span.style.display = "inline-block";
    span.style.opacity = visible ? "1" : "0";
    span.style.transformOrigin = "50% 60%";
    span.style.backfaceVisibility = "hidden";
    chars.push(span);
  }
  return chars;
}

function kApplyPalette(el, pal) {
  if (!pal) return;
  el.style.setProperty("--k-bg", pal.bg);
  el.style.setProperty("--k-fg", pal.fg);
  el.style.setProperty("--k-accent", pal.accent);
  el.style.setProperty("--k-accent-fg", pal.accentFg);
  el.style.setProperty("--k-muted", pal.muted);
  el.style.setProperty("--k-border", pal.border);
  el.style.setProperty("--k-sel-bg", pal.selBg);
  el.style.setProperty("--k-sel-fg", pal.selFg);
}

/**
 * Parses a line's word list into:
 * - topParens: leading (...) words (half-size above)
 * - segments: comma-split main rows (with inline (...) chunks at half-size)
 * - slapIndex: single word after the last comma at sentence end (slapped bold on top)
 * - bottomParens: trailing (...) words (half-size underneath)
 */
function kParseLineLayout(words) {
  const n = words.length;
  const isParen = new Array(n).fill(false);
  let depth = 0;
  for (let k = 0; k < n; k++) {
    const t = String(words[k].text || "");
    const opens = (t.match(/\(/g) || []).length;
    const closes = (t.match(/\)/g) || []).length;
    if (depth > 0 || t.trim().startsWith("(")) isParen[k] = true;
    depth = Math.max(0, depth + opens - closes);
  }

  let firstMain = -1;
  let lastMain = -1;
  for (let k = 0; k < n; k++) {
    if (!isParen[k]) {
      if (firstMain < 0) firstMain = k;
      lastMain = k;
    }
  }

  if (firstMain < 0) {
    return {
      topParens: [],
      segments: [],
      slapIndex: -1,
      bottomParens: Array.from({ length: n }, (_, k) => k),
      onlyParens: true,
    };
  }

  const topParens = [];
  for (let k = 0; k < firstMain; k++) topParens.push(k);
  const bottomParens = [];
  for (let k = lastMain + 1; k < n; k++) bottomParens.push(k);

  const segments = [[]];
  for (let k = firstMain; k <= lastMain; k++) {
    const paren = isParen[k];
    segments[segments.length - 1].push({ k, paren });
    const txt = String(words[k].text || "").trim();
    if (!paren && /,$/.test(txt) && k < lastMain) segments.push([]);
  }
  const cleanSegs = segments.filter((seg) => seg.length > 0);

  let slapIndex = -1;
  if (cleanSegs.length >= 2) {
    const lastSeg = cleanSegs[cleanSegs.length - 1];
    const mainInLast = lastSeg.filter((item) => !item.paren);
    if (mainInLast.length === 1 && lastSeg.length === 1) {
      slapIndex = mainInLast[0].k;
      cleanSegs.pop();
    }
  }

  return { topParens, segments: cleanSegs, slapIndex, bottomParens, onlyParens: false };
}

/** Shared line builder with explicit container-matched pixel font sizing. */
function kLineBase(
  S,
  line,
  ctx,
  type,
  { px, minPx, availPx, wt, family, forceFont, preserveColors, chrome, inWindow, isMono },
) {
  const empty = !String(line.text || "").trim() || !line.words?.length;
  const sec = ctx.section;
  const pal = sec?.palette;
  const fs = sec?.fontStyle;

  const el = S.el("div", "kv-k-line");
  el.style.transformOrigin = "0 0";
  if (!inWindow) kApplyPalette(el, pal);

  const box = S.el("div", `kv-k-box kv-k-${type}`, el);
  if (empty) box.style.display = "none";

  const pre = chrome?.pre?.(box);
  const rowParent = chrome?.wrapRow?.(box) || box;
  const row = S.el("div", "kv-k-row", rowParent);

  const layout = empty
    ? { topParens: [], segments: [], slapIndex: -1, bottomParens: [], onlyParens: false }
    : kParseLineLayout(line.words);

  let measureText = line.text;
  if (layout.segments.length > 1) {
    measureText = layout.segments
      .map((seg) => seg.map((it) => line.words[it.k].text).join(" "))
      .reduce((a, b) => (b.length > a.length ? b : a), "");
  }

  const activeWeight = forceFont ? wt : (fs?.weight || wt);
  const activeFamily = forceFont ? family : (fs?.family || family);
  const monoFlag = isMono || (!forceFont && fs?.id === "mono");
  const fontPx = kFitPx(
    measureText || line.text,
    (px || 18) * K_HIRES,
    (minPx || 13) * K_HIRES,
    (availPx || 520) * K_HIRES,
    monoFlag,
  );

  row.style.fontSize = `${fontPx}px`;
  row.style.fontWeight = String(activeWeight);
  row.style.fontFamily = activeFamily;
  el.style.setProperty("--k-held-wt", String(fs?.heldWeight || 900));

  if (!forceFont && fs) {
    if (fs.transform !== "none") row.style.textTransform = fs.transform;
    if (fs.tracking) row.style.letterSpacing = fs.tracking;
    if (fs.style !== "normal") {
      row.style.fontStyle = fs.style;
      row.classList.add("kv-k-fs-italic");
    }
    if (fs.id === "condensed") row.classList.add("kv-k-fs-condensed");
  }

  const sel = S.el("div", "kv-k-sel", row);

  const words = new Array(line.words.length);

  const makeWordEl = (parent, k, opts = {}) => {
    const w = line.words[k];
    const we = S.el("span", "kv-k-w", parent);
    we.style.overflow = "visible";

    const isParen = !!opts.paren;
    const isSlap = !!opts.slap;
    const isHeld = !isParen && !isSlap && kIsHeldWord(w, line, k);
    const ky = isParen || isSlap || inWindow ? 0 : (kRand(ctx.songId, "ky", w.i) - 0.5) * 0.05;

    we.style.setProperty("--ky", `${ky.toFixed(3)}em`);
    we.style.setProperty("--ks", "1");
    we.held = isHeld;
    we.heldDur = Number(w.dur) || 0.72;
    we.paren = isParen;
    we.slap = isSlap;

    if (isSlap) {
      const rot = (kRand(ctx.songId, "slaprot", w.i) < 0.5 ? -1 : 1) * (3 + kRand(ctx.songId, "slapmag", w.i) * 4);
      we.slapRot = Math.round(rot * 10) / 10;
      we.style.setProperty("--k-slap-rot", `${we.slapRot}deg`);
      we.classList.add("kv-k-slap");
      if (w.text.length > 10) we.classList.add("kv-k-slap-long");
      we.style.opacity = "0";
      we.style.visibility = "hidden";
    } else if (isHeld) {
      we.classList.add("kv-k-held");
    } else if (!isParen && !preserveColors) {
      const rStyle = kRand(ctx.songId, "wsty", w.i);
      const outlineCut = fs?.outlineChance || 0.12;
      if (rStyle < 0.07) we.classList.add("kv-k-pill");
      else if (rStyle < 0.07 + outlineCut) we.classList.add("kv-k-outline");
      else if (rStyle < 0.2 + outlineCut) we.classList.add("kv-k-accent");
    }

    if (isSlap) {
      we.g = S.el("span", "kv-k-g", we, w.text);
      we.g.style.opacity = "1";
      we.g.style.transformOrigin = "50% 60%";
      we.chars = null;
    } else {
      we.g = S.el("span", "kv-k-g", we);
      we.g.style.opacity = "1";
      we.g.style.transformOrigin = "50% 60%";
      we.chars = kBuildChars(S, we.g, w.text, false);
    }
    words[k] = we;
    return we;
  };

  if (layout.topParens.length) {
    const pRow = S.el("div", "kv-k-paren-row kv-k-paren-top", row);
    for (const k of layout.topParens) makeWordEl(pRow, k, { paren: true });
  }

  layout.segments.forEach((seg, sIdx) => {
    const segEl = S.el("div", "kv-k-seg", row);
    if (sIdx === 0) chrome?.segStart?.(segEl);
    let inlineWrap = null;
    for (const item of seg) {
      if (item.paren) {
        if (!inlineWrap) inlineWrap = S.el("span", "kv-k-paren-inline", segEl);
        makeWordEl(inlineWrap, item.k, { paren: true });
      } else {
        inlineWrap = null;
        makeWordEl(segEl, item.k, { paren: false });
      }
    }
    if (sIdx === layout.segments.length - 1) chrome?.segEnd?.(segEl);
  });

  if (layout.bottomParens.length) {
    const cls = layout.onlyParens ? "kv-k-paren-row kv-k-paren-only" : "kv-k-paren-row kv-k-paren-bottom";
    const pRow = S.el("div", cls, row);
    for (const k of layout.bottomParens) makeWordEl(pRow, k, { paren: true });
  }

  if (layout.slapIndex >= 0) {
    makeWordEl(row, layout.slapIndex, { slap: true });
  }

  chrome?.post?.(box, row, rowParent);
  return { el, box, textRow: row, sel, rowSel: null, words, pre, empty, fontPx };
}

/** Standard visibility sync for list-based shared windows (keeps up to maxPast lines visible). */
function kSyncListWindow(secFrame, activeL, nodes, maxPast = 6) {
  const sec = secFrame.sec;
  const visiblePast = [];
  for (let x = sec.from; x < activeL; x++) {
    const r = nodes.get(x);
    if (r && !r.empty) visiblePast.push(r);
  }
  const limit = Math.max(maxPast, 8);
  const keepFrom = Math.max(0, visiblePast.length - limit);
  const keepSet = new Set(visiblePast.slice(keepFrom).map((r) => r.L));

  for (let x = sec.from; x <= sec.to; x++) {
    const rec = nodes.get(x);
    if (!rec) continue;
    const isPast = x < activeL;
    const isActive = x === activeL;
    const isNext = x > activeL;
    const show = !rec.empty && (isActive || (isPast && keepSet.has(x)));
    const nextVis = show ? (isActive ? 2 : 1) : 0;
    if (rec._vis === nextVis) continue;
    rec._vis = nextVis;
    rec.el.classList.toggle("kv-k-past", isPast);
    rec.el.classList.toggle("kv-k-active", isActive);
    rec.el.classList.toggle("kv-k-next", isNext);
    rec.el.style.display = show ? "" : "none";
    rec.el.style.visibility = show ? "visible" : "hidden";
    rec.el.style.opacity = show ? "" : "0";
  }
}

/* ========================================================================
   0) GUTEFRAGE.NET Q&A CARD (white card + blue header + live answer rows)
   ======================================================================== */
const gutefrage = {
  mode: "window",
  maxPast: 5,
  xBias: 0,
  buildWindow(S, sec, lines) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-gutefrage", el);

    const top = S.el("div", "kv-k-gf-top", win);
    const brand = S.el("div", "kv-k-gf-brand", top);
    S.el("span", "kv-k-gf-mark", brand, "?");
    S.el("span", "kv-k-t", brand, "gutefrage");
    S.el("span", "kv-k-gf-ask", top, "Frage stellen");

    const qbox = S.el("div", "kv-k-gf-qbox", win);
    const qmeta = S.el("div", "kv-k-gf-qmeta", qbox);
    const cat = K_GF_CATS[Math.floor(kRand(String(S.song?.id || "x"), "gfcat", sec.index) * K_GF_CATS.length)];
    S.el("span", "kv-k-gf-chip", qmeta, cat);
    S.el("span", "kv-k-t", qmeta, `${S.song?.artist || "Community"} · vor ${sec.index + 2} Min.`);
    const qTitle = S.el("div", "kv-k-gf-qtitle", qbox, lines[sec.from]?.text || S.song?.title || "Was meint dieser Track?");

    const list = S.el("div", "kv-k-gf-list", win);
    return { el, win, list, qTitle };
  },
  build(S, line, ctx) {
    const author = K_GF_AUTHORS[Math.floor(kRand(ctx.songId, "gfauth", ctx.lineIdx) * K_GF_AUTHORS.length)];
    const votes = ctx.repeatCount > 1 ? 120 + ctx.repeatCount * 43 : 4 + Math.floor(kRand(ctx.songId, "gfvote", ctx.lineIdx) * 84);
    const mins = 1 + (ctx.lineIdx % 19);
    return kLineBase(S, line, ctx, "gutefrage-item", {
      px: 22,
      minPx: 15.5,
      availPx: 590,
      wt: 600,
      family: '"KV Outfit", "Helvetica Neue", Arial, sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      chrome: {
        pre: (box) => {
          S.el("span", "kv-k-gf-av", box, author[0].toUpperCase());
        },
        wrapRow: (box) => {
          const body = S.el("div", "kv-k-gf-body", box);
          const meta = S.el("div", "kv-k-gf-meta", body);
          S.el("b", "kv-k-t", meta, author);
          S.el("span", "kv-k-t", meta, `· vor ${mins} Min.`);
          return body;
        },
        post: (box) => {
          S.el("span", "kv-k-gf-vote", box, `▲ ${votes}`);
        },
      },
    });
  },
  syncWindow(secFrame, activeL, nodes, lines) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
    if (secFrame.qTitle && lines[secFrame.sec.from]) {
      secFrame.qTitle.textContent = String(lines[secFrame.sec.from].text || S.song?.title || "Frage");
    }
  },
};

/* ========================================================================
   0B) DM / LIVE MESSENGER FEED (dark rapid-fire channel)
   ======================================================================== */
const dm = {
  mode: "window",
  maxPast: 6,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-dm", el);
    const head = S.el("div", "kv-k-dm-head", win);
    const ch = S.el("div", "kv-k-dm-ch", head);
    S.el("i", "kv-k-dm-live", ch);
    S.el("span", "kv-k-t", ch, "# lyrics-live");
    S.el("span", "kv-k-dm-sub", head, `${S.song?.title || "Track"} · sec-${sec.index + 1}`);
    const list = S.el("div", "kv-k-dm-list", win);
    return { el, win, list };
  },
  build(S, line, ctx) {
    const user = K_DM_USERS[Math.floor(kRand(ctx.songId, "dmusr", ctx.lineIdx) * K_DM_USERS.length)];
    const hasReact = ctx.repeatCount > 1 || kRand(ctx.songId, "dmre", ctx.lineIdx) < 0.28;
    const reactCnt = ctx.repeatCount > 1 ? ctx.repeatCount * 7 : 2 + Math.floor(kRand(ctx.songId, "dmrc", ctx.lineIdx) * 14);
    return kLineBase(S, line, ctx, "dm-item", {
      px: 21,
      minPx: 15.5,
      availPx: 560,
      wt: 600,
      family: '"KV Outfit", system-ui, sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      chrome: {
        pre: (box) => {
          const av = S.el("span", "kv-k-dm-av", box, user.name[0].toUpperCase());
          av.style.background = user.color;
        },
        wrapRow: (box) => {
          const col = S.el("div", "kv-k-dm-col", box);
          const meta = S.el("div", "kv-k-dm-meta", col);
          S.el("b", "kv-k-t", meta, user.name);
          S.el("span", "kv-k-t", meta, ctx.timecode);
          return col;
        },
        post: (_box, _row, rowParent) => {
          if (hasReact) {
            S.el("span", "kv-k-dm-react", rowParent, ctx.repeatCount > 1 ? `↻ ×${ctx.repeatCount}` : `🔥 ${reactCnt}`);
          }
        },
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   1) GOOGLE SEARCH WINDOW (query: 17px -> suggestion lyrics: 22px)
   ======================================================================== */
const google = {
  mode: "window",
  maxPast: 6,
  xBias: 0.12,
  buildWindow(S, sec, lines) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-google", el);
    S.el("div", "kv-k-gg-logo", win, "Google");
    const card = S.el("div", "kv-k-gg-card", win);

    const bar = S.el("div", "kv-k-gg-bar", card);
    bar.append(kSvg(S.doc, "M9.5 3a6.5 6.5 0 0 1 5.2 10.4l5 5-1.4 1.4-5-5A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z", 18, "#9aa0a6"));
    const qWrap = S.el("div", "kv-k-gg-query", bar);
    const queryEl = S.el("span", "kv-k-t", qWrap, (lines[sec.from]?.text || S.song?.title || "").split(/\s+/).slice(0, 2).join(" "));
    S.el("span", "kv-k-gg-caret", qWrap);
    const ki = S.el("div", "kv-k-gg-ki", bar);
    ki.append(kSvg(S.doc, "M12 2l1.8 4.8L19 8.5l-4.8 1.8L12 15l-1.8-4.7L5 8.5l5.2-1.7z", 13, "#e8eaed"));
    S.el("span", "kv-k-t", ki, "KI-Modus");

    S.el("div", "kv-k-gg-stats", card, "Ungefähr 142.000 Ergebnisse (0,04 Sekunden)");
    const list = S.el("div", "kv-k-gg-list", card);
    const btns = S.el("div", "kv-k-gg-btns", card);
    S.el("span", "kv-k-gg-btn", btns, "Google Suche");
    S.el("span", "kv-k-gg-btn", btns, "Auf gut Glück!");
    S.el("div", "kv-k-gg-foot", card, "Unangemessene Vervollständigungen melden");

    return { el, win, list, queryEl };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "google-item", {
      px: 22,
      minPx: 15.5,
      availPx: 590,
      wt: 600,
      family: '"KV Outfit", Arial, sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      chrome: {
        pre: (box) => {
          const ic = S.el("span", "kv-k-gg-ico", box);
          ic.append(kSvg(S.doc, "M9.5 3a6.5 6.5 0 0 1 5.2 10.4l5 5-1.4 1.4-5-5A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z", 15, "#9aa0a6"));
        },
      },
    });
  },
  syncWindow(secFrame, activeL, nodes, lines) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
    const activeLine = lines[activeL];
    if (activeLine && secFrame.queryEl) {
      const lead = String(activeLine.text || "").split(/\s+/).slice(0, 2).join(" ");
      secFrame.queryEl.textContent = lead || "suche";
    }
  },
};

/* ========================================================================
   2) VS CODE EXPLORER WINDOW (folders: 13px -> filenames: 16px)
   ======================================================================== */
const vscode = {
  mode: "window",
  maxPast: 7,
  xBias: 0.1,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-vscode", el);

    const menu = S.el("div", "kv-k-vs-menu", win);
    menu.append(kSvg(S.doc, "M12 3L4 21h3.4l1.9-4.5h5.4L16.6 21H20L12 3zm-1.4 10.4L12 9.2l1.4 4.2h-2.8z", 15, "#38bdf8"));
    for (const m of ["File", "Edit", "Selection", "View", "Go", "Run", "Terminal"]) {
      S.el("span", "kv-k-t", menu, m);
    }

    const body = S.el("div", "kv-k-vs-body", win);
    const act = S.el("div", "kv-k-vs-act", body);
    const activeIco = S.el("div", "kv-k-vs-act-on", act);
    activeIco.append(kSvg(S.doc, "M6 2h8l5 5v15H6V2zm7 1.5V8h4.5L13 3.5zM3 6h2v14h10v2H3V6z", 20));
    act.append(kSvg(S.doc, "M9.5 3a6.5 6.5 0 0 1 5.2 10.4l5 5-1.4 1.4-5-5A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z", 18));
    act.append(kSvg(S.doc, "M6 3a3 3 0 1 0 2 5.24V15a3 3 0 1 0 2 0V9.5c0-.83.67-1.5 1.5-1.5H15a3 3 0 1 0 0-2h-3.5A3.5 3.5 0 0 0 8 9.5V8.24A3 3 0 0 0 6 3z", 18));
    act.append(kSvg(S.doc, "M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 2h7v5h-7v-5z", 18));

    const panel = S.el("div", "kv-k-vs-panel", body);
    const head = S.el("div", "kv-k-vs-head", panel);
    S.el("span", "kv-k-t", head, "EXPLORER");
    S.el("span", "kv-k-t", head, "···");

    const projName = (S.song?.title || "spotify-visualizer").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 22) || "project";
    const proj = S.el("div", "kv-k-vs-proj", panel);
    S.el("span", "kv-k-t", proj, `▾ ${projName}`);
    S.el("span", "kv-k-t", proj, `sec-${sec.index + 1}`);

    const f1 = S.el("div", "kv-k-vs-static", panel);
    S.el("span", "kv-k-t", f1, "▸");
    S.el("i", "kv-k-vs-folder", f1);
    S.el("span", "kv-k-t", f1, "dist");

    const f2 = S.el("div", "kv-k-vs-static", panel);
    S.el("span", "kv-k-t", f2, "▾");
    S.el("i", "kv-k-vs-folder", f2);
    S.el("span", "kv-k-t", f2, "src / kinetic-ui");

    const list = S.el("div", "kv-k-vs-tree", panel);
    return { el, win, list };
  },
  build(S, line, ctx) {
    const ftype = K_VSC_TYPES[Math.floor(kRand(ctx.songId, "vsext", ctx.lineIdx) * K_VSC_TYPES.length)];
    const depth = Math.floor(kRand(ctx.songId, "vsdep", ctx.lineIdx) * 3);
    const pad = Math.round((26 + depth * 18) * K_HIRES);
    const rec = kLineBase(S, line, ctx, "vscode-item", {
      px: 19,
      minPx: 14,
      availPx: 460 - depth * 18,
      wt: 500,
      family: 'Consolas, ui-monospace, monospace',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      isMono: true,
      chrome: {
        pre: (box) => {
          box.style.setProperty("--vs-pad", `${pad}px`);
          const b = S.el("span", "kv-k-vs-badge", box, ftype.tag);
          b.style.background = ftype.bg;
          b.style.color = ftype.fg;
        },
        post: (box) => {
          S.el("span", "kv-k-vs-ext", box, ftype.ext);
        },
      },
    });
    const slot = Math.floor(kRand(ctx.songId, "vsslot", ctx.lineIdx) * 100);
    rec.el.style.order = String(slot);
    return rec;
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   3) CHATGPT WINDOW (placeholder: 15px, reply: 13px -> prompts: 18px)
   ======================================================================== */
const chatgpt = {
  mode: "window",
  maxPast: 3,
  xBias: 0,
  buildWindow(S) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-chatgpt", el);
    S.el("div", "kv-k-cg-warn", win, "ChatGPT kann Fehler machen. Prüfe wichtige Infos.");
    const feed = S.el("div", "kv-k-cg-feed", win);

    const dock = S.el("div", "kv-k-cg-dock", win);
    S.el("span", "kv-k-cg-plus", dock, "+");
    const inputWrap = S.el("div", "kv-k-cg-input", dock);
    const placeholder = S.el("span", "kv-k-cg-ph", inputWrap, "ChatGPT fragen");

    const chip = S.el("span", "kv-k-cg-chip", dock);
    chip.append(kSvg(S.doc, "M12 2a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2zm-2 18h4v1a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1z", 13, "#cfd3de"));
    S.el("span", "kv-k-t", chip, "Nachdenken");

    dock.append(kSvg(S.doc, "M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z", 16, "#9aa0ae"));
    const send = S.el("span", "kv-k-cg-send", dock);
    send.append(kSvg(S.doc, "M12 4l-7 7h4.5v9h5v-9H19l-7-7z", 16, "#ffffff"));

    return { el, win, list: feed, feed, inputWrap, placeholder };
  },
  build(S, line, ctx) {
    const rec = kLineBase(S, line, ctx, "cg-msg", {
      px: 21,
      minPx: 15.5,
      availPx: 430,
      wt: 500,
      family: '"KV Outfit", system-ui, sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
    });
    const reply = S.el("div", "kv-k-cg-reply");
    reply.style.display = "none";
    const rTxt = K_CG_REPLIES[Math.floor(kRand(ctx.songId, "cgr", ctx.lineIdx) * K_CG_REPLIES.length)];
    S.el("div", "kv-k-t", reply, rTxt);
    const icons = S.el("div", "kv-k-cg-icons", reply);
    icons.append(kSvg(S.doc, "M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z", 13));
    icons.append(kSvg(S.doc, "M1 21h4V9H1v12zm22-11a2 2 0 0 0-2-2h-6.3l1-4.6V3a1.5 1.5 0 0 0-.4-1.1L14.2 1 7.6 7.6A2 2 0 0 0 7 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 1.8-1.2l3-7c.1-.2.2-.5.2-.8v-2z", 13));
    icons.append(kSvg(S.doc, "M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z", 13));
    rec.replyEl = reply;
    rec.cgLoc = "none";
    return rec;
  },
  syncWindow(secFrame, activeL, nodes, _lines, S) {
    const sec = secFrame.sec;
    const visiblePast = [];
    for (let x = sec.from; x < activeL; x++) {
      const r = nodes.get(x);
      if (r && !r.empty) visiblePast.push(r);
    }
    const keepFrom = Math.max(0, visiblePast.length - this.maxPast);
    const keepSet = new Set(visiblePast.slice(keepFrom).map((r) => r.L));
    let hasLive = false;

    for (let x = sec.from; x <= sec.to; x++) {
      const rec = nodes.get(x);
      if (!rec) continue;
      const isPast = x < activeL;
      const isActive = x === activeL;
      const isNext = x > activeL;
      rec.el.classList.toggle("kv-k-past", isPast);
      rec.el.classList.toggle("kv-k-active", isActive);
      rec.el.classList.toggle("kv-k-next", isNext);

      if (isActive && !rec.empty) {
        hasLive = true;
        if (rec.cgLoc !== "input") {
          secFrame.inputWrap.append(rec.el);
          rec.cgLoc = "input";
          rec.metrics = null;
        }
        rec.el.classList.remove("kv-k-cg-sent");
        rec.el.classList.add("kv-k-cg-live");
        rec.el.style.display = "";
        rec.el.style.visibility = "visible";
        rec.el.style.opacity = "";
        if (rec.replyEl) rec.replyEl.style.display = "none";
      } else if (isPast && keepSet.has(x)) {
        const justSent = rec.cgLoc === "input";
        if (rec.cgLoc !== "feed") {
          secFrame.feed.append(rec.el);
          if (rec.replyEl) secFrame.feed.append(rec.replyEl);
          rec.cgLoc = "feed";
          rec.metrics = null;
        }
        rec.el.classList.remove("kv-k-cg-live");
        rec.el.classList.add("kv-k-cg-sent");
        rec.el.style.display = "";
        rec.el.style.visibility = "visible";
        rec.el.style.opacity = "1";
        if (rec.replyEl) rec.replyEl.style.display = "";
        if (justSent && !S.jump) {
          S.anim(
            rec.box,
            [
              { transform: "translate3d(0, 26px, 0) scale(.92)", opacity: 0.4 },
              { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
            ],
            { duration: 240, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" },
          );
          if (rec.replyEl) {
            S.anim(
              rec.replyEl,
              [
                { transform: "translate3d(0, 10px, 0)", opacity: 0 },
                { transform: "translate3d(0, 0, 0)", opacity: 1 },
              ],
              { duration: 260, delay: 90, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" },
            );
          }
        }
      } else {
        rec.el.style.display = "none";
        rec.el.style.visibility = "hidden";
        rec.el.style.opacity = "0";
        if (rec.replyEl) rec.replyEl.style.display = "none";
      }
    }

    if (secFrame.placeholder) {
      secFrame.placeholder.style.display = hasLive ? "none" : "";
    }
  },
};

/* ========================================================================
   4) WIKIPEDIA ARTICLE (TOC heading: 13px -> chapter entries: 15px)
   ======================================================================== */
const wiki = {
  mode: "window",
  maxPast: 7,
  xBias: -0.24,
  buildWindow(S) {
    const title = S.song?.title || "Artikel";
    const artist = S.song?.artist || "Interpret";
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-wiki", el);

    const top = S.el("div", "kv-k-wk-top", win);
    top.append(kSvg(S.doc, "M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z", 18, "#54595d"));
    const brand = S.el("div", "kv-k-wk-brand", top);
    brand.append(kSvg(S.doc, "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 0 1 7.45 5H15.8a14.4 14.4 0 0 0-1.7-4.5A8 8 0 0 1 12 4zm-2.1.5A14.4 14.4 0 0 0 8.2 9H4.55A8 8 0 0 1 9.9 4.5zM4.07 11h3.79c-.1.66-.16 1.32-.16 2s.06 1.34.16 2H4.07a8 8 0 0 1 0-4zm.48 6H8.2a14.4 14.4 0 0 0 1.7 4.5A8 8 0 0 1 4.55 17z", 28, "#202122"));
    const wm = S.el("div", "kv-k-wk-wordmark", brand, "WIKIPEDIA");
    S.el("small", "kv-k-t", wm, "Die freie Enzyklopädie");

    const srch = S.el("div", "kv-k-wk-search", top);
    srch.append(kSvg(S.doc, "M9.5 3a6.5 6.5 0 0 1 5.2 10.4l5 5-1.4 1.4-5-5A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z", 13, "#72777d"));
    S.el("span", "kv-k-t", srch, "Wikipedia durchsuchen");

    const grid = S.el("div", "kv-k-wk-grid", win);
    const side = S.el("div", "kv-k-wk-side", grid);
    const tocHead = S.el("div", "kv-k-wk-toc-head", side);
    S.el("b", "kv-k-t", tocHead, "Inhaltsverzeichnis");
    S.el("span", "kv-k-t", tocHead, "Verbergen");
    S.el("div", "kv-k-wk-start", side, "(Anfang)");
    const list = S.el("div", "kv-k-wk-toc", side);

    const art = S.el("div", "kv-k-wk-art", grid);
    S.el("div", "kv-k-wk-title", art, title);
    const tabs = S.el("div", "kv-k-wk-tabs", art);
    S.el("b", "kv-k-t", tabs, "Artikel");
    S.el("span", "kv-k-t", tabs, "Diskussion");
    S.el("div", "kv-k-wk-redir", art, `„${title}“ ist ein Eintrag in der freien Enzyklopädie.`);
    const subHeading = S.el("div", "kv-k-wk-sub", art, "Überblick");
    const p1 = S.el("div", "kv-k-wk-p", art);
    S.el("b", "kv-k-t", p1, title);
    p1.append(S.doc.createTextNode(" ist ein Titel von "));
    S.el("span", "kv-k-wk-link", p1, artist);
    p1.append(S.doc.createTextNode(". Die einzelnen Zeilen des Stücks gliedern diesen Artikel in fortlaufende Abschnitte und Querverweise im Inhaltsverzeichnis."));

    return { el, win, list, subHeading };
  },
  build(S, line, ctx) {
    const j = ctx.lineIdx - ctx.section.from;
    const sub = j > 0 && kRand(ctx.songId, "wksub", ctx.lineIdx) < 0.38;
    const chapter = sub ? `${Math.max(1, j)}.1` : `${j + 1}`;
    return kLineBase(S, line, ctx, "wiki-item", {
      px: 18,
      minPx: 14,
      availPx: sub ? 275 : 295,
      wt: 500,
      family: '"KV Outfit", sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      chrome: {
        pre: (box) => {
          box.style.setProperty("--wk-pad", sub ? `${Math.round(20 * K_HIRES)}px` : `${Math.round(6 * K_HIRES * 10) / 10}px`);
          S.el("span", "kv-k-wk-num", box, chapter);
        },
      },
    });
  },
  syncWindow(secFrame, activeL, nodes, lines) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
    if (secFrame.subHeading && lines[activeL]) {
      secFrame.subHeading.textContent = String(lines[activeL].text || "Überblick").slice(0, 42);
    }
  },
};

/* ========================================================================
   5) YOUTUBE PAGE (video title: 16px, badge: 11px -> chapter lyrics: 19px)
   ======================================================================== */
const youtube = {
  mode: "window",
  maxPast: 5,
  xBias: 0,
  buildWindow(S) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-youtube", el);

    const head = S.el("div", "kv-k-yt-player", win);
    const scr = S.el("div", "kv-k-yt-scr", head);
    scr.append(kSvg(S.doc, "M8 5v14l11-7z", 26, "#ffffff"));
    const bar = S.el("div", "kv-k-yt-bar", scr);
    const fill = S.el("i", "kv-k-t", bar);
    fill.style.width = "42%";

    const info = S.el("div", "kv-k-t", head);
    S.el("div", "kv-k-yt-headtitle", info, S.song?.title || "Official Music Video");
    const sub = S.el("div", "kv-k-yt-sub", info);
    S.el("span", "kv-k-yt-red", sub, "LIVE KAPITEL");
    S.el("span", "kv-k-t", sub, `${S.song?.artist || "Channel"} · 4K 60fps`);

    const list = S.el("div", "kv-k-yt-feed", win);
    return { el, win, list, fill };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "youtube-item", {
      px: 22,
      minPx: 15.5,
      availPx: 575,
      wt: 600,
      family: '"KV Outfit", sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      chrome: {
        pre: (box) => S.el("span", "kv-k-yt-ts", box, ctx.timecode),
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
    if (secFrame.fill) {
      const span = Math.max(1, secFrame.sec.to - secFrame.sec.from);
      const pct = Math.min(100, Math.max(12, Math.round(((activeL - secFrame.sec.from + 1) / (span + 1)) * 100)));
      secFrame.fill.style.width = `${pct}%`;
    }
  },
};

/* ========================================================================
   6) TERMINAL WINDOW (bar: 11px, prompt: 15px -> command lyrics: 18px)
   ======================================================================== */
const terminal = {
  mode: "window",
  maxPast: 6,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    kApplyPalette(el, sec.palette);
    const win = S.el("div", "kv-k-win-terminal", el);
    const bar = S.el("div", "kv-k-tm-bar", win);
    const dots = S.el("span", "kv-k-tm-dots", bar);
    for (let i = 0; i < 3; i++) S.el("i", "kv-k-t", dots);
    S.el("span", "kv-k-t", bar, `fish — ~/lyrics/sec-${String(sec.index + 1).padStart(2, "0")}`);
    const list = S.el("div", "kv-k-tm-list", win);
    return { el, win, list };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "terminal-item", {
      px: 21,
      minPx: 15,
      availPx: 600,
      wt: 500,
      family: 'Consolas, ui-monospace, monospace',
      forceFont: true,
      inWindow: true,
      isMono: true,
      chrome: {
        pre: (box) => S.el("span", "kv-k-tm-ps", box, "❯"),
        segEnd: (segEl) => S.el("span", "kv-k-tm-cur", segEl),
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   7) RECEIPT (title: 15px, qty: 11px -> item lyrics: 16.5px)
   ======================================================================== */
const receipt = {
  mode: "window",
  maxPast: 6,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-receipt", el);
    const head = S.el("div", "kv-k-rc-head", win);
    S.el("b", "kv-k-t", head, (S.song?.title || "TRACK RECEIPT").toUpperCase().slice(0, 26));
    S.el("span", "kv-k-t", head, `BON #${String(sec.index + 1).padStart(3, "0")} · ${(S.song?.artist || "AUDIO").toUpperCase().slice(0, 18)}`);
    const list = S.el("div", "kv-k-rc-list", win);
    const foot = S.el("div", "kv-k-rc-foot", win);
    S.el("span", "kv-k-t", foot, "DANKE FÜRS ZUHÖREN");
    foot.append(kBarcodeSvg(S.doc, 68, 16));
    return { el, win, list };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "receipt-item", {
      px: 19,
      minPx: 14.5,
      availPx: 425,
      wt: 500,
      family: 'Consolas, ui-monospace, monospace',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      isMono: true,
      chrome: {
        pre: (box) => S.el("span", "kv-k-rc-qty", box, `${String(ctx.lineIdx + 1).padStart(2, "0")}×`),
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   8) EMAIL INBOX WINDOW (top: 12px, sender: 11px -> subject lyrics: 18px)
   ======================================================================== */
const mail = {
  mode: "window",
  maxPast: 6,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    kApplyPalette(el, sec.palette);
    const win = S.el("div", "kv-k-win-mail", el);
    const top = S.el("div", "kv-k-ml-top", win);
    S.el("span", "kv-k-t", top, `POSTEINGANG // ${(S.song?.title || "LYRICS").slice(0, 20)}`);
    S.el("span", "kv-k-ml-cnt", top, `${sec.to - sec.from + 1} NEU`);
    const list = S.el("div", "kv-k-ml-list", win);
    return { el, win, list };
  },
  build(S, line, ctx) {
    const sender = (S.song?.artist || "track").toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 10) || "mail";
    return kLineBase(S, line, ctx, "mail-item", {
      px: 21,
      minPx: 15.5,
      availPx: 575,
      wt: 600,
      family: '"KV Outfit", sans-serif',
      forceFont: true,
      inWindow: true,
      chrome: {
        pre: (box) => {
          S.el("i", "kv-k-ml-dot", box);
          S.el("span", "kv-k-ml-from", box, `${sender}#${ctx.lineIdx + 1}`);
        },
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   9) EDITORIAL BLOG ARTICLE (title: 21px -> paragraph lyrics: 20px)
   ======================================================================== */
const blog = {
  mode: "window",
  maxPast: 5,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    kApplyPalette(el, sec.palette);
    const win = S.el("div", "kv-k-win-blog", el);
    const meta = S.el("div", "kv-k-bg-meta", win);
    const tag = K_BLOG_TAGS[Math.floor(kRand(String(S.song?.id || "x"), "btag", sec.index) * K_BLOG_TAGS.length)];
    S.el("span", "kv-k-bg-tag", meta, tag);
    S.el("span", "kv-k-t", meta, `AUSGABE ${String(sec.index + 1).padStart(2, "0")} · ${S.song?.artist || "REDAKTION"}`);
    S.el("div", "kv-k-bg-title", win, S.song?.title || "Eintrag");
    const list = S.el("div", "kv-k-bg-list", win);
    return { el, win, list };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "blog-item", {
      px: 23,
      minPx: 16.5,
      availPx: 605,
      wt: 600,
      family: '"KV Outfit", sans-serif',
      inWindow: true,
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   10) SWISS POSTER SHEET (numbers: 18px -> poster rows: 23px)
   ======================================================================== */
const sheet = {
  mode: "window",
  maxPast: 5,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    kApplyPalette(el, sec.palette);
    const win = S.el("div", "kv-k-win-sheet", el);
    const top = S.el("div", "kv-k-sh-top", win);
    S.el("span", "kv-k-t", top, (S.song?.title || "INDEX").slice(0, 26));
    S.el("span", "kv-k-t", top, `SEC.${String(sec.index + 1).padStart(2, "0")}`);
    const list = S.el("div", "kv-k-sh-list", win);
    return { el, win, list };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "sheet-item", {
      px: 26,
      minPx: 18,
      availPx: 610,
      wt: 600,
      family: '"KV Outfit", sans-serif',
      inWindow: true,
      chrome: {
        pre: (box) => S.el("span", "kv-k-sh-num", box, String(ctx.lineIdx + 1).padStart(2, "0")),
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   SPATIAL 3D ARCHETYPES (separate physical 3D cards, container-matched px)
   ======================================================================== */
const ticket = {
  mode: "spatial",
  build(S, line, ctx) {
    const route = K_ROUTES[Math.floor(kRand(ctx.songId, "rt", ctx.section.index) * K_ROUTES.length)];
    const gate = `${String.fromCharCode(65 + (ctx.lineIdx % 6))}${10 + (ctx.lineIdx % 19)}`;
    const seat = `${1 + (ctx.lineIdx % 28)}${String.fromCharCode(65 + (ctx.lineIdx % 6))}`;
    return kLineBase(S, line, ctx, "ticket", {
      px: 25,
      minPx: 17,
      availPx: 410,
      wt: 700,
      family: '"KV Archivo", sans-serif',
      chrome: {
        wrapRow: (box) => {
          const main = S.el("div", "kv-k-ticket-main", box);
          const head = S.el("div", "kv-k-ticket-head", main);
          S.el("span", "kv-k-t", head, `BOARDING PASS · ${route[0]} → ${route[1]}`);
          S.el("span", "kv-k-t", head, ctx.repeatCount > 1 ? `FLT \u00d7${ctx.repeatCount}` : `KV-${100 + ctx.lineIdx}`);
          return main;
        },
        post: (box) => {
          const stub = S.el("div", "kv-k-ticket-stub", box);
          const g = S.el("div", "kv-k-t", stub);
          S.el("small", "kv-k-t", g, "GATE / SEAT");
          S.el("b", "kv-k-t", g, `${gate} · ${seat}`);
          const t = S.el("div", "kv-k-t", stub);
          S.el("small", "kv-k-t", t, "BOARDING");
          S.el("span", "kv-k-t", t, ctx.timecode);
          stub.append(kBarcodeSvg(S.doc, 68, 16));
        },
      },
    });
  },
  local(j, ctx) {
    const dir = j % 2 === 0 ? -1 : 1;
    const secLen = Math.max(1, ctx.section.to - ctx.section.from + 1);
    const mid = (secLen - 1) * 0.5;
    return {
      x: (j - mid) * 0.45 + dir * 0.55,
      y: (j - mid) * 2.35,
      z: j * 0.35,
      rx: (kRand(ctx.songId, "tkrx", ctx.lineIdx) - 0.5) * 7,
      ry: dir * (3 + kRand(ctx.songId, "tkry", ctx.lineIdx) * 5),
      rz: (kRand(ctx.songId, "tkrz", ctx.lineIdx) - 0.5) * 6,
    };
  },
};

const popups = {
  mode: "spatial",
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "popups", {
      px: 25,
      minPx: 17,
      availPx: 495,
      wt: 700,
      family: '"KV Outfit", sans-serif',
      chrome: {
        pre: (box) => {
          const bar = S.el("div", "kv-k-bar", box);
          for (let i = 0; i < 3; i++) S.el("i", "kv-k-dot", bar);
          S.el("span", "kv-k-title", bar, S.song?.title || "Lyrics");
          if (ctx.repeatCount > 1) S.el("b", "kv-k-badge", bar, `\u00d7${ctx.repeatCount}`);
        },
        post: (box) => {
          const foot = S.el("div", "kv-k-pop-foot", box);
          S.el("span", "kv-k-pop-btn", foot, "Abbrechen");
          S.el("span", "kv-k-pop-btn kv-k-pop-ok", foot, "OK");
        },
      },
    });
  },
  local(j, ctx) {
    const secLen = Math.max(1, ctx.section.to - ctx.section.from + 1);
    const mid = (secLen - 1) * 0.5;
    return {
      x: (j - mid) * 1.05,
      y: (j - mid) * 2.2,
      z: j * 0.45,
      rx: (kRand(ctx.songId, "prx", ctx.lineIdx) - 0.5) * 6,
      ry: (kRand(ctx.songId, "pry", ctx.lineIdx) - 0.5) * 10,
      rz: (kRand(ctx.songId, "rz", ctx.lineIdx) - 0.5) * 5,
    };
  },
};

const stamp = {
  mode: "spatial",
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "stamp", {
      px: 26,
      minPx: 17.5,
      availPx: 495,
      wt: 700,
      family: '"KV Archivo", sans-serif',
      chrome: {
        pre: (box) => {
          const bar = S.el("div", "kv-k-stamp-bar", box);
          S.el("span", "kv-k-t", bar, ctx.repeatCount > 1 ? `HOOK \u00d7${ctx.repeatCount}` : `UNIT-${String(ctx.lineIdx + 1).padStart(2, "0")}`);
          bar.append(kBarcodeSvg(S.doc));
        },
      },
    });
  },
  local(j, ctx) {
    const dir = j % 2 === 0 ? 1 : -1;
    const secLen = Math.max(1, ctx.section.to - ctx.section.from + 1);
    const mid = (secLen - 1) * 0.5;
    return {
      x: (j - mid) * 0.5 + dir * 0.6,
      y: (j - mid) * 2.35,
      z: j * 0.4,
      rx: (kRand(ctx.songId, "strx", ctx.lineIdx) - 0.5) * 8,
      ry: (kRand(ctx.songId, "stry", ctx.lineIdx) - 0.5) * 11,
      rz: (kRand(ctx.songId, "strz", ctx.lineIdx) - 0.5) * 7,
    };
  },
};

const K_ARCHETYPES = {
  gutefrage,
  dm,
  google,
  vscode,
  chatgpt,
  wiki,
  youtube,
  terminal,
  receipt,
  mail,
  blog,
  sheet,
  ticket,
  popups,
  stamp,
  // Legacy aliases
  cards: blog,
  chat: chatgpt,
  prompt: chatgpt,
  search: google,
  list: vscode,
  toast: mail,
  browser: wiki,
  note: blog,
  ticker: youtube,
  slate: sheet,
  cassette: stamp,
  player: youtube,
};

return { kEnsureStyles, kApplyPalette, K_ARCHETYPES };
})();
/* styles-kinetic.js */
const $styles_kinetic = (() => {
const { kRand, K_UNIT, kBuildSections, kRotate3, kPoseTransform, K_CAM_DUR, K_CAM_TRANSITIONS, KCamera, kMergeContinuationLines, kCharSchedule, kIsEmphasis } = $kinetic_core;
const { kEnsureStyles, K_ARCHETYPES } = $kinetic_archetypes;
// Kinetic UI – Shared-window GUI archetypes + spatial 3D print cards, filmed by a spring 2.5D camera.
// Style registry entry: kinetic-ui.

const K_BOX_POP = "cubic-bezier(0.22, 1, 0.36, 1)";

const K_BOX_ENTER_KF = [
  { transform: "translate3d(0, 14px, 0) scale(.965)" },
  { transform: "translate3d(0, 0, 0) scale(1)" },
];

const K_ROW_ENTER_KF = [
  { transform: "translate3d(0, 16px, 0) scale(.98)", opacity: 0 },
  { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
];

const K_CHAR_ANIMS = {
  drop: {
    kf: [
      { opacity: 0, transform: "translate3d(0, -1.25em, 0) scale(.78, 1.38)" },
      { opacity: 1, transform: "translate3d(0, 0.08em, 0) scale(1.08, .92)", offset: 0.64 },
      { opacity: 1, transform: "translate3d(0, 0, 0) scale(1, 1)" },
    ],
    dur: 300,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  zoomIn: {
    kf: [
      { opacity: 0, transform: "translate3d(0, 0, 0) rotate(-4deg) scale(1.42)" },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotate(1deg) scale(.96)", offset: 0.68 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)" },
    ],
    dur: 290,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  rise: {
    kf: [
      { opacity: 0, transform: "translate3d(0, 1.15em, 0) scale(.84, 1.28)" },
      { opacity: 1, transform: "translate3d(0, -0.06em, 0) scale(1.05, .95)", offset: 0.66 },
      { opacity: 1, transform: "translate3d(0, 0, 0) scale(1, 1)" },
    ],
    dur: 290,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  flip: {
    kf: [
      { opacity: 0, transform: "translate3d(0, 0.42em, 0) scale(.9, .22) skewX(11deg)" },
      { opacity: 1, transform: "translate3d(0, -0.04em, 0) scale(1.03, 1.04) skewX(-2deg)", offset: 0.7 },
      { opacity: 1, transform: "translate3d(0, 0, 0) scale(1, 1) skewX(0deg)" },
    ],
    dur: 300,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  swing: {
    kf: [
      { opacity: 0, transform: "translate3d(0.62em, 0, 0) scale(.32, .92) skewY(-8deg)" },
      { opacity: 1, transform: "translate3d(-0.04em, 0, 0) scale(1.05, 1.01) skewY(1.5deg)", offset: 0.7 },
      { opacity: 1, transform: "translate3d(0, 0, 0) scale(1, 1) skewY(0deg)" },
    ],
    dur: 300,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  skewSlide: {
    kf: [
      { opacity: 0, transform: "translate3d(1.15em, 0, 0) skewX(-22deg) scale(1.18, .86)" },
      { opacity: 1, transform: "translate3d(-0.05em, 0, 0) skewX(7deg) scale(.97, 1.03)", offset: 0.68 },
      { opacity: 1, transform: "translate3d(0, 0, 0) skewX(0deg) scale(1, 1)" },
    ],
    dur: 290,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  spiral: {
    kf: [
      { opacity: 0, transform: "translate3d(-0.42em, -0.78em, 0) rotateZ(-42deg) scale(1.38)" },
      { opacity: 1, transform: "translate3d(0.03em, 0.04em, 0) rotateZ(5deg) scale(.96)", offset: 0.72 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateZ(0deg) scale(1)" },
    ],
    dur: 330,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  pop: {
    kf: [
      { opacity: 0, transform: "translate3d(0, 0.18em, 0) scale(.45, .45)" },
      { opacity: 1, transform: "translate3d(0, -0.04em, 0) scale(1.14, .92)", offset: 0.6 },
      { opacity: 1, transform: "translate3d(0, 0, 0) scale(1, 1)" },
    ],
    dur: 280,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  glide: {
    kf: [
      { opacity: 0, transform: "translate3d(-1.05em, -0.48em, 0) rotateZ(12deg) scale(1.28, .84)" },
      { opacity: 1, transform: "translate3d(0.04em, 0.03em, 0) rotateZ(-2.5deg) scale(.97, 1.03)", offset: 0.7 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateZ(0deg) scale(1, 1)" },
    ],
    dur: 300,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  curtain: {
    kf: [
      { opacity: 0, transform: "translate3d(0, 0.42em, 0) scale(1, .22)" },
      { opacity: 1, transform: "translate3d(0, -0.03em, 0) scale(1, 1.03)", offset: 0.72 },
      { opacity: 1, transform: "translate3d(0, 0, 0) scale(1, 1)" },
    ],
    dur: 280,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  slit: {
    kf: [
      { opacity: 0, transform: "scale(.22, .92)" },
      { opacity: 1, transform: "scale(1.04, .98)", offset: 0.72 },
      { opacity: 1, transform: "scale(1, 1)" },
    ],
    dur: 270,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  anvil: {
    kf: [
      { opacity: 0, transform: "translate3d(0, -0.72em, 0) scale(1.36, .55)" },
      { opacity: 1, transform: "translate3d(0, 0.04em, 0) scale(.94, 1.09)", offset: 0.64 },
      { opacity: 1, transform: "translate3d(0, 0, 0) scale(1, 1)" },
    ],
    dur: 300,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  whipLeft: {
    kf: [
      { opacity: 0, transform: "translate3d(-1.2em, 0, 0) skewX(22deg) scale(1.18, .86)" },
      { opacity: 1, transform: "translate3d(0.05em, 0, 0) skewX(-7deg) scale(.97, 1.03)", offset: 0.68 },
      { opacity: 1, transform: "translate3d(0, 0, 0) skewX(0deg) scale(1, 1)" },
    ],
    dur: 290,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  hinge: {
    kf: [
      { opacity: 0, transform: "translate3d(0, -0.5em, 0) rotate(12deg) scale(.88, .35)" },
      { opacity: 1, transform: "translate3d(0, 0.03em, 0) rotate(-2deg) scale(1.03, 1.03)", offset: 0.68 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotate(0deg) scale(1, 1)" },
    ],
    dur: 300,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  frontalSlam: {
    kf: [
      { opacity: 0, transform: "translate3d(0, 0, 210px) scale(1.65)" },
      { opacity: 1, transform: "translate3d(0, 0, -14px) scale(.94)", offset: 0.66 },
      { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
    ],
    dur: 370,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  frontalSpin: {
    kf: [
      { opacity: 0, transform: "translate3d(0, -0.35em, 190px) rotateZ(-28deg) rotateX(-24deg) scale(1.55)" },
      { opacity: 1, transform: "translate3d(0, 0.03em, -12px) rotateZ(4deg) rotateX(4deg) scale(.95)", offset: 0.68 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateZ(0deg) rotateX(0deg) scale(1)" },
    ],
    dur: 390,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  fromLeft3d: {
    kf: [
      { opacity: 0, transform: "translate3d(-2.2em, 0, 75px) rotateY(-62deg) scale(1.12)" },
      { opacity: 1, transform: "translate3d(0.06em, 0, -8px) rotateY(8deg) scale(.98)", offset: 0.68 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateY(0deg) scale(1)" },
    ],
    dur: 370,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  fromRight3d: {
    kf: [
      { opacity: 0, transform: "translate3d(2.2em, 0, 75px) rotateY(62deg) scale(1.12)" },
      { opacity: 1, transform: "translate3d(-0.06em, 0, -8px) rotateY(-8deg) scale(.98)", offset: 0.68 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateY(0deg) scale(1)" },
    ],
    dur: 370,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  fromTopFront: {
    kf: [
      { opacity: 0, transform: "translate3d(0, -1.9em, 120px) rotateX(-55deg) scale(1.22)" },
      { opacity: 1, transform: "translate3d(0, 0.05em, -10px) rotateX(8deg) scale(.97)", offset: 0.68 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateX(0deg) scale(1)" },
    ],
    dur: 370,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  fromBottomFront: {
    kf: [
      { opacity: 0, transform: "translate3d(0, 1.9em, 110px) rotateX(55deg) scale(1.2)" },
      { opacity: 1, transform: "translate3d(0, -0.05em, -10px) rotateX(-8deg) scale(.97)", offset: 0.68 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateX(0deg) scale(1)" },
    ],
    dur: 370,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  depthPop: {
    kf: [
      { opacity: 0, transform: "translate3d(0, 0.2em, -130px) rotateX(28deg) scale(.52)" },
      { opacity: 1, transform: "translate3d(0, -0.03em, 28px) rotateX(-6deg) scale(1.08)", offset: 0.66 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateX(0deg) scale(1)" },
    ],
    dur: 370,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  flipX3d: {
    origin: "50% 0%",
    kf: [
      { opacity: 0, transform: "translate3d(0, -0.3em, -55px) rotateX(-88deg) scale(.88)" },
      { opacity: 1, transform: "translate3d(0, 0.04em, 14px) rotateX(15deg) scale(1.03)", offset: 0.68 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateX(0deg) scale(1)" },
    ],
    dur: 380,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  turnY3d: {
    origin: "0% 50%",
    kf: [
      { opacity: 0, transform: "translate3d(-0.45em, 0, -70px) rotateY(-86deg) scale(.85)" },
      { opacity: 1, transform: "translate3d(0.04em, 0, 16px) rotateY(14deg) scale(1.04)", offset: 0.7 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateY(0deg) scale(1)" },
    ],
    dur: 380,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  diveZ: {
    kf: [
      { opacity: 0, transform: "translate3d(0, -0.16em, 95px) rotateX(-16deg) rotateZ(-4deg) scale(1.26)" },
      { opacity: 1, transform: "translate3d(0, 0.03em, -10px) rotateX(5deg) rotateZ(1deg) scale(.96)", offset: 0.66 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateX(0deg) rotateZ(0deg) scale(1)" },
    ],
    dur: 320,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  helix3d: {
    kf: [
      { opacity: 0, transform: "translate3d(1.1em, -1.1em, 135px) rotateY(76deg) rotateX(-44deg) rotateZ(-22deg) scale(1.28)" },
      { opacity: 1, transform: "translate3d(-0.04em, 0.03em, -10px) rotateY(-8deg) rotateX(6deg) rotateZ(3deg) scale(.97)", offset: 0.7 },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg) rotateZ(0deg) scale(1)" },
    ],
    dur: 400,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
};

const K_UI_TRANSITION_ANIMS = {
  portalFlip: {
    out: [
      { opacity: 1, transform: "rotateY(0deg) translate3d(0, 0, 0) scale(1)" },
      { opacity: 0, transform: "rotateY(92deg) translate3d(0, 0, -40px) scale(.9)" },
    ],
    in: [
      { opacity: 0, transform: "rotateY(-92deg) translate3d(0, 0, -40px) scale(.9)" },
      { opacity: 1, transform: "rotateY(0deg) translate3d(0, 0, 0) scale(1)" },
    ],
    dur: 560,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  stackDrop: {
    out: [
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateX(0deg) scale(1)" },
      { opacity: 0, transform: "translate3d(0, 26px, -210px) rotateX(12deg) scale(.84)" },
    ],
    in: [
      { opacity: 0, transform: "translate3d(0, -48px, 140px) rotateX(-10deg) scale(1.08)" },
      { opacity: 1, transform: "translate3d(0, 0, 0) rotateX(0deg) scale(1)" },
    ],
    dur: 540,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
  irisWipe: {
    out: [
      { opacity: 1, clipPath: "inset(0 0 0 0)", transform: "translate3d(0, 0, 0)" },
      { opacity: 0, clipPath: "inset(0 0 0 100%)", transform: "translate3d(-32px, 0, 0)" },
    ],
    in: [
      { opacity: 0, clipPath: "inset(0 100% 0 0)", transform: "translate3d(32px, 0, 0)" },
      { opacity: 1, clipPath: "inset(0 0 0 0)", transform: "translate3d(0, 0, 0)" },
    ],
    dur: 520,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  origamiFold: {
    out: [
      { opacity: 1, transform: "rotateX(0deg) translate3d(0, 0, 0) scale(1)" },
      { opacity: 0, transform: "rotateX(72deg) translate3d(0, -38px, -90px) scale(.92)" },
    ],
    in: [
      { opacity: 0, transform: "rotateX(-72deg) translate3d(0, 48px, -70px) scale(.92)" },
      { opacity: 1, transform: "rotateX(0deg) translate3d(0, 0, 0) scale(1)" },
    ],
    dur: 560,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  glitchSlice: {
    out: [
      { opacity: 1, transform: "translate3d(0, 0, 0) skewX(0deg) scale(1, 1)" },
      { opacity: 0, transform: "translate3d(46px, -8px, -40px) skewX(-14deg) scale(1.04, .92)" },
    ],
    in: [
      { opacity: 0, transform: "translate3d(-52px, 6px, 45px) skewX(14deg) scale(.94, 1.06)" },
      { opacity: 1, transform: "translate3d(0, 0, 0) skewX(0deg) scale(1, 1)" },
    ],
    dur: 420,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)",
  },
};

function kClamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function calcCamProfilePose(sec, lineInSec, secLen) {
  const prog = secLen > 1 ? kClamp(lineInSec / (secLen - 1), 0, 1) : 1;
  const side = sec.camSide || 1;
  const profile = sec.camProfile || "establishingPush";
  let rxOff = 0;
  let ryOff = 0;
  let rzOff = 0;
  let scaleMul = 1;
  let xShift = 0;
  let yShift = 0;
  let trackBoost = 1;

  if (profile === "sideDepthClose") {
    const e = prog * prog;
    ryOff = side * (6 + e * 30);
    rxOff = 2 + e * 6.5;
    rzOff = -side * (e * 3.5);
    scaleMul = 0.98 + e * 0.3;
    xShift = side * (e * 38);
    trackBoost = 1.15;
  } else if (profile === "lowHero") {
    rxOff = -14 - prog * 4;
    ryOff = side * (8 + prog * 10);
    rzOff = -side * 3.5;
    scaleMul = 1.03 + prog * 0.12;
    yShift = 18;
    trackBoost = 1;
  } else if (profile === "highOverlook") {
    rxOff = 17 + prog * 4;
    ryOff = side * (16 - prog * 6);
    rzOff = side * 2;
    scaleMul = 0.94 + prog * 0.15;
    yShift = -14;
    trackBoost = 1;
  } else if (profile === "macroTrack") {
    rxOff = 4;
    ryOff = side * 12;
    rzOff = 0;
    scaleMul = 1.18 + prog * 0.08;
    trackBoost = 1.55;
  } else if (profile === "orbitSweep") {
    ryOff = side * (-24 + prog * 48);
    rxOff = 4 + Math.sin(prog * Math.PI) * 6;
    rzOff = side * (prog - 0.5) * 6;
    scaleMul = 1.02 + Math.sin(prog * Math.PI) * 0.1;
    trackBoost = 1.1;
  } else {
    // "establishingPush"
    scaleMul = 0.86 + prog * 0.34;
    ryOff = side * (4 + prog * 20);
    rxOff = 2 + prog * 4;
    rzOff = -side * prog * 2.5;
    trackBoost = 1.05;
  }

  return { rxOff, ryOff, rzOff, scaleMul, xShift, yShift, trackBoost, prog };
}

function kFmtTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

/** Walks offsetParent to get exact local coordinates inside a shared section window (zero getBoundingClientRect). */
function kOffsetIn(el, root) {
  let x = 0;
  let y = 0;
  let cur = el;
  let guard = 0;
  while (cur && cur !== root && guard++ < 16) {
    x += cur.offsetLeft || 0;
    y += cur.offsetTop || 0;
    cur = cur.offsetParent;
  }
  return { x, y };
}

const kineticUi = (S) => {
  kEnsureStyles(S.doc || document);
  S.app.host?.classList.add("kv-k-host");
  S.root.classList.add("kv-k-root");

  const songId = String(S.song?.id || S.song?.uri || S.song?.title || "x");
  const { lines, wordMap } = kMergeContinuationLines(S.lines);
  const { sections, lineSection, repeatCount } = kBuildSections(lines, songId);
  const u = K_UNIT;
  const K_WIN_ANCHOR_Y = 220;

  const vp = S.el("div", "kv-k-vp", S.root);
  const world = S.el("div", "kv-k-world", vp);
  world.style.transformOrigin = "0 0";
  world.style.transformStyle = "preserve-3d";
  world.style.transition = "none";
  const stride = S.app.companion && !S.style?.dual ? 2 : 1;

  /** @type {Map<number, any>} */
  const nodes = new Map();
  /** @type {Map<number, any>} */
  const secFrames = new Map();
  /** @type {number[]} */
  let buildQueue = [];
  let buildCooldown = 0;
  let curLine = -1;
  let curSec = -1;
  let basePose = null;
  let lastSongT = -1;
  let lastPanX = 0;
  let lastFocusX = 0;
  let lastFocusY = 0;
  let lastPushZoomRate = 0;
  let secMoveUntil = 0;
  let flowPhase = 0;
  let curEnergy = 0.35;
  const cam = new KCamera();
  let worldAnim = null;
  let animStartMs = 0;
  let animMaxSec = 0;
  let lastW = S.W;
  let lastH = S.H;
  let dead = false;

  const calcLineEnergy = (L) => {
    const ln = lines[L];
    if (!ln) return 0.35;
    const wc = Math.max(1, ln.words?.length || 1);
    const dur = Math.max(0.45, (ln.end || ln.t + 1.8) - ln.t);
    const wps = wc / dur;
    const countScore = Math.min(1, Math.max(0, (wc - 3) / 9));
    const paceScore = Math.min(1, Math.max(0, (wps - 1.8) / 3.6));
    let e = countScore * 0.45 + paceScore * 0.55 + (repeatCount[L] > 1 ? 0.16 : 0);
    const nextLn = lines[L + 1];
    if (nextLn && lineSection[L + 1] === lineSection[L]) {
      const nwc = Math.max(1, nextLn.words?.length || 1);
      const ndur = Math.max(0.45, (nextLn.end || nextLn.t + 1.8) - nextLn.t);
      const nextPace = Math.min(1, Math.max(0, nwc / ndur - 1.8) / 3.6);
      e = e * 0.8 + nextPace * 0.2;
    }
    return Math.min(1, Math.max(0.12, e));
  };

  const getArch = (sec) => K_ARCHETYPES[sec.archetype] || K_ARCHETYPES.google;
  const getCamKey = (sec, hard, secChanged) => {
    if (!secChanged) return "line";
    if (sec.isUiTransition) return "uiSwap";
    const tr = sec.transition || "glide";
    if (hard && tr === "snapCut") return "punch";
    return K_CAM_TRANSITIONS[tr] ? tr : "glide";
  };

  const ensureSectionFrame = (sIdx) => {
    if (secFrames.has(sIdx)) return secFrames.get(sIdx);
    const sec = sections[sIdx];
    const arch = getArch(sec);
    if (arch.mode !== "window") return null;

    const frame = arch.buildWindow(S, sec, lines);
    frame.sec = sec;
    frame.arch = arch;
    frame.entered = false;
    frame.fadingOut = false;
    frame.win.style.position = "relative";
    if (frame.list) frame.list.style.position = "relative";
    if (sIdx !== curSec && curSec >= 0) {
      frame.el.classList.add("kv-k-sec-wait");
    }
    frame.P = {
      x: Math.round(sec.origin.x * u),
      y: Math.round(sec.origin.y * u),
      z: Math.round(sec.origin.z * u),
    };
    frame.rot = {
      rx: sec.rot.rx,
      ry: sec.rot.ry,
      rz: sec.rot.rz,
    };
    frame.el.style.transform = `translate3d(${frame.P.x}px,${frame.P.y}px,${frame.P.z}px) rotateY(${frame.rot.ry}deg) rotateX(${frame.rot.rx}deg) rotateZ(${frame.rot.rz}deg) translate(-50%, -${K_WIN_ANCHOR_Y}px)`;
    world.append(frame.el);
    secFrames.set(sIdx, frame);
    return frame;
  };

  /** Single batched DOM read per visible line; cached so reveal() never triggers reflows. */
  const measure = (rec) => {
    const elW = rec.el.offsetWidth || rec.box.offsetWidth || 1;
    const elH = rec.el.offsetHeight || rec.box.offsetHeight || 1;
    const boxW = rec.box.offsetWidth || elW;
    const boxH = rec.box.offsetHeight || elH;
    const boxPos = kOffsetIn(rec.box, rec.el);
    const boxLeft = boxPos.x;
    const boxTop = boxPos.y;
    const rowW = rec.textRow.offsetWidth || 1;
    const rowH = rec.textRow.offsetHeight || 1;
    const scrollW = rec.textRow.scrollWidth || 0;
    const scrollH = rec.textRow.scrollHeight || 0;
    const padX = rec.px * 0.14;
    const padY = rec.px * 0.08;
    const visualLines = [];
    const wordRects = rec.words.map((wEl, k) => {
      if (wEl) wEl.classList.remove("kv-k-end-hl");
      if (!wEl || wEl.slap) return { selTf: "", normX: 0, relX: 0, relY: 0 };
      const pos = kOffsetIn(wEl, rec.textRow);
      const wl = pos.x;
      const wt = pos.y;
      const ww = wEl.offsetWidth;
      const wh = wEl.offsetHeight;
      if (!wEl.paren && ww > 0 && wh > 0) {
        const cy = wt + wh * 0.5;
        const prevLine = visualLines[visualLines.length - 1];
        if (prevLine && Math.abs(cy - prevLine.cy) <= Math.max(8, wh * 0.55)) {
          prevLine.words.push({ k, wl, wt, ww, wh });
          prevLine.cy = (prevLine.cy * (prevLine.words.length - 1) + cy) / prevLine.words.length;
        } else {
          visualLines.push({ cy, words: [{ k, wl, wt, ww, wh }] });
        }
      }
      const x = Math.max(0, wl - padX);
      const y = Math.max(0, wt - padY);
      const w = Math.max(2, ww + padX * 2);
      const h = Math.max(2, wh + padY * 2);
      return {
        selTf: `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${(w / 100).toFixed(4)},${(h / 100).toFixed(4)})`,
        normX: (wl + ww * 0.5) / rowW - 0.5,
        relX: wl + ww * 0.5 - rowW * 0.5,
        relY: wt + wh * 0.5 - rowH * 0.5,
      };
    });
    if (visualLines.length > 1) {
      const lastLine = visualLines[visualLines.length - 1].words;
      if (lastLine.length === 2 || lastLine.length === 3) {
        const wA = lastLine[lastLine.length - 2];
        const wB = lastLine[lastLine.length - 1];
        rec.words[wA.k]?.classList.add("kv-k-end-hl");
        rec.words[wB.k]?.classList.add("kv-k-end-hl");
        const minX = Math.max(0, Math.min(wA.wl, wB.wl) - padX);
        const minY = Math.max(0, Math.min(wA.wt, wB.wt) - padY);
        const maxX = Math.max(wA.wl + wA.ww, wB.wl + wB.ww) + padX;
        const maxY = Math.max(wA.wt + wA.wh, wB.wt + wB.wh) + padY;
        const sw = Math.max(2, maxX - minX);
        const sh = Math.max(2, maxY - minY);
        wordRects[wB.k].selTf = `translate3d(${minX.toFixed(1)}px,${minY.toFixed(1)}px,0) scale(${(sw / 100).toFixed(4)},${(sh / 100).toFixed(4)})`;
      }
    }
    rec.metrics = {
      elW,
      elH,
      boxW,
      boxH,
      boxLeft,
      boxTop,
      rowW,
      rowH,
      scrollW,
      scrollH,
      wordRects,
      W: S.W,
      H: S.H,
    };
  };

  const placeSpatial = (rec, L) => {
    const sec = sections[lineSection[L]];
    const j = L - sec.from;
    const arch = getArch(sec);
    const ctx = rec.ctx;
    const loc = { ...arch.local(j, ctx) };

    const prevRec = L > sec.from ? nodes.get(L - stride) : null;
    if (prevRec && !prevRec.inWindow && prevRec.sec === sec && !prevRec.empty && !rec.empty && prevRec.metrics && rec.metrics) {
      const prevH = prevRec.metrics.boxH;
      const curH = rec.metrics.boxH;
      const minYUnits = prevRec.loc.y + ((prevH + curH) * 0.52) / u + 0.24;
      if (loc.y < minYUnits) loc.y = minYUnits;
    }

    const pl = kRotate3(
      { x: loc.x * u, y: loc.y * u, z: loc.z * u },
      sec.rot.rx,
      sec.rot.ry,
      sec.rot.rz,
    );
    rec.P = {
      x: Math.round(sec.origin.x * u + pl.x),
      y: Math.round(sec.origin.y * u + pl.y),
      z: Math.round(sec.origin.z * u + pl.z),
    };
    rec.rot = {
      rx: sec.rot.rx + (loc.rx || 0),
      ry: sec.rot.ry + (loc.ry || 0),
      rz: sec.rot.rz + (loc.rz || 0),
    };
    rec.sec = sec;
    rec.loc = loc;
    rec.el.style.transform = `translate3d(${rec.P.x}px,${rec.P.y}px,${rec.P.z}px) rotateY(${rec.rot.ry}deg) rotateX(${rec.rot.rx}deg) rotateZ(${rec.rot.rz}deg) translate(-50%,-50%)`;
  };

  const build = (L) => {
    if (nodes.has(L)) return nodes.get(L);
    const sIdx = lineSection[L];
    const sec = sections[sIdx];
    const arch = getArch(sec);
    const line = lines[L];
    const ctx = {
      songId,
      lineIdx: L,
      section: sec,
      repeatCount: repeatCount[L],
      nextText: L + 1 <= sec.to ? lines[L + 1].text : null,
      side: 0,
      timecode: kFmtTime(line.t),
    };

    const rec = arch.build(S, line, ctx);
    rec.ctx = ctx;
    rec.sec = sec;
    rec.L = L;
    rec.revealed = -1;
    rec.hot = -1;
    rec.entered = false;
    rec.px = rec.fontPx || 18;
    rec.sched = null;
    rec.metrics = null;
    rec.inWindow = arch.mode === "window";
    rec.el.classList.add("kv-k-next");
    rec.el.style.pointerEvents = "none";

    if (rec.inWindow) {
      const frame = ensureSectionFrame(sIdx);
      rec.secFrame = frame;
      frame.list.append(rec.el);
      if (rec.replyEl) frame.list.append(rec.replyEl);
      if (L > curLine && curLine >= 0 && !rec.empty && sec.archetype !== "chatgpt") {
        rec.el.style.cssText = "position:absolute;left:0;right:0;visibility:hidden;pointer-events:none;";
        measure(rec);
        rec.el.style.cssText = "display:none;visibility:hidden;opacity:0;pointer-events:none;";
      } else {
        rec.el.style.display = "none";
        rec.el.style.visibility = "hidden";
        rec.el.style.opacity = "0";
      }
    } else {
      rec.fadingOut = false;
      rec.el.classList.add("kv-k-sp-wait");
      world.append(rec.el);
      measure(rec);
      placeSpatial(rec, L);
    }

    nodes.set(L, rec);
    return rec;
  };

  const fadeOutSectionFrame = (secKey, camMs = 920, uiTransition = null) => {
    const frame = secFrames.get(secKey);
    if (!frame) return;
    if (S.jump) {
      secFrames.delete(secKey);
      for (let x = frame.sec.from; x <= frame.sec.to; x++) nodes.delete(x);
      frame.el.remove();
      return;
    }
    if (frame.fadingOut) return;
    frame.fadingOut = true;
    frame.el.classList.remove("kv-k-sec-wait");
    const uiAnim = uiTransition && K_UI_TRANSITION_ANIMS[uiTransition];
    if (uiAnim) {
      S.anim(frame.win, uiAnim.out, {
        duration: uiAnim.dur,
        easing: uiAnim.easing,
        fill: "forwards",
      });
      S.later(() => {
        if (dead || !frame.fadingOut || curSec === secKey) return;
        secFrames.delete(secKey);
        for (let x = frame.sec.from; x <= frame.sec.to; x++) nodes.delete(x);
        frame.el.remove();
      }, uiAnim.dur + 70);
      return;
    }
    const outMs = Math.min(440, Math.round(camMs * 0.48));
    frame.el.style.setProperty("--k-fade-out", `${outMs}ms`);
    frame.el.classList.add("kv-k-sec-out");
    S.later(() => {
      if (dead || !frame.fadingOut || curSec === secKey) return;
      secFrames.delete(secKey);
      for (let x = frame.sec.from; x <= frame.sec.to; x++) nodes.delete(x);
      frame.el.remove();
    }, outMs + 70);
  };

  const fadeOutSpatialNode = (x, rec, camMs = 720, uiTransition = null) => {
    if (S.jump) {
      nodes.delete(x);
      rec.el.remove();
      return;
    }
    if (rec.fadingOut) return;
    rec.fadingOut = true;
    rec.el.classList.remove("kv-k-sp-wait", "kv-k-sp-active");
    const uiAnim = uiTransition && K_UI_TRANSITION_ANIMS[uiTransition];
    if (uiAnim) {
      S.anim(rec.box, uiAnim.out, {
        duration: uiAnim.dur,
        easing: uiAnim.easing,
        fill: "forwards",
      });
      S.later(() => {
        if (dead || !rec.fadingOut || curLine === x) return;
        nodes.delete(x);
        rec.el.remove();
      }, uiAnim.dur + 70);
      return;
    }
    const outMs = Math.min(440, Math.round(camMs * 0.48));
    rec.el.style.setProperty("--k-fade-out", `${outMs}ms`);
    rec.el.classList.add("kv-k-sp-out");
    S.later(() => {
      if (dead || !rec.fadingOut || curLine === x) return;
      nodes.delete(x);
      rec.el.remove();
    }, outMs + 70);
  };

  const ensureWindow = (L, camMs = 920, uiTransition = null) => {
    const sIdx = lineSection[L];
    const sec = sections[sIdx];
    const arch = getArch(sec);
    const want = new Set();

    if (arch.mode === "window") {
      const maxPast = arch.maxPast || 6;
      const start = Math.max(sec.from, L - maxPast * stride);
      const end = Math.min(sec.to, L + 2 * stride);
      for (let x = start; x <= end; x += stride) want.add(x);
      if (!want.has(L)) want.add(L);
    } else {
      for (const d of [0, stride, 2 * stride]) {
        const x = L + d;
        if (x >= 0 && x < lines.length) want.add(x);
      }
    }
    if (sIdx + 1 < sections.length) want.add(sections[sIdx + 1].from);

    for (const [x, rec] of [...nodes]) {
      if (want.has(x)) continue;
      if (rec.inWindow) {
        if (lineSection[x] === sIdx) continue;
        if (secFrames.has(lineSection[x])) continue;
        nodes.delete(x);
        rec.el.remove();
        if (rec.replyEl) rec.replyEl.remove();
      } else {
        fadeOutSpatialNode(x, rec, camMs, uiTransition);
      }
    }

    const curFrame = secFrames.get(sIdx);
    if (curFrame) {
      curFrame.fadingOut = false;
      curFrame.el.style.setProperty("--k-fade-in", `${Math.round(camMs * 0.68)}ms`);
      curFrame.el.classList.remove("kv-k-sec-wait", "kv-k-sec-out");
    }

    for (const [secKey] of [...secFrames]) {
      if (secKey === sIdx || secKey === sIdx + 1) continue;
      fadeOutSectionFrame(secKey, camMs, uiTransition);
    }

    const ordered = [...want].sort((a, b) => a - b);
    const defer = [];
    for (const x of ordered) {
      if (nodes.has(x)) continue;
      if (x <= L) {
        const r = build(x);
        if (x < L) flush(r);
      } else {
        defer.push(x);
      }
    }

    const queued = new Set();
    buildQueue = buildQueue.filter((x) => {
      if (want.has(x) && !nodes.has(x)) {
        queued.add(x);
        return true;
      }
      return false;
    });
    for (const x of defer) {
      if (!queued.has(x)) {
        buildQueue.push(x);
        queued.add(x);
      }
    }
    buildCooldown = S.jump ? 0 : 2;
  };

  const syncCamNow = () => {
    if (worldAnim && animStartMs > 0) {
      const elapsed = Math.min(animMaxSec, (performance.now() - animStartMs) / 1000);
      cam.advance(elapsed);
      if (lastPushZoomRate > 0 && elapsed > 0) {
        const pz = lastPushZoomRate * elapsed;
        cam.sp.s.x = kClamp(cam.sp.s.x + pz, 0.35, 1.9);
        cam.sp.s.lead = kClamp(cam.sp.s.lead + pz, 0.35, 1.9);
      }
    }
  };

  const setWorldPose = (pose, mode, instant, energy = curEnergy, imp = null) => {
    if (instant) {
      if (worldAnim) {
        worldAnim.cancel();
        worldAnim = null;
      }
      animStartMs = 0;
      animMaxSec = 0;
      lastPushZoomRate = 0;
      cam.snap(pose);
      world.style.transform = kPoseTransform(S.W, S.H, cam.pose(0, 0));
      return;
    }
    syncCamNow();
    const kicksOn = S.app?.shake !== false;
    cam.setTarget(pose, mode, energy);
    if (imp && kicksOn) cam.impulse(imp);
    const isSec = mode !== "flow" && mode !== "smoothTrack";
    const pushZoomRate =
      mode === "smoothTrack"
        ? 0
        : kicksOn
          ? 0.018 + energy * 0.028
          : 0.006;
    lastPushZoomRate = pushZoomRate;
    const baked = cam.bake(S.W, S.H, {
      minSec: isSec ? 1.8 : 1.5,
      maxSec: isSec ? 2.6 : 2.2,
      fps: isSec ? 30 : 24,
      driftAmt: mode === "smoothTrack" ? 0.14 : kicksOn ? 0.45 + energy * 0.55 : 0.18,
      pushZoomRate,
    });
    const prevAnim = worldAnim;
    worldAnim = world.animate(baked.keyframes, {
      duration: baked.durationMs,
      easing: "linear",
      fill: "forwards",
    });
    if (prevAnim) prevAnim.cancel();
    animStartMs = performance.now();
    animMaxSec = baked.durationMs / 1000;
  };

  const animateChars = (wEl, animType, instant, wordDur) => {
    if (!wEl) return;
    if (wEl.slap) {
      wEl.style.visibility = "visible";
      wEl.style.opacity = "1";
      const rot = wEl.slapRot || -4;
      if (!instant && !S.jump) {
        wEl._anim = true;
        S.anim(
          wEl,
          [
            { opacity: 0, transform: `translate3d(0, -0.4em, 0) rotate(${rot * 1.45}deg) scale(1.48)` },
            { opacity: 1, transform: `translate3d(0, 0.03em, 0) rotate(${rot * 0.9}deg) scale(.97)`, offset: 0.64 },
            { opacity: 1, transform: `translate3d(0, 0, 0) rotate(${rot}deg) scale(1)` },
          ],
          { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
        );
      }
      return;
    }

    if (wEl.chars) {
      if (instant || S.jump) {
        for (let i = 0; i < wEl.chars.length; i++) {
          const ch = wEl.chars[i];
          if (wEl._anim) ch.getAnimations?.().forEach((a) => a.cancel());
          ch.style.opacity = "1";
          ch.style.transform = "";
          ch.style.transformOrigin = "50% 60%";
        }
      } else {
        const preset = K_CHAR_ANIMS[animType] || K_CHAR_ANIMS.rise;
        const n = wEl.chars.length;
        const maxSpread = wordDur ? Math.min(260, Math.max(70, wordDur * 420)) : 180;
        const stepMs = n > 1 ? Math.min(34, Math.max(12, maxSpread / (n - 1))) : 0;
        wEl._anim = true;
        for (let i = 0; i < n; i++) {
          const ch = wEl.chars[i];
          ch.style.transformOrigin = preset.origin || "50% 60%";
          ch.style.opacity = "1";
          S.anim(ch, preset.kf, {
            duration: preset.dur,
            delay: Math.round(i * stepMs),
            easing: preset.easing,
            fill: "backwards",
          });
        }
      }
    } else if (wEl.g) {
      if (instant || S.jump) {
        if (wEl._anim) wEl.g.getAnimations?.().forEach((a) => a.cancel());
        wEl.g.style.opacity = "1";
        wEl.g.style.transform = "";
        wEl.g.style.transformOrigin = "50% 60%";
      } else {
        const preset = K_CHAR_ANIMS[animType] || K_CHAR_ANIMS.rise;
        wEl._anim = true;
        wEl.g.style.opacity = "1";
        wEl.g.style.transformOrigin = preset.origin || "50% 60%";
        S.anim(wEl.g, preset.kf, {
          duration: preset.dur,
          easing: preset.easing,
          fill: "backwards",
        });
      }
    }
  };

  const resetLine = (rec) => {
    rec.revealed = -1;
    rec.hot = -1;
    rec.sel.style.opacity = "0";
    for (const wEl of rec.words) {
      if (!wEl) continue;
      wEl.classList.remove("on", "kv-k-hot");
      if (wEl.slap) {
        if (wEl._anim) wEl.getAnimations?.().forEach((a) => a.cancel());
        wEl.style.opacity = "0";
        wEl.style.visibility = "hidden";
      } else if (wEl.chars) {
        for (let i = 0; i < wEl.chars.length; i++) {
          const ch = wEl.chars[i];
          if (wEl._anim) ch.getAnimations?.().forEach((a) => a.cancel());
          ch.style.opacity = "0";
          ch.style.transform = "";
          ch.style.transformOrigin = "50% 60%";
        }
      } else if (wEl.g) {
        if (wEl._anim) wEl.g.getAnimations?.().forEach((a) => a.cancel());
        wEl.g.style.opacity = "0";
        wEl.g.style.transform = "";
        wEl.g.style.transformOrigin = "50% 60%";
      }
      wEl._anim = false;
    }
  };

  const focus = (L, hard, secChanged = false, camKey = "glide") => {
    const rec = nodes.get(L);
    if (!rec) return;

    const sec = rec.sec;
    const arch = getArch(sec);
    const camMs = K_CAM_DUR[camKey] || K_CAM_DUR.glide;
    const lineInSec = L - sec.from;
    const secLen = Math.max(1, sec.to - sec.from + 1);
    const prof = calcCamProfilePose(sec, lineInSec, secLen);
    const isRepeatLine = repeatCount[L] > 1;
    curEnergy = secChanged ? calcLineEnergy(L) : curEnergy * 0.35 + calcLineEnergy(L) * 0.65;
    flowPhase += secChanged ? 1.15 : (0.85 + curEnergy * 0.9);
    const tr = sec.transition || "glide";
    const uiAnim = secChanged && sec.isUiTransition && K_UI_TRANSITION_ANIMS[tr];
    const trZoom = sec.isUiTransition ? 0 : tr === "diveZoom" ? 0.07 : tr === "pullBack" ? -0.06 : 0;
    const zoomMul = (0.96 + trZoom + Math.min(0.14, lineInSec * 0.03) + (isRepeatLine ? 0.06 : 0)) * prof.scaleMul;
    const kicksOn = S.app?.shake !== false;
    let pose;

    if (rec.inWindow && rec.secFrame) {
      const frame = rec.secFrame;
      frame.fadingOut = false;
      frame.el.style.setProperty("--k-fade-in", `${Math.round(camMs * 0.68)}ms`);
      frame.win.getAnimations?.().forEach((a) => a.cancel());
      const wasWaiting = frame.el.classList.contains("kv-k-sec-wait");
      if (wasWaiting && !S.jump && !uiAnim) void frame.el.offsetWidth;
      frame.el.classList.remove("kv-k-sec-wait", "kv-k-sec-out");
      arch.syncWindow(frame, L, nodes, lines, S);

      if (!frame.entered) {
        frame.entered = true;
        if (!S.jump) {
          if (uiAnim) {
            S.anim(frame.win, uiAnim.in, {
              duration: uiAnim.dur,
              easing: uiAnim.easing,
              fill: "backwards",
            });
          } else {
            S.anim(frame.win, K_BOX_ENTER_KF, {
              duration: 460,
              easing: K_BOX_POP,
              fill: "backwards",
            });
          }
        }
      }

      if (!rec.entered && !rec.empty) {
        rec.entered = true;
        if (!S.jump) {
          S.anim(rec.box, K_ROW_ENTER_KF, {
            duration: 360,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          });
        }
      }

      if (!rec.metrics || rec.metrics.W !== S.W || rec.metrics.H !== S.H || rec.metrics.boxW <= 1) {
        measure(rec);
      }

      frame.winW = frame.winW || frame.win.offsetWidth || 960;
      const winW = frame.winW;
      const rowPos = kOffsetIn(rec.box, frame.win);
      const rowCx = rowPos.x + (rec.metrics.boxW || 0) * 0.5;
      const rowCy = rowPos.y + (rec.metrics.boxH || 0) * 0.5;

      const dx = (rowCx - winW * 0.5) * 0.78 + (arch.xBias || 0) * winW * 0.08 + prof.xShift * 0.6;
      const dy = (rowCy - K_WIN_ANCHOR_Y) * 0.94 + prof.yShift * 0.6;
      const off = kRotate3({ x: dx, y: dy, z: 0 }, frame.rot.rx, frame.rot.ry, frame.rot.rz);
      const P = { x: frame.P.x + off.x, y: frame.P.y + off.y, z: frame.P.z + off.z };

      const archRxBias = sec.archetype === "chatgpt" ? 3.0 : 0;
      const archRyBias = sec.archetype === "vscode" ? -3.5 : 0;
      const waveX = (kicksOn ? Math.cos(flowPhase * 0.72) * (2.0 + curEnergy * 5.2) - (dy / 460) * 3.4 : 0) + archRxBias * 0.6;
      const waveY = (kicksOn ? Math.sin(flowPhase * 0.85) * (2.8 + curEnergy * 7.2) : 0) + archRyBias * 0.6;
      const waveZ = kicksOn ? Math.sin(flowPhase) * (1.8 + curEnergy * 5.6) : 0;

      const relRx = kClamp(prof.rxOff + waveX, -24, 24);
      const relRy = kClamp(prof.ryOff + waveY, -42, 42);
      const relRz = kClamp(prof.rzOff + waveZ, -12, 12);

      const visH = 460;
      const rawScale = Math.min((S.W * 0.88) / winW, (S.H * 0.84) / visH);
      const s = Math.max(0.45, Math.min(1.72, rawScale * zoomMul));

      pose = {
        x: P.x,
        y: P.y,
        z: P.z,
        rx: frame.rot.rx + relRx,
        ry: frame.rot.ry + relRy,
        rz: frame.rot.rz + relRz,
        s,
      };
    } else {
      for (const [x, r] of nodes) {
        if (r.inWindow) continue;
        if (x === L) {
          r.fadingOut = false;
          r.el.style.setProperty("--k-fade-in", `${Math.round(camMs * 0.66)}ms`);
          r.box.getAnimations?.().forEach((a) => a.cancel());
          const wasWaiting = r.el.classList.contains("kv-k-sp-wait");
          if (wasWaiting && !S.jump && !uiAnim) void r.el.offsetWidth;
          r.el.classList.remove("kv-k-sp-wait", "kv-k-sp-out", "kv-k-next", "kv-k-past");
          r.el.classList.add("kv-k-active", "kv-k-sp-active");
        } else if (x > L && !r.fadingOut) {
          r.el.classList.remove("kv-k-active", "kv-k-sp-active", "kv-k-sp-out", "kv-k-past");
          r.el.classList.add("kv-k-next", "kv-k-sp-wait");
        }
      }

      if (!rec.metrics || rec.metrics.W !== S.W || rec.metrics.H !== S.H || rec.metrics.boxW <= 1) {
        measure(rec);
        placeSpatial(rec, L);
      }

      if (!rec.entered && !rec.empty) {
        rec.entered = true;
        if (!S.jump) {
          if (uiAnim) {
            S.anim(rec.box, uiAnim.in, {
              duration: uiAnim.dur,
              easing: uiAnim.easing,
              fill: "backwards",
            });
          } else {
            S.anim(rec.box, K_BOX_ENTER_KF, {
              duration: 460,
              easing: K_BOX_POP,
              fill: "backwards",
            });
          }
        }
      }

      const m = rec.metrics;
      const localDx = m.boxLeft + m.boxW * 0.5 - 0.5 * m.elW + prof.xShift;
      const localDy = m.boxTop + m.boxH * 0.5 - 0.5 * m.elH + prof.yShift;
      const off = kRotate3({ x: localDx, y: localDy, z: 0 }, rec.rot.rx, rec.rot.ry, rec.rot.rz);
      const P = { x: rec.P.x + off.x, y: rec.P.y + off.y, z: rec.P.z + off.z };

      const rawW = Math.max(m.boxW, m.scrollW);
      const rawH = Math.max(m.boxH, m.scrollH);
      const bw = Math.max(rawW, 530);
      const bh = Math.max(rawH, 200);

      const waveX = kicksOn ? Math.cos(flowPhase * 0.72) * (2.0 + curEnergy * 5.2) : 0;
      const waveY = kicksOn ? Math.sin(flowPhase * 0.85) * (2.8 + curEnergy * 7.2) : 0;
      const waveZ = kicksOn ? Math.sin(flowPhase) * (1.8 + curEnergy * 5.6) : 0;
      const relRx = kClamp(prof.rxOff + waveX, -24, 24);
      const relRy = kClamp(prof.ryOff + waveY, -42, 42);
      const relRz = kClamp(prof.rzOff + waveZ, -12, 12);
      const rawScale = Math.min((S.W * 0.80) / bw, (S.H * 0.66) / bh);
      const s = Math.max(0.5, Math.min(1.78, rawScale * zoomMul));

      pose = {
        x: P.x,
        y: P.y,
        z: P.z,
        rx: rec.rot.rx + relRx,
        ry: rec.rot.ry + relRy,
        rz: rec.rot.rz + relRz,
        s,
      };
    }

    basePose = pose;
    lastPanX = -9;
    lastFocusX = 0;
    lastFocusY = 0;

    if (S.jump || curLine < 0) {
      secMoveUntil = 0;
      setWorldPose(pose, "glide", true);
    } else if (secChanged) {
      secMoveUntil = performance.now() + camMs * 0.45;
      let uiImp = null;
      if (uiAnim) {
        if (tr === "portalFlip") uiImp = { ry: (sec.camSide || 1) * 14 };
        else if (tr === "stackDrop") uiImp = { s: 0.14 };
        else if (tr === "origamiFold") uiImp = { rx: 10 };
        else if (tr === "glitchSlice") uiImp = { rz: (sec.camSide || 1) * 6, s: 0.08 };
      }
      setWorldPose(pose, camKey, false, curEnergy, kicksOn ? uiImp : null);
    } else {
      secMoveUntil = 0;
      setWorldPose(
        pose,
        "flow",
        false,
        curEnergy,
        kicksOn
          ? {
              ry: Math.sin(flowPhase) * (2.5 + curEnergy * 6),
              rz: Math.cos(flowPhase) * (1.5 + curEnergy * 4),
            }
          : null,
      );
    }
  };

  const reveal = (rec, k, instant = false) => {
    if (rec.empty || k < 0 || k >= rec.words.length) return;
    if (k <= rec.revealed) return;
    const animType = rec.sec.letterAnim || "rise";
    for (let m = rec.revealed + 1; m <= k; m++) {
      const we = rec.words[m];
      if (!we) continue;
      we.classList.add("on");
      const wObj = lines[rec.L].words[m];
      const skipStagger = instant || S.jump || m < k;
      animateChars(we, animType, skipStagger, wObj?.dur);
    }
    rec.revealed = k;

    const wEl = rec.words[k];
    if (!wEl) return;
    if (rec.hot >= 0 && rec.hot !== k && rec.words[rec.hot]) {
      rec.words[rec.hot].classList.remove("kv-k-hot");
    }
    wEl.classList.add("kv-k-hot");
    rec.hot = k;

    const wr = rec.metrics?.wordRects?.[k];
    if (wr && wr.selTf) {
      rec.sel.style.transform = wr.selTf;
      rec.sel.style.opacity = "0.28";
    }

    const kicksOn = S.app?.shake !== false;
    if (!instant && !S.jump && basePose && wr && !wEl.slap && rec.L === curLine && performance.now() >= secMoveUntil) {
      const sec = rec.sec;
      const secLen = Math.max(1, sec.to - sec.from + 1);
      const prof = calcCamProfilePose(sec, rec.L - sec.from, secLen);
      const rot = rec.inWindow && rec.secFrame ? rec.secFrame.rot : rec.rot;
      const wx = kClamp((wr.relX || 0) * (kicksOn ? 0.36 : 0.44) * prof.trackBoost, -180, 180);
      const wy = kClamp((wr.relY || 0) * 0.75, -140, 140);
      const u = k / Math.max(1, rec.words.length - 1);
      const sideClose = sec.camProfile === "sideDepthClose" && prof.prog >= 0.65;
      const extraRy = sideClose ? (sec.camSide || 1) * u * 5 : 0;
      const extraScale = sideClose ? u * 0.07 : 0;

      if (!kicksOn) {
        if (k === 0 || Math.abs(wx - lastFocusX) > 22 || Math.abs(wy - lastFocusY) > 10) {
          lastFocusX = wx;
          lastFocusY = wy;
          const pan = kRotate3({ x: wx, y: wy, z: 0 }, rot.rx, rot.ry, rot.rz);
          setWorldPose(
            {
              x: basePose.x + pan.x,
              y: basePose.y + pan.y,
              z: basePose.z + pan.z,
              rx: basePose.rx,
              ry: basePose.ry - wr.normX * 2.8 + extraRy,
              rz: basePose.rz,
              s: Math.min(1.82, basePose.s * (1 + u * 0.03 + extraScale)),
            },
            "smoothTrack",
            false,
            curEnergy,
            null,
          );
        }
      } else if (k > 0) {
        flowPhase += 0.34 + curEnergy * 0.5;
        const pan = kRotate3(
          {
            x: wx,
            y: wy + Math.sin(flowPhase * 1.1) * (6 + curEnergy * 20),
            z: 0,
          },
          rot.rx,
          rot.ry,
          rot.rz,
        );
        const zoomWave = 1 + u * (0.05 + curEnergy * 0.1) + extraScale + Math.sin(flowPhase * 1.35) * (0.012 + curEnergy * 0.036);
        const w = lines[rec.L].words[k];
        let imp = null;
        if (wEl.held) {
          imp = { s: 0.08, ry: -wr.normX * 4, rz: Math.sin(flowPhase) * 3 };
        } else if (curEnergy > 0.35 || (w && kIsEmphasis(w, songId))) {
          imp = {
            ry: -wr.normX * (4 + curEnergy * 7),
            rz: Math.sin(flowPhase) * (2.5 + curEnergy * 5),
            s: 0.03 + curEnergy * 0.05,
          };
        }
        setWorldPose(
          {
            x: basePose.x + pan.x,
            y: basePose.y + pan.y,
            z: basePose.z + pan.z,
            rx: basePose.rx + Math.cos(flowPhase * 0.72) * (1.4 + curEnergy * 4.8),
            ry: basePose.ry - wr.normX * (4.0 + curEnergy * 7.8) + Math.sin(flowPhase * 0.85) * curEnergy * 4.2 + extraRy,
            rz: basePose.rz + Math.sin(flowPhase) * (1.8 + curEnergy * 6.2) + wr.normX * (1.0 + curEnergy * 2.0),
            s: Math.min(1.82, basePose.s * zoomWave),
          },
          "flow",
          false,
          curEnergy,
          imp,
        );
      }
    }

    const w = lines[rec.L].words[k];
    if (!instant && !S.jump && wEl.held) {
      const holdMs = Math.min(1300, Math.max(360, (w?.dur || wEl.heldDur || 0.72) * 780));
      wEl._anim = true;
      S.anim(
        wEl.g,
        [
          { transform: "scale(1, 1)" },
          { transform: "scale(1.09, 1.05)", offset: 0.38 },
          { transform: "scale(1.04, 1.02)", offset: 0.78 },
          { transform: "scale(1, 1)" },
        ],
        { duration: holdMs, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "none" },
      );
    } else if (kicksOn && !instant && !S.jump && !wEl.paren && !wEl.slap && w && kIsEmphasis(w, songId)) {
      const kickDir = kRand(songId, "kick", w.i) < 0.5 ? -1 : 1;
      wEl._anim = true;
      S.anim(
        wEl.g,
        [
          { transform: "scale(1,1) rotate(0deg)" },
          { transform: `scale(1.1,.92) rotate(${kickDir * 2.4}deg)`, offset: 0.36 },
          { transform: `scale(.97,1.04) rotate(${-kickDir * 0.8}deg)`, offset: 0.72 },
          { transform: "scale(1,1) rotate(0deg)" },
        ],
        { duration: 310, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "none" },
      );
    }
  };

  const flush = (rec) => {
    if (!rec || rec.empty) return;
    reveal(rec, rec.words.length - 1, true);
    if (rec.hot >= 0 && rec.words[rec.hot]) rec.words[rec.hot].classList.remove("kv-k-hot");
    rec.sel.style.opacity = "0";
    rec.hot = -1;
  };

  let rafId = 0;
  const unFrame = () => cancelAnimationFrame(rafId);
  const onTick = () => {
    if (dead || !S.root.isConnected) return;
    rafId = requestAnimationFrame(onTick);
    const songT = S.app.songT ?? 0;
    const playing = Math.abs(songT - lastSongT) > 1e-5;
    lastSongT = songT;

    if (S.W !== lastW || S.H !== lastH) {
      lastW = S.W;
      lastH = S.H;
      if (basePose) {
        setWorldPose(basePose, "glide", true);
      }
    }

    if (!playing && !buildQueue.length) return;

    if (playing && curLine >= 0) {
      const rec = nodes.get(curLine);
      if (rec && rec.sched && rec.revealed < rec.words.length - 1) {
        let k = rec.revealed;
        while (k + 1 < rec.words.length && rec.sched[k + 1] <= songT) k++;
        if (k > rec.revealed) reveal(rec, k);
      }
    }

    if (buildQueue.length) {
      if (buildCooldown > 0) {
        buildCooldown--;
      } else {
        const nextL = buildQueue.shift();
        if (nextL !== undefined && !nodes.has(nextL)) {
          build(nextL);
        }
        if (!buildQueue.length && curSec >= 0 && curSec + 1 < sections.length) {
          const nextSec = sections[curSec + 1];
          const nextArch = getArch(nextSec);
          if (nextArch.mode === "window" && !secFrames.has(curSec + 1)) {
            const pf = ensureSectionFrame(curSec + 1);
            if (pf) pf.el.classList.add("kv-k-sec-wait");
          }
        }
      }
    }
  };
  rafId = requestAnimationFrame(onTick);

  return {
    step(i) {
      if (dead || !lines.length) return;
      const w = S.words[i];
      if (!w) return;
      const mapped = wordMap[w.i];
      if (!mapped) return;
      const L = mapped.line;
      const wk = mapped.k;
      if (L !== curLine) {
        const prev = nodes.get(curLine);
        const prevSec = curSec;
        const first = curLine < 0;
        curLine = L;
        curSec = lineSection[L];
        const secChanged = !first && curSec !== prevSec;
        const hard = secChanged && sections[curSec].hard;
        const camKey = getCamKey(sections[curSec], hard, secChanged);
        const camMs = K_CAM_DUR[camKey];
        const uiTransition = secChanged && sections[curSec].isUiTransition ? sections[curSec].transition : null;
        ensureWindow(L, camMs, uiTransition);
        if (prev && !first) flush(prev);
        focus(L, hard, secChanged, camKey);
        const rec = nodes.get(L);
        if (rec && !lines[L].timed) rec.sched = kCharSchedule(lines[L]);
      }
      const rec = nodes.get(L);
      if (!rec) return;
      if (rec.sched) {
        if (S.jump) {
          const t = S.app.songT;
          let k = 0;
          while (k + 1 < rec.words.length && rec.sched[k + 1] <= t) k++;
          if (k < rec.revealed) resetLine(rec);
          reveal(rec, k, true);
        } else if (rec.revealed < 0) {
          reveal(rec, 0);
        }
      } else {
        if (S.jump && wk < rec.revealed) resetLine(rec);
        reveal(rec, wk, S.jump);
      }
    },
    destroy() {
      dead = true;
      unFrame();
      if (worldAnim) {
        worldAnim.cancel();
        worldAnim = null;
      }
      if (!S.app.stage?.querySelector(".kv-k-root:not(.kv-gone)")) {
        S.app.host?.classList.remove("kv-k-host");
      }
      S.root.classList.remove("kv-k-root");
      buildQueue = [];
      nodes.clear();
      secFrames.clear();
      vp.remove();
    },
  };
};

const KINETIC = [{ id: "kinetic-ui", name: { en: "Kinetic UI", de: "Kinetic UI" }, make: kineticUi }];

return { kineticUi, KINETIC };
})();
/* styles-more.js */
const $styles_more = (() => {
// 12 additional lyric animations: 3 each in 3D, single words, whole lines and scenes.
// Same rules as in styles.js: every style returns { step(i) }, lengths are in units.
const { BACK, INOUT, OUT, byLine, px, rnd } = $styles;
const { LANG } = $texts;

const T = {
  en: {
    page: "PAGE",
    issue: "ISSUE",
    stage: "STAGE",
    coin: "INSERT COIN",
    bonus: "★ BONUS STAGE ★",
    ready: "READY — GO!",
    now: "★ NOW SHOWING ★",
    scene: "SCENE",
    deck: "33⅓ RPM · STEREO",
    inbox: "INBOX",
    newMail: "NEW MAIL",
    from: "From",
    subj: "Subject",
    toYou: "To: You · Live",
    sideA: "SIDE A · 60",
    pixelTape: "HI-BIAS · PIXEL",
    vinylRpm: "33⅓ RPM · STEREO",
  },
  de: {
    page: "SEITE",
    issue: "AUSGABE",
    stage: "LEVEL",
    coin: "MÜNZE EINWERFEN",
    bonus: "★ BONUS-RUNDE ★",
    ready: "BEREIT — LOS!",
    now: "★ JETZT IM KINO ★",
    scene: "SZENE",
    deck: "33⅓ U/MIN · STEREO",
    inbox: "POSTEINGANG",
    newMail: "NEUE MAIL",
    from: "Von",
    subj: "Betreff",
    toYou: "An: Du · Live",
    sideA: "SEITE A · 60",
    pixelTape: "HI-BIAS · PIXEL",
    vinylRpm: "33⅓ U/MIN · STEREO",
  },
}[LANG];

const MID = " translate(-50%,-50%)";
const at = (S, x, y, z) => `translate3d(${x * S.u}px,${y * S.u}px,${z * S.u}px)`;
const quick = (w, ms) => Math.min(ms, Math.max(180, w.dur * 850));
const tall = (S) => S.vw < 11;
const say = (f, t) => (f.up ? t.toLocaleUpperCase("de") : t);
const type = (f) => `font-family:${f.family};font-weight:${f.wt};font-stretch:${f.stretch || "normal"};letter-spacing:${f.ls || "-.02em"};`;
const fit = (S, f, text, size, max = S.mw) => S.fs(say(f, text), size * (f.k || 1), { ...f, max });
const wide = (S, f, text) => 1 / fit(S, f, text, 1e9, 1);
const tint = (S, e, n) => { e.style.setProperty("--a", S.tone(n)); e.style.setProperty("--b", S.tone(n + 1)); return e; };

const space = (S, parent, deep) => {
  const v = S.el("div", "kv-space", parent);
  v.style.perspective = px(S, deep);
  const world = S.el("div", "kv-world", v);
  world.view = v;
  return world;
};
const put = (S, parent, text, size, css = "") => {
  const e = S.el("div", "kv-p", parent, text);
  e.style.cssText = `font-size:${px(S, size)};${css}`;
  return e;
};
const move = (S, e, t, ms, ease = OUT) => {
  e.style.transition = !ms || S.jump ? "none" : `transform ${ms}ms ${ease}, opacity ${Math.round(ms * 0.6)}ms ease, color ${ms}ms ease`;
  e.style.transform = t;
};
const around = (S, count, back, ahead, make, show) => {
  const live = new Map();
  return (i) => {
    for (const [j, e] of live) if (j < i - back || j > i + ahead) { live.delete(j); e.remove(); }
    for (let j = Math.max(0, i - back); j <= Math.min(count - 1, i + ahead); j++) {
      const fresh = !live.has(j);
      if (fresh) live.set(j, make(j));
      show(live.get(j), j - i, fresh, j);
    }
  };
};
const room = (S, e) => {
  const c = getComputedStyle(e), n = (k) => parseFloat(c[k]) || 0;
  return [
    Math.max(1, (e.clientWidth - n("paddingLeft") - n("paddingRight")) / S.u),
    Math.max(1, (e.clientHeight - n("paddingTop") - n("paddingBottom")) / S.u),
  ];
};
/** Largest font size at which `items` ({ text, f }) wrap comfortably inside w x h units. */
const fillBox = (S, items, w, h, max = 1.6, lh = 1.38, gapEm = 0.28, padEm = 0.16) => {
  const ws = items.map((x) => (wide(S, x.f, say(x.f, x.text)) + padEm) * (x.k || 1));
  const maxW = Math.max(0.1, ...ws);
  for (let s = max; s > 0.2; s *= 0.94) {
    let rows = 1, x = 0;
    for (const v of ws) {
      const adv = v * s, gap = gapEm * s;
      if (x && x + gap + adv > w) { rows++; x = adv; } else x += (x ? gap : 0) + adv;
    }
    if (rows * s * lh <= h && maxW * s <= w) return s;
  }
  return 0.2;
};
/** Shrinks `el` in layout space until it fits cleanly inside `box` without clipping. */
const shrinkToFit = (S, box, el, sz) => {
  const c = getComputedStyle(box);
  const maxW = Math.max(1, box.clientWidth - (parseFloat(c.paddingLeft) || 0) - (parseFloat(c.paddingRight) || 0) + 1);
  const maxH = Math.max(1, box.clientHeight - (parseFloat(c.paddingTop) || 0) - (parseFloat(c.paddingBottom) || 0) + 1);
  let s = sz;
  for (let n = 0; n < 24 && s > 0.2; n++) {
    if (el.scrollHeight <= maxH && el.scrollWidth <= maxW) break;
    s *= 0.92;
    el.style.fontSize = px(S, s);
  }
  return s;
};
const trailText = (S, w, i, n = 2) => S.words.slice(Math.max(w.first, i - n), i).map((x) => x.text).join(" ");
const paletteHex = (S) => [0, 1, 2, 3, 4, 5].map((k) => S.css(`--t${k}`) || ["#ff4d6d", "#ffc400", "#2ee6a6", "#29b6ff", "#a66bff", "#ff6ad5"][k]);

/* ---------- 3D ---------- */

const pxBackdrop = (S, count = 20) => {
  const colors = paletteHex(S);
  const pts = Array.from({ length: count }, (_, k) => ({
    x: rnd(k * 7 + 1), y: rnd(k * 11 + 3), s: k % 4 === 0 ? 4 : 2, c: k % 3 === 0 ? colors[k % colors.length] : "#f2efe8", ph: rnd(k * 5) * 6.28,
  }));
  let clock = 0;
  S.canvas((g, dt, w, h) => {
    clock += dt;
    g.imageSmoothingEnabled = false;
    const bandH = Math.max(12, Math.floor(h / 18));
    for (let row = 0; row * bandH < h; row++) {
      g.fillStyle = row % 2 === 0 ? "rgba(255,255,255,0.022)" : "rgba(0,0,0,0.075)";
      g.fillRect(0, row * bandH, w, bandH);
    }
    for (const p of pts) {
      g.globalAlpha = 0.22 + 0.5 * (0.5 + 0.5 * Math.sin(clock * 2.1 + p.ph));
      g.fillStyle = p.c;
      g.fillRect(Math.floor(p.x * w), Math.floor(p.y * h), p.s, p.s);
    }
    g.globalAlpha = 1;
  });
};

const tunnel = (S) => {
  S.el("div", "kv-m-tun-bg", S.root);
  pxBackdrop(S, 18);
  const world = space(S, S.root, 9);
  const N = 9, D = 3.0, span = N * D;
  const gw = tall(S) ? 7.8 : 12.2, gh = tall(S) ? 10.2 : 7.2;
  const gates = Array.from({ length: N }, (_, k) => {
    const g = S.el("div", "kv-m-gate", world);
    const accent = k % 3 === 0;
    const col = accent ? S.tone(k) : "rgba(236,232,224,0.48)";
    g.style.cssText = `width:${px(S, gw)};height:${px(S, gh)};color:${col};border-color:${col};border-width:${accent ? "4px" : "2px"};border-radius:0;`;
    if (accent) for (const c of ["tl", "tr", "bl", "br"]) S.el("i", `kv-m-gcor ${c}`, g);
    g.prevZ = null;
    return g;
  });
  const show = around(S, S.words.length, 0, 0, (j) => {
    const w = S.words[j], f = S.face(w.line);
    const e = tint(S, put(S, world, say(f, w.text), fit(S, f, w.text, tall(S) ? 2.35 : 2.85, S.mw * 0.8), type(f)), j);
    e.classList.add("kv-m-tun-w");
    e.style.opacity = "0";
    return e;
  }, (e, d, fresh, j) => {
    const col = S.tone(j);
    const depth = [1, 2, 3].map((n) => `0 ${n * 4}px 0 color-mix(in srgb,${col} ${78 - n * 18}%,#09080c)`).join(",");
    e.style.color = "#f6f3ec";
    e.style.textShadow = `${depth},0 16px 0 #09080c`;
    const z = d < 0 ? 7.5 : 0;
    if (d < 0) {
      move(S, e, `${at(S, 0, 0, z)}${MID}`, 90, "ease-in");
      e.style.opacity = "0";
    } else {
      e.style.transition = "none";
      e.style.transform = `${at(S, 0, 0, 0)}${MID}`;
      e.style.opacity = "1";
      if (!S.jump) {
        S.anim(e, [
          { transform: `${at(S, 0, 0, -4.5)}${MID}`, opacity: 0 },
          { transform: `${at(S, 0, 0, 0)}${MID}`, opacity: 1 },
        ], { duration: quick(S.words[j], 240), easing: OUT });
      }
    }
  });
  return {
    step(i) {
      const shift = i * D * 0.56;
      gates.forEach((g, k) => {
        const z = ((k * D + shift) % span) - (N - 1.5) * D;
        const wrapped = g.prevZ !== null && z < g.prevZ - D;
        g.prevZ = z;
        const op = Math.max(0.08, Math.min(0.88, (z + (N - 1.5) * D) / (span * 0.85)));
        g.style.opacity = op.toFixed(2);
        move(S, g, `${at(S, 0, 0, z)}${MID}`, wrapped ? 0 : 460, OUT);
      });
      show(i);
    },
  };
};

const book = (S) => {
  pxBackdrop(S, 20);
  const isTall = tall(S);
  const bw = isTall ? Math.min(8.5, S.vw * 0.94) : Math.min(13.0, S.vw * 0.86);
  const bh = isTall ? Math.min(8.4, S.vh * 0.56) : Math.min(7.1, S.vh * 0.78);
  const pw = bw / 2;
  const world = space(S, S.root, 14);
  const rig = S.el("div", "kv-m-book", world);
  rig.style.cssText = `width:${px(S, bw)};height:${px(S, bh)};transform:${MID} rotateX(${isTall ? 9 : 14}deg) rotateY(${isTall ? 0 : -4}deg)`;
  const cover = S.el("div", "kv-m-cover", rig);
  cover.style.transform = `translateZ(${px(S, -0.09)})`;
  for (const c of ["tl", "tr", "bl", "br"]) S.el("i", `kv-m-bclasp ${c}`, cover);
  S.el("div", "kv-m-ribbon", rig).style.transform = `translateZ(${px(S, -0.04)})`;
  const left = S.el("div", "kv-m-pg kv-m-pg-l", rig);
  const right = S.el("div", "kv-m-pg kv-m-pg-r", rig);
  left.style.width = right.style.width = px(S, pw);
  left.style.height = right.style.height = px(S, bh);
  left.style.transform = `translateZ(${px(S, 0)})`;
  right.style.transform = `translateZ(${px(S, 0)})`;

  const paintPage = (el, line, id, isRight, hi = -1, num = 1) => {
    el.textContent = "";
    const head = S.el("div", "kv-m-pg-hd", el);
    head.textContent = `${T.page} ${String(num).padStart(2, "0")}`;
    const body = S.el("div", "kv-m-pg-body", el);
    const f = S.face(Math.max(0, id));
    if (!line) {
      const ttl = S.song?.title || "Lyrics";
      const art = S.song?.artist || "";
      const b = S.el("div", "kv-m-pg-title", body);
      b.style.cssText = `${type(f)}font-size:${px(S, fit(S, f, ttl, isTall ? 0.8 : 1.05, pw * 0.78))}`;
      b.textContent = ttl;
      if (art) {
        const s = S.el("div", "kv-m-pg-art", body, art);
        s.style.fontSize = px(S, fit(S, f, art, 0.48, pw * 0.78));
      }
      return [];
    }
    const items = line.words.map((w) => ({ text: w.text, f }));
    const sz = fillBox(S, items, pw * 0.72, bh * 0.56, isTall ? 0.88 : 1.18, 1.44, 0.24, 0.28);
    const wrap = S.el("div", "kv-m-pg-text", body);
    wrap.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
    const spans = line.words.map((w, k) => {
      const sp = S.el("span", "kv-m-pg-w", wrap, say(f, w.text));
      if (isRight) {
        sp.style.opacity = k <= hi ? "1" : "0.22";
        if (k === hi) {
          sp.style.background = S.tone(id + k);
          sp.style.color = "var(--ton)";
          sp.style.boxShadow = "3px 3px 0 #1b1610";
        }
      } else sp.style.opacity = "0.78";
      return sp;
    });
    const rule = S.el("div", "kv-m-pg-rule", el);
    rule.style.background = S.tone(Math.max(0, id));
    shrinkToFit(S, body, wrap, sz);
    return spans;
  };

  let cur = -1, spans = [];
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== cur) {
        const prev = cur;
        cur = w.line;
        const oldLine = prev >= 0 ? S.lines[prev] : null;
        const newLeftLine = cur > 0 ? S.lines[cur - 1] : null;
        const newRightLine = S.lines[cur];
        const lNum = cur * 2 + 1, rNum = cur * 2 + 2;
        if (!S.jump && prev >= 0) {
          const leaf = S.el("div", "kv-m-leaf", rig);
          leaf.style.cssText = `width:${px(S, pw)};height:${px(S, bh)};left:${px(S, pw)};transform:translateZ(${px(S, 0.06)})`;
          const front = S.el("div", "kv-m-pg kv-m-leaf-f", leaf);
          const back = S.el("div", "kv-m-pg kv-m-leaf-b", leaf);
          front.style.cssText = `width:100%;height:100%;transform:translateZ(${px(S, 0.02)})`;
          back.style.cssText = `width:100%;height:100%;transform:rotateY(180deg) translateZ(${px(S, 0.02)})`;
          paintPage(front, oldLine, prev, true, (oldLine?.words.length || 1) - 1, prev * 2 + 2);
          paintPage(back, newLeftLine, cur - 1, false, -1, lNum);
          S.anim(leaf, [
            { transform: `translateZ(${px(S, 0.06)}) rotateY(0deg)` },
            { transform: `translateZ(${px(S, 0.14)}) rotateY(-90deg)`, offset: 0.5 },
            { transform: `translateZ(${px(S, 0.06)}) rotateY(-180deg)` },
          ], { duration: 560, easing: INOUT, fill: "forwards" });
          S.later(() => leaf.remove(), 600);
        }
        paintPage(left, newLeftLine, cur - 1, false, -1, lNum);
        spans = paintPage(right, newRightLine, cur, true, w.k, rNum);
        cover.style.background = `color-mix(in srgb, ${S.tone(cur)} 38%, #181022)`;
      }
      spans.forEach((sp, k) => {
        const on = k === w.k;
        sp.style.opacity = k <= w.k ? "1" : "0.22";
        sp.style.background = on ? S.tone(cur + k) : "transparent";
        sp.style.color = on ? "var(--ton)" : "#1b1610";
        sp.style.boxShadow = on ? "3px 3px 0 #1b1610" : "none";
        if (on && !S.jump) S.anim(sp, [{ transform: "scale(1.1)" }, { transform: "scale(1)" }], 240);
      });
    },
  };
};

const domino = (S) => {
  pxBackdrop(S, 20);
  return byLine((S, line, box, id) => {
    const isTall = tall(S), f = S.face(id);
    const world = space(S, box, 11);
    const floor = S.el("div", "kv-m-floor", world);
    const cw = isTall ? 4.6 : 4.5, ch = isTall ? 2.8 : 3.1;
    const dx = isTall ? 2.1 : 5.1, dz = isTall ? 2.4 : 2.1;
    floor.style.cssText = `width:${px(S, 42)};height:${px(S, 42)};--g:${px(S, 1.4)};transform:translate3d(0,${px(S, ch * 0.56)},${px(S, -line.words.length * dz * 0.5)}) rotateX(78deg)${MID}`;

    const cards = line.words.map((w, k) => {
      const col = S.tone(id + k);
      const e = S.el("div", "kv-m-slab", world);
      const sz = fit(S, f, w.text, isTall ? 1.35 : 1.52, cw * 0.8);
      e.style.cssText = `width:${px(S, cw)};height:${px(S, ch)};margin-left:${px(S, -cw / 2)};margin-top:${px(S, -ch / 2)};background:#f2ede2;color:#171514;box-shadow:inset 3px 3px 0 rgba(255,255,255,.45),inset -3px -3px 0 rgba(0,0,0,.22),6px 6px 0 rgba(0,0,0,.45);${type(f)}font-size:${px(S, sz)}`;
      e.col = col;
      S.el("small", "kv-m-slab-n", e, String(k + 1).padStart(2, "0"));
      S.el("i", "kv-m-slab-rule", e);
      S.el("span", "kv-m-slab-t", e, say(f, w.text));
      e.px = k * dx;
      e.pz = -k * dz;
      return e;
    });
    let last = null;
    return {
      say(k, w) {
        const ms = last === null ? 0 : quick(w, 480);
        const act = cards[k];
        cards.forEach((c, j) => {
          const past = j < k, cur = j === k;
          const rot = past ? -62 : cur ? 0 : -6;
          const sc = cur ? 1.06 : past ? 0.94 : 0.96;
          const lift = cur ? 0.5 : 0;
          c.style.background = cur ? c.col : "#f2ede2";
          c.style.color = cur ? "var(--ton)" : "#171514";
          move(S, c, `${at(S, c.px, 0, c.pz + lift)} rotateX(${rot}deg) scale(${sc})`, ms, cur ? BACK : OUT);
          c.style.opacity = cur ? "1" : past ? "0.52" : "0.86";
        });
        const yaw = isTall ? (k % 2 ? 6 : -6) : (k % 2 ? 10 : -10);
        move(S, world, `${at(S, 0, isTall ? -0.35 : -0.15, 0.8)} rotateX(-13deg) rotateY(${yaw}deg) ${at(S, -act.px, 0, -act.pz)}`, ms);
        last = k;
      },
      leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0, transform: "scale(.88)" }], 280),
    };
  })(S);
};

/* ---------- single words ---------- */

const prismSplit = (S) => {
  const optics = S.el("div", "kv-m-optics", S.root);
  const inRay = S.el("i", "kv-m-inray", optics);
  const tri = S.el("div", "kv-m-prism-tri", optics);
  tri.innerHTML = `<svg viewBox="0 0 120 104" aria-hidden="true"><polygon points="60,6 114,98 6,98" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.42)" stroke-width="2"/><line x1="60" y1="6" x2="60" y2="98" stroke="rgba(255,255,255,0.12)" stroke-width="1"/></svg>`;
  const rayA = S.el("i", "kv-m-outray", optics);
  const rayB = S.el("i", "kv-m-outray", optics);
  const rayC = S.el("i", "kv-m-outray", optics);
  const trail = S.el("div", "kv-m-trail", S.root);
  let old;
  return {
    step(i) {
      const w = S.words[i], f = S.face(w.line), isTall = tall(S);
      if (old) {
        const o = old;
        S.leave(o, [{ opacity: 1, transform: o.style.transform }, { opacity: 0, transform: `${o.style.transform} translateY(-.2em) scale(1.04)` }], 130);
      }
      trail.textContent = trailText(S, w, i, 2);
      const colA = S.tone(i), colB = S.tone(i + 2), colC = S.tone(i + 4);
      const tilt = (i % 2 ? 1 : -1) * 4;
      inRay.style.background = "linear-gradient(90deg, transparent, rgba(255,255,255,0.85))";
      rayA.style.background = `linear-gradient(90deg, ${colA}, transparent 90%)`;
      rayB.style.background = `linear-gradient(90deg, ${colB}, transparent 92%)`;
      rayC.style.background = `linear-gradient(90deg, ${colC}, transparent 88%)`;
      rayA.style.transform = `translate(0,-50%) rotate(${-11 + tilt * 0.4}deg)`;
      rayB.style.transform = `translate(0,-50%) rotate(${tilt * 0.4}deg)`;
      rayC.style.transform = `translate(0,-50%) rotate(${11 + tilt * 0.4}deg)`;
      tri.style.transform = `translate(-50%,-50%) rotate(${tilt}deg)`;

      const text = say(f, w.text);
      const ic = S.icon(w);
      const boost = f.id === "handwriting" ? 1.15 : 1;
      const sz = fit(S, f, w.text, (isTall ? 2.45 : 3.25) * boost, ic ? S.mw * 0.72 : S.mw * 0.88);
      const wrap = (old = S.el("div", "kv-w kv-m-prism", S.root));
      wrap.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
      const c1 = S.el("span", "kv-m-prism-g", wrap, text);
      const c2 = S.el("span", "kv-m-prism-g", wrap, text);
      const c3 = S.el("span", "kv-m-prism-g", wrap, text);
      const main = S.el("span", "kv-m-prism-main", wrap, text);
      if (ic) main[w.i % 2 ? "append" : "prepend"](ic);
      c1.style.color = colA;
      c2.style.color = colB;
      c3.style.color = colC;
      S.pose(wrap, { r: (i % 2 ? -1.4 : 1.4) }, 0);
      const ms = quick(w, 420);
      S.anim(c1, [
        { transform: "translate(-.48em,-.06em) skewX(-8deg)", opacity: 0.75 },
        { transform: "translate(-.06em,.015em)", opacity: 0.7 },
      ], { duration: ms, easing: BACK });
      S.anim(c2, [
        { transform: "translate(.48em,.06em) skewX(8deg)", opacity: 0.75 },
        { transform: "translate(.06em,-.015em)", opacity: 0.7 },
      ], { duration: ms, easing: BACK });
      S.anim(c3, [
        { transform: "translate(0,-.2em)", opacity: 0.42 },
        { transform: "translate(0,-.04em)", opacity: 0.34 },
      ], { duration: ms, easing: BACK });
      S.anim(main, [
        { transform: "scale(.84)", opacity: 0 },
        { transform: "scale(1.03)", opacity: 1, offset: 0.65 },
        { transform: "scale(1)", opacity: 1 },
      ], { duration: ms * 0.85, easing: OUT });
    },
  };
};

const neonSign = (S) => {
  const isTall = tall(S);
  S.el("div", "kv-m-brick-wall", S.root);
  const spill = S.el("div", "kv-m-neon-spill", S.root);
  const mount = S.el("div", "kv-m-neon-mount", S.root);
  mount.style.width = px(S, Math.min(S.vw * 0.88, isTall ? 8.0 : 12.2));
  S.el("i", "kv-m-neon-rail top", mount);
  S.el("i", "kv-m-neon-rail bot", mount);
  const trail = S.el("div", "kv-m-neon-trail", mount);
  const slot = S.el("div", "kv-m-neon-slot", mount);
  const tube = S.el("div", "kv-m-neon-tube", mount);
  S.el("i", "kv-m-boot l", tube);
  S.el("i", "kv-m-boot r", tube);
  const maxW = Math.min(S.vw * 0.82, isTall ? 7.4 : 11.4);
  let old;
  return {
    step(i) {
      const w = S.words[i], f = S.face(w.line), col = S.tone(i), subCol = S.tone(i + 2);
      spill.style.background = `radial-gradient(46% 38% at 50% 50%, color-mix(in srgb,${col} 32%,transparent), color-mix(in srgb,${col} 10%,transparent) 50%, transparent 78%)`;
      tube.style.background = "#fff";
      tube.style.boxShadow = `0 0 ${px(S, 0.08)} #fff, 0 0 ${px(S, 0.24)} ${subCol}, 0 0 ${px(S, 0.52)} ${subCol}`;
      trail.textContent = trailText(S, w, i, 2);
      trail.style.color = `color-mix(in srgb, ${subCol} 80%, #fff)`;
      trail.style.textShadow = `0 0 ${px(S, 0.2)} ${subCol}`;
      old?.remove();
      const ic = S.icon(w);
      const sz = fit(S, f, w.text, isTall ? 2.25 : 2.95, ic ? maxW * 0.72 : maxW);
      const e = (old = S.el("div", "kv-m-neon-w", slot, say(f, w.text)));
      if (ic) e[w.i % 2 ? "append" : "prepend"](ic);
      e.style.cssText = `${type(f)}font-size:${px(S, sz)};color:#fffdf9;text-shadow:0 0 ${px(S, 0.04)} #fff,0 0 ${px(S, 0.16)} ${col},0 0 ${px(S, 0.42)} ${col},0 0 ${px(S, 0.78)} color-mix(in srgb,${col} 80%,transparent)`;
      if (!S.jump) {
        S.anim(e, [
          { opacity: 0.22 }, { opacity: 1, offset: 0.16 }, { opacity: 0.4, offset: 0.28 },
          { opacity: 1, offset: 0.46 }, { opacity: 0.75, offset: 0.6 }, { opacity: 1 },
        ], { duration: 280, easing: "linear" });
      }
    },
  };
};

const fireworks = (S) => {
  const parts = [];
  const colors = paletteHex(S);
  const warmGold = ["#ffe8b3", "#ffd166", "#ffad60", "#fff4d9"];
  const burst = (cx, cy, count, baseHueIdx, willow = false) => {
    const baseCol = willow ? warmGold[baseHueIdx % warmGold.length] : colors[baseHueIdx % colors.length];
    for (let k = 0; k < count; k++) {
      const ang = (k / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.24;
      const spd = (willow ? 0.14 + Math.random() * 0.34 : 0.18 + Math.random() * 0.44) * Math.min(S.W, S.H);
      parts.push({
        x: cx, y: cy, trail: [[cx, cy]],
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - S.H * 0.05,
        life: 0, max: (willow ? 1.2 : 0.9) + Math.random() * 0.55,
        col: k % 3 === 0 ? warmGold[k % warmGold.length] : baseCol,
        w: willow ? 1.3 : 1.7,
        crackle: k % 5 === 0,
      });
    }
  };
  S.canvas((ctx, dt) => {
    for (let k = parts.length - 1; k >= 0; k--) {
      const p = parts[k];
      p.life += dt;
      if (p.life >= p.max) { parts.splice(k, 1); continue; }
      p.vx *= Math.pow(0.32, dt);
      p.vy = p.vy * Math.pow(0.34, dt) + S.H * 0.2 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.trail.push([p.x, p.y]);
      if (p.trail.length > 10) p.trail.shift();
      const a = Math.max(0, 1 - p.life / p.max);
      ctx.lineCap = "round";
      for (let t = 1; t < p.trail.length; t++) {
        const frac = t / p.trail.length;
        ctx.globalAlpha = a * frac * 0.92;
        ctx.strokeStyle = t === p.trail.length - 1 ? "#fffaf0" : p.col;
        ctx.lineWidth = Math.max(0.7, p.w * frac);
        ctx.beginPath();
        ctx.moveTo(p.trail[t - 1][0], p.trail[t - 1][1]);
        ctx.lineTo(p.trail[t][0], p.trail[t][1]);
        ctx.stroke();
      }
      if (p.crackle && a < 0.65 && Math.sin(p.life * 45) > 0.3) {
        ctx.globalAlpha = a * 0.95;
        ctx.fillStyle = "#fff6de";
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
      }
    }
    ctx.globalAlpha = 1;
  });
  const trail = S.el("div", "kv-m-trail", S.root);
  let old;
  return {
    step(i) {
      const w = S.words[i], f = S.face(w.line), isTall = tall(S), col = S.tone(i);
      if (old) {
        const o = old;
        S.leave(o, [{ opacity: 1, transform: o.style.transform }, { opacity: 0, transform: `${o.style.transform} translateY(-.18em) scale(1.06)` }], 200);
      }
      trail.textContent = trailText(S, w, i, 2);
      burst(S.W * 0.5, S.H * 0.44, 42, i, false);
      burst(S.W * (i % 2 ? 0.28 : 0.72), S.H * 0.32, 30, i + 1, true);
      if (parts.length > 360) parts.splice(0, parts.length - 360);
      const ic = S.icon(w);
      const sz = fit(S, f, w.text, isTall ? 2.4 : 3.15, ic ? S.mw * 0.72 : S.mw * 0.88);
      const e = (old = S.el("div", "kv-w kv-m-fw", S.root, say(f, w.text)));
      if (ic) e[w.i % 2 ? "append" : "prepend"](ic);
      e.style.cssText = `${type(f)}font-size:${px(S, sz)};color:${col}`;
      S.enter(e, { s: 0.72, o: 0, y: 0.3 }, { s: 1, o: 1, y: 0 }, quick(w, 380), OUT);
    },
  };
};

/* ---------- whole lines ---------- */

const comicStrip = byLine((S, line, box, id) => {
  S.el("div", "kv-m-comic-bg", box);
  const isTall = tall(S), n = line.words.length, f = S.face(id);
  const cols = isTall ? (n <= 2 ? 1 : 2) : (n <= 2 ? n : n <= 4 ? 2 : n <= 6 ? 3 : 4);
  const rows = Math.ceil(n / cols);
  const gw = isTall ? Math.min(S.vw * 0.9, 8.2) : Math.min(S.vw * 0.88, 13.4);
  const gh = isTall ? Math.min(S.vh * 0.62, 10.6) : Math.min(S.vh * 0.72, 6.4);
  const grid = S.el("div", "kv-m-comic", box);
  grid.style.cssText = `width:${px(S, gw)};height:${px(S, gh)};grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr)`;
  const gap = 0.24;
  const cellH = (gh - gap * (rows - 1)) / rows;

  const panels = line.words.map((w, k) => {
    const p = S.el("div", "kv-m-panel empty", grid);
    const isLast = k === n - 1, rem = n % cols;
    const span = isLast && rem > 0 ? cols - rem + 1 : 1;
    if (span > 1) p.style.gridColumn = `span ${span}`;
    const cellW = ((gw - gap * (cols - 1)) / cols) * span + gap * (span - 1);
    const col = S.tone(id + k);
    p.style.setProperty("--pcol", col);
    S.el("span", "kv-m-pnum", p, String(k + 1).padStart(2, "0"));
    const t = S.el("div", "kv-m-ptxt", p, say(f, w.text));
    const sz = fit(S, f, w.text, Math.min(cellH * 0.56, 1.85), cellW * 0.8);
    t.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
    if (isLast || /[!?]$/.test(w.text)) S.el("i", "kv-m-burst", p, "!");
    p.tilt = ((rnd(id * 5 + k) - 0.5) * 3.2).toFixed(1);
    return p;
  });
  return {
    say(k, w) {
      panels.forEach((p, j) => {
        const shown = j <= k, cur = j === k;
        p.classList.toggle("empty", !shown);
        p.classList.toggle("now", cur);
        if (shown) p.style.transform = `rotate(${p.tilt}deg) scale(${cur ? 1.04 : 1})`;
        if (cur && !S.jump) {
          S.anim(p, [
            { transform: `rotate(${p.tilt * 2}deg) scale(.35)`, opacity: 0 },
            { transform: `rotate(${p.tilt}deg) scale(1.08)`, opacity: 1, offset: 0.68 },
            { transform: `rotate(${p.tilt}deg) scale(1.04)`, opacity: 1 },
          ], { duration: quick(w, 380), easing: BACK });
        }
      });
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0, transform: "scale(.94) rotate(-2deg)" }], 260),
  };
});

const waveRibbon = (S) => {
  const colors = paletteHex(S);
  let phase = 0, ampKick = 0;
  S.canvas((ctx, dt, w, h) => {
    phase += dt * 1.45;
    ampKick = Math.max(0, ampKick - dt * 1.8);
    const linesCount = 12;
    const spanY = h * 0.44;
    const topY = h * 0.34;
    for (let b = 0; b < linesCount; b++) {
      const frac = b / (linesCount - 1);
      const base = topY + frac * spanY;
      const isCenter = b === 5;
      const amp = h * (0.018 + (isCenter ? 0.042 : 0.022) + ampKick * (isCenter ? 0.045 : 0.018));
      ctx.beginPath();
      for (let x = 0; x <= w; x += 10) {
        const nx = x / w;
        const env = Math.pow(Math.sin(nx * Math.PI), 1.7);
        const y = base - env * (Math.sin(nx * Math.PI * 3.5 + phase + b * 0.52) * 0.5 + Math.cos(nx * Math.PI * 7.2 - phase * 0.8 + b * 0.35) * 0.32 + 0.35) * amp;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = isCenter ? colors[0] : "rgba(235,232,226,0.3)";
      ctx.lineWidth = isCenter ? Math.max(1.8, S.u * 0.032) : 1.15;
      ctx.globalAlpha = isCenter ? 0.92 : 0.24 + (1 - Math.abs(frac - 0.46) * 2) * 0.22;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  });
  const lines = byLine((S, line, box, id) => {
    const isTall = tall(S), n = line.words.length, f = S.face(id);
    const twoRows = isTall ? n > 3 : n > 5;
    const cut = twoRows ? Math.ceil(n / 2) : n;
    const rows = twoRows ? [line.words.slice(0, cut), line.words.slice(cut)] : [line.words];
    const gap = 0.44;
    const rowSize = rows.map((r) => {
      const total = r.reduce((a, w) => a + wide(S, f, say(f, w.text)), 0);
      const avail = S.vw * 0.86 - gap * Math.max(0, r.length - 1);
      return Math.min(isTall ? 1.7 : 1.95, avail / Math.max(0.2, total));
    });
    const sz = Math.min(...rowSize);
    const es = [];
    rows.forEach((r, ri) => {
      const totalW = r.reduce((a, w) => a + wide(S, f, say(f, w.text)) * sz, 0) + gap * Math.max(0, r.length - 1);
      let x = -totalW / 2;
      const yBase = rows.length === 1 ? 0 : ri === 0 ? -1.55 : 1.55;
      r.forEach((w) => {
        const ww = wide(S, f, say(f, w.text)) * sz;
        const cx = x + ww / 2;
        x += ww + gap;
        const e = S.el("div", "kv-w kv-m-wave-w", box, say(f, w.text));
        const col = S.tone(id + w.k);
        e.style.cssText = `${type(f)}font-size:${px(S, sz)};--wcol:${col}`;
        e.bar = S.el("i", "kv-m-wave-bar", e);
        e.cx = cx;
        e.wy = yBase + Math.sin((cx / (S.vw * 0.44)) * Math.PI + id * 0.7) * 0.45;
        e.col = col;
        S.pose(e, { x: cx, y: e.wy + 0.35, o: 0 }, 0);
        es.push(e);
      });
    });
    return {
      say(k, w) {
        ampKick = 1;
        const ms = quick(w, 420);
        es.forEach((e, j) => {
          const cur = j === k, past = j < k;
          e.classList.toggle("now", cur);
          e.style.color = cur ? e.col : "var(--fg)";
          e.style.textShadow = "";
          S.pose(e, { x: e.cx, y: e.wy + (cur ? -0.45 : 0), s: cur ? 1.2 : 1, o: cur ? 1 : past ? 0.9 : 0.32, r: cur ? -3 : 0 }, ms, cur ? BACK : OUT);
        });
      },
      leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0, transform: "translateY(-10%)" }], 280),
    };
  })(S);
  return { step: (i) => lines.step(i) };
};

const magazine = byLine((S, line, box, id) => {
  const isTall = tall(S);
  const card = S.el("div", "kv-m-mag", box);
  card.style.cssText = `width:${px(S, isTall ? Math.min(S.vw * 0.92, 8.3) : Math.min(S.vw * 0.88, 12.8))};height:${px(S, isTall ? Math.min(S.vh * 0.68, 11.2) : Math.min(S.vh * 0.74, 6.8))}`;
  const head = S.el("div", "kv-m-mag-hd", card);
  S.el("span", "", head, `${T.issue} № ${String(id + 1).padStart(2, "0")}`);
  S.el("span", "kv-m-mag-art", head, (S.song?.artist || "EDITION").toLocaleUpperCase("de"));
  const body = S.el("div", "kv-m-mag-body", card);
  S.el("i", "kv-m-mag-quote", body, "“");
  const foot = S.el("div", "kv-m-mag-ft", card);
  S.el("span", "", foot, S.song?.title || "Lyrics");
  S.el("span", "kv-m-mag-pg", foot, String((id + 1) * 2).padStart(2, "0"));

  const editFaces = [
    { family: '"KV Bodoni", serif', wt: 800, k: 1.06, ls: "-.02em" },
    { family: '"KV Archivo", sans-serif', wt: 900, stretch: "extra-condensed", up: true, k: 1.18, ls: "0" },
    { family: '"KV Tech", sans-serif', wt: 700, k: 0.96, ls: "-.03em" },
  ];
  const wf = (k) => (S.base ? S.base : editFaces[(id + k) % editFaces.length]);
  const items = line.words.map((w, k) => ({ text: w.text, f: wf(k), k: wf(k).k || 1 }));
  const [rw, rh] = room(S, body);
  const sz = fillBox(S, items, rw * 0.92, rh * 0.9, isTall ? 1.55 : 1.95, 1.18, 0.24, 0.14);
  const wrap = S.el("div", "kv-m-mag-words", body);
  const es = line.words.map((w, k) => {
    const f = wf(k);
    const e = S.el("span", "kv-m-mag-w", wrap, say(f, w.text));
    e.style.cssText = `${type(f)}font-size:${px(S, sz * (f.k || 1))};opacity:0.2`;
    return e;
  });
  return {
    say(k, w) {
      es.forEach((e, j) => {
        const cur = j === k, past = j < k;
        e.style.opacity = cur ? "1" : past ? "0.92" : "0.24";
        e.style.background = cur ? S.tone(id + j) : "transparent";
        e.style.color = cur ? "var(--ton)" : "#161412";
        if (cur && !S.jump) S.anim(e, [{ transform: "translateY(.12em) scale(.95)" }, { transform: "none" }], quick(w, 300));
      });
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0, transform: "translateY(4%)" }], 260),
  };
});

/* ---------- scenes ---------- */

const arcade = byLine((S, line, box, id) => {
  const mode = id % 3; // 0: bonus, 1: space shooter, 2: boss alert
  const wrap = S.el("div", `kv-m-arc kv-m-arc-${mode}`, box);
  const crt = S.el("div", "kv-m-crt", wrap);
  const hud = S.el("div", "kv-m-hud", crt);
  const score = S.el("span", "", hud, `1UP ${String((id + 1) * 1200).padStart(6, "0")}`);
  S.el("span", "mid", hud, `${T.stage} ${String((id % 99) + 1).padStart(2, "0")}`);
  const hearts = S.el("span", "hp", hud, "♥♥♥");

  const field = S.el("div", "kv-m-arc-field", crt);
  if (mode === 0) {
    S.el("div", "kv-m-arc-banner", field, T.bonus);
  } else if (mode === 2) {
    S.el("div", "kv-m-hazard top", field);
    S.el("div", "kv-m-hazard bot", field);
    S.el("div", "kv-m-arc-ready", field, T.ready);
  } else {
    const stars = S.el("div", "kv-m-arc-stars", field);
    const starPalette = ["#f4f6ff", "#8be9fd", "#ffd166"];
    for (let s = 0; s < 28; s++) {
      const dot = S.el("i", s % 6 === 0 ? "big" : "", stars);
      dot.style.cssText = `left:${(rnd(id * 11 + s) * 96).toFixed(1)}%;top:${(rnd(s * 7 + id) * 76).toFixed(1)}%;background:${starPalette[s % starPalette.length]}`;
    }
  }
  const f = S.base ? S.base : { family: '"KV Tech", "Courier New", monospace', wt: 700, up: true, ls: ".02em" };
  const [fw, fh] = room(S, field);
  const sz = fillBox(S, line.words.map((w) => ({ text: w.text, f })), fw * 0.9, fh * (mode === 1 ? 0.56 : 0.62), tall(S) ? 1.45 : 1.75, 1.24, 0.3, 0.08);
  const textBox = S.el("div", "kv-m-arc-txt", field);
  textBox.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
  const es = line.words.map((w) => {
    const e = S.el("span", "kv-m-arc-w", textBox, say(f, w.text));
    e.style.opacity = "0";
    return e;
  });

  let ship, laser, popEl;
  if (mode === 1) {
    ship = S.el("div", "kv-m-ship", field);
    ship.innerHTML = '<svg viewBox="0 0 11 9" shape-rendering="crispEdges" aria-hidden="true"><rect x="5" y="0" width="1" height="2" fill="#fff"/><rect x="4" y="2" width="3" height="2" fill="#fff"/><rect x="2" y="4" width="7" height="2" fill="#e6ecf5"/><rect x="0" y="6" width="11" height="2" fill="#d3dce8"/><rect x="5" y="3" width="1" height="2" fill="#4cc9f0"/><rect x="0" y="5" width="1" height="3" fill="#ff595e"/><rect x="10" y="5" width="1" height="3" fill="#ff595e"/><rect x="4" y="8" width="1" height="1" fill="#ffd166"/><rect x="6" y="8" width="1" height="1" fill="#ffd166"/></svg>';
    laser = S.el("i", "kv-m-laser", field);
  }
  const foot = S.el("div", "kv-m-arc-ft", crt);
  S.el("span", "tit", foot, S.song?.title || "ARCADE");
  S.el("span", "coin", foot, T.coin);
  S.el("div", "kv-m-scan", crt);

  return {
    say(k, w) {
      const col = S.tone(id + k);
      score.textContent = `1UP ${String((id + 1) * 1200 + (k + 1) * 500).padStart(6, "0")}`;
      hearts.style.color = mode === 2 ? "#ffbe2e" : "#ff4d6d";
      es.forEach((e, j) => {
        const cur = j === k, past = j < k;
        e.style.opacity = j <= k ? "1" : "0";
        e.style.color = cur ? col : past ? "#f4f2ff" : "#fff";
        e.style.textShadow = `0 3px 0 #000`;
        if (cur && !S.jump) S.anim(e, [{ transform: "scale(1.38) translateY(-.18em)" }, { transform: "none" }], quick(w, 260));
      });
      if (mode === 1 && ship && laser) {
        const leftPct = 18 + (line.words.length < 2 ? 32 : (k / (line.words.length - 1)) * 64);
        ship.style.left = laser.style.left = `${leftPct}%`;
        laser.style.background = col;
        if (!S.jump) S.anim(laser, [{ opacity: 1, transform: "translateX(-50%) scaleY(1.2)" }, { opacity: 0.65, transform: "translateX(-50%) scaleY(1)" }], 220);
      } else if (mode === 0) {
        popEl?.remove();
        popEl = S.el("b", "kv-m-plus", field, "+500");
        popEl.style.cssText = `color:${col};left:${(22 + rnd(id + k) * 56).toFixed(1)}%;top:${(24 + rnd(k * 3) * 16).toFixed(1)}%`;
        if (!S.jump) S.anim(popEl, [{ transform: "translate(-50%,0) scale(.6)", opacity: 1 }, { transform: "translate(-50%,-1.1em) scale(1.15)", opacity: 0 }], 560);
      }
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0 }], 220),
  };
});

const cinema = byLine((S, line, box, id) => {
  const boardMode = id % 2 === 1;
  const wrap = S.el("div", `kv-m-cin ${boardMode ? "marq" : "scr"}`, box);
  S.el("div", "kv-m-curtain l", wrap);
  const center = S.el("div", "kv-m-cin-mid", wrap);
  S.el("div", "kv-m-curtain r", wrap);

  const head = S.el("div", "kv-m-marquee", center);
  S.el("div", "kv-m-bulbs", head);
  S.el("b", "", head, T.now);
  S.el("div", "kv-m-bulbs", head);

  const frame = S.el("div", boardMode ? "kv-m-board" : "kv-m-screen", center);
  if (!boardMode) {
    S.el("div", "kv-m-proj", frame);
    S.el("div", "kv-m-clap", frame, `${T.scene} ${String(id + 1).padStart(2, "0")}`);
  }
  const f = S.base ? S.base : boardMode
    ? { family: '"KV Archivo", sans-serif', wt: 900, stretch: "condensed", up: true, ls: ".02em" }
    : { family: '"KV Bodoni", serif', wt: 800, ls: "-.01em" };
  const [fw, fh] = room(S, frame);
  const sz = fillBox(S, line.words.map((w) => ({ text: w.text, f })), fw * 0.88, fh * (boardMode ? 0.78 : 0.68), tall(S) ? 1.35 : 1.75, 1.36, 0.28, 0.14);
  const wordsBox = S.el("div", "kv-m-cin-txt", frame);
  wordsBox.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
  const es = line.words.map((w) => {
    const e = S.el("span", "kv-m-cin-w", wordsBox, say(f, w.text));
    e.style.opacity = boardMode ? "0.18" : "0";
    return e;
  });
  const foot = S.el("div", "kv-m-cin-ft", center, [S.song?.title, S.song?.artist].filter(Boolean).join("  ·  ") || "CINEMA");

  return {
    say(k, w) {
      const col = S.tone(id + k);
      foot.style.color = "#f6dfb0";
      es.forEach((e, j) => {
        const cur = j === k, past = j < k;
        if (boardMode) {
          e.style.opacity = j <= k ? "1" : "0.16";
          e.style.background = cur ? col : "transparent";
          e.style.color = cur ? "var(--ton)" : "#181018";
        } else {
          e.style.opacity = j <= k ? (cur ? "1" : "0.84") : "0";
          e.style.color = cur ? col : "#faf4e8";
          e.style.textShadow = cur ? `0 0 ${px(S, 0.35)} ${col}` : "0 2px 8px rgba(0,0,0,.7)";
        }
        if (cur && !S.jump) S.anim(e, [{ transform: "translateY(.18em) scale(.92)" }, { transform: "none" }], quick(w, 340));
      });
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0 }], 280),
  };
});

const turntable = byLine((S, line, box, id) => {
  const isTall = tall(S);
  const deck = S.el("div", `kv-m-tt ${isTall ? "tall" : "wide"}`, box);
  const main = S.el("div", "kv-m-tt-main", deck);

  const discWrap = S.el("div", "kv-m-disc-wrap", main);
  const discSize = isTall ? Math.min(S.vw * 0.56, 4.9) : Math.min(S.vh * 0.62, 5.8);
  discWrap.style.cssText = `width:${px(S, discSize)};height:${px(S, discSize)}`;
  const vinyl = S.el("div", "kv-m-vinyl", discWrap);
  S.el("div", "kv-m-strobe", vinyl);
  const label = S.el("div", "kv-m-label", vinyl);
  label.style.background = S.song?.cover ? `center/cover url("${S.song.cover}")` : `radial-gradient(circle, ${S.tone(id + 1)}, ${S.tone(id)} 68%)`;
  S.el("i", "kv-m-hole", label);
  const arm = S.el("div", "kv-m-arm", discWrap);
  arm.innerHTML = `<svg viewBox="0 0 60 150" aria-hidden="true"><circle cx="38" cy="18" r="13" fill="#2e2d2c" stroke="#9ea0a4" stroke-width="2"/><rect x="31" y="2" width="14" height="10" rx="2" fill="#4f4e4c"/><circle cx="38" cy="18" r="5" fill="#d9dbde"/><path d="M38 26 C38 64, 48 80, 32 108 L20 128" fill="none" stroke="#cfd2d6" stroke-width="4.5" stroke-linecap="round"/><path d="M38 26 C38 64, 48 80, 32 108 L20 128" fill="none" stroke="#f5f6f8" stroke-width="1.4" stroke-linecap="round"/><g transform="translate(17,130) rotate(30)"><rect x="-6" y="-5" width="12" height="20" rx="1.5" fill="#181716" stroke="#6d6b68" stroke-width="1"/><rect x="-3" y="10" width="6" height="5" fill="${S.tone(id)}"/></g></svg>`;

  const sleeve = S.el("div", "kv-m-sleeve", main);
  const meta = S.el("div", "kv-m-tt-meta", sleeve);
  S.el("b", "", meta, S.song?.artist || "Hi-Fi");
  S.el("span", "", meta, T.deck);
  const txtArea = S.el("div", "kv-m-tt-body", sleeve);
  const f = S.face(id);
  const [sw, sh] = room(S, txtArea);
  const sz = fillBox(S, line.words.map((w) => ({ text: w.text, f })), sw * 0.9, sh * 0.84, isTall ? 1.4 : 1.55, 1.42, 0.24, 0.28);
  const txt = S.el("div", "kv-m-tt-txt", txtArea);
  txt.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
  const es = line.words.map((w) => {
    const e = S.el("span", "kv-m-tt-w", txt, say(f, w.text));
    e.style.opacity = "0.22";
    return e;
  });
  shrinkToFit(S, txtArea, txt, sz);

  const vu = S.el("div", "kv-m-vu", deck);
  const rows = ["L", "R"].map((ch) => {
    const r = S.el("div", "kv-m-vu-row", vu);
    S.el("small", "", r, ch);
    const leds = Array.from({ length: 16 }, (_, j) => {
      const i = S.el("i", "", r);
      i.style.background = j > 12 ? "#e85d3f" : "#f5a623";
      return i;
    });
    return leds;
  });

  return {
    say(k, w) {
      const pct = line.words.length < 2 ? 0.5 : k / (line.words.length - 1);
      arm.style.transform = `rotate(${(6 + pct * 12).toFixed(1)}deg)`;
      es.forEach((e, j) => {
        const cur = j === k;
        e.style.opacity = j <= k ? "1" : "0.26";
        e.style.background = cur ? S.tone(id + j) : "transparent";
        e.style.color = cur ? "var(--ton)" : "#181614";
        if (cur && !S.jump) S.anim(e, [{ transform: "scale(1.06)" }, { transform: "scale(1)" }], quick(w, 260));
      });
      rows.forEach((leds, ri) => {
        const lit = 8 + Math.floor(rnd(id * 7 + k * 3 + ri * 11) * 8);
        leds.forEach((led, j) => { led.style.opacity = j < lit ? "1" : "0.14"; });
      });
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0 }], 260),
  };
});

const escXml = (s) => String(s || "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
const fmtTime = (sec) => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const cassette3d = (S) => {
  const isTall = tall(S);
  const colors = paletteHex(S);
  const W = 160, H = 104;
  const cw = isTall ? Math.min(S.vw * 0.88, 8.2) : Math.min(S.vw * 0.62, 8.8);
  const ch = cw * (H / W);

  let spinAngle = 0, progress = 0, beat = 0, curLine = -1, clock = 0;
  let lineEs = [];

  const world = space(S, S.root, 12);
  const rig = S.el("div", "kv-m-cas-rig", world);
  rig.style.cssText = `width:${px(S, cw)};height:${px(S, ch)};margin-left:${px(S, -cw / 2)};margin-top:${px(S, -ch * (isTall ? 0.56 : 0.64))}`;

  // 4 matte charcoal extruded depth slices behind the cassette front
  for (let d = 4; d >= 1; d--) {
    const sl = S.el("div", "kv-m-cas-slice", rig);
    sl.style.transform = `translateZ(${px(S, -d * 0.14)})`;
    sl.style.background = d === 4 ? "#0c0b0f" : d === 3 ? "#131218" : "#1c1b22";
  }

  const front = S.el("div", "kv-m-cas-front", rig);
  const pxCanvas = document.createElement("canvas");
  pxCanvas.width = W;
  pxCanvas.height = H;
  pxCanvas.className = "kv-m-cas-px";
  front.append(pxCanvas);
  const pctx = pxCanvas.getContext("2d");

  const paintCas = () => {
    const c = pctx;
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, W, H);
    const accent = colors[0] || "#d95f2c";

    // Authentic 90s TDK/Sony matte charcoal cassette shell
    c.fillStyle = "#27252d";
    c.fillRect(4, 2, W - 8, H - 4);
    c.fillRect(2, 4, W - 4, H - 8);
    c.fillStyle = "#43404e";
    c.fillRect(4, 2, W - 8, 2);
    c.fillRect(2, 4, 2, H - 10);
    c.fillStyle = "#121116";
    c.fillRect(4, H - 4, W - 8, 2);
    c.fillRect(W - 4, 4, 2, H - 8);
    c.fillStyle = "#302d38";
    c.fillRect(6, 6, W - 12, H - 12);
    // Molded grip ridges along top edge
    for (let x = 28; x < W - 28; x += 6) {
      c.fillStyle = "#1b1920";
      c.fillRect(x, 3, 3, 2);
    }

    // Classic warm cream label with tasteful double stripe
    c.fillStyle = "#f2ebdb";
    c.fillRect(12, 10, W - 24, 34);
    c.fillStyle = accent; c.fillRect(12, 10, W - 24, 6);
    c.fillStyle = "#222026"; c.fillRect(12, 16, W - 24, 2);
    c.fillStyle = accent; c.fillRect(12, 41, W - 24, 3);
    c.fillStyle = "#18171b"; c.fillRect(12, 10, W - 24, 1); c.fillRect(12, 43, W - 24, 1);
    // Tiny cassette index marks
    c.fillStyle = "#f2ebdb";
    c.fillRect(16, 12, 2, 2);
    c.fillRect(W - 22, 12, 6, 2);

    // Recessed smoked tape window
    c.fillStyle = "#0e0d12";
    c.fillRect(20, 48, W - 40, 28);
    c.fillStyle = "#4c4957";
    c.fillRect(20, 48, W - 40, 2);
    c.fillRect(20, 74, W - 40, 2);
    c.fillRect(20, 48, 2, 28);
    c.fillRect(W - 22, 48, 2, 28);

    // Magnetic tape ribbon connecting spools
    const lx = 48, rx = W - 48, cy = 62;
    const lRad = Math.round(13 - progress * 4);
    const rRad = Math.round(9 + progress * 4);
    c.fillStyle = "#3f261e";
    c.fillRect(lx, cy + lRad - 2, rx - lx, 2);

    const drawSpool = (cx, rad) => {
      c.fillStyle = "#331e18";
      for (let dy = -rad; dy <= rad; dy += 2) {
        const hw = Math.floor(Math.sqrt(Math.max(0, rad * rad - dy * dy)) / 2) * 2;
        c.fillRect(cx - hw, cy + dy, hw * 2, 2);
      }
      c.fillStyle = "#4f3026";
      for (let dy = -rad + 2; dy <= rad - 2; dy += 4) {
        const hw = Math.max(0, Math.floor(Math.sqrt(Math.max(0, (rad - 2) ** 2 - dy * dy)) / 2) * 2);
        c.fillRect(cx - hw, cy + dy, hw * 2, 1);
      }
      c.fillStyle = "#e8e3d8";
      c.fillRect(cx - 7, cy - 5, 14, 10);
      c.fillRect(cx - 5, cy - 7, 10, 14);
      c.fillStyle = "#19181e";
      for (let t = 0; t < 6; t++) {
        const a = spinAngle + (t * Math.PI) / 3;
        const tx = Math.round(cx + Math.cos(a) * 5) - 1;
        const ty = Math.round(cy + Math.sin(a) * 5) - 1;
        c.fillRect(tx, ty, 2, 2);
      }
      c.fillStyle = "#0b0a0e";
      c.fillRect(cx - 3, cy - 3, 6, 6);
    };
    drawSpool(lx, lRad);
    drawSpool(rx, rRad);

    // Window gauge marks & subtle matte glass reflection
    c.fillStyle = "#d8d1c2";
    for (let x = 68; x <= 92; x += 6) c.fillRect(x, 60, 1, x % 12 === 0 ? 5 : 3);
    c.fillStyle = "rgba(255,255,255,0.08)";
    for (let k = 0; k < 12; k++) c.fillRect(28 + k * 2, 50 + k, 2, 1);

    // Bottom capstan bridge with copper pressure pad & alignment holes
    c.fillStyle = "#1b1a20";
    c.fillRect(30, 82, W - 60, 16);
    c.fillRect(34, 79, W - 68, 3);
    c.fillStyle = "#43404c";
    c.fillRect(34, 79, W - 68, 2);
    c.fillStyle = "#a36c3e";
    c.fillRect(76, 82, 8, 3);
    c.fillStyle = "#09080b";
    c.fillRect(44, 87, 8, 8);
    c.fillRect(W - 52, 87, 8, 8);
    c.fillRect(68, 89, 5, 5);
    c.fillRect(W - 73, 89, 5, 5);

    // 4 matte slotted corner screws
    for (const [sx, sy] of [[8, 8], [W - 14, 8], [8, H - 14], [W - 14, H - 14]]) {
      c.fillStyle = "#6e6a77"; c.fillRect(sx, sy, 6, 6);
      c.fillStyle = "#161519"; c.fillRect(sx + 2, sy + 1, 2, 4); c.fillRect(sx + 1, sy + 2, 4, 2);
      c.fillStyle = "#9e9aa6"; c.fillRect(sx, sy, 2, 2);
    }

    // Subtle amber/red PLAY LED on bottom left
    const ledOn = Math.floor(clock * 2.2) % 2 === 0;
    c.fillStyle = ledOn ? "#d94f3a" : "#4a221c";
    c.fillRect(14, 86, 4, 4);
    c.fillStyle = ledOn ? "#ffb4a2" : "#703229";
    c.fillRect(15, 87, 1, 1);
    // Subtle monochrome peak meter bars bottom right
    for (let b = 0; b < 3; b++) {
      const h = 2 + Math.floor(Math.abs(Math.sin(clock * 4.5 + b * 1.4 + beat * 1.8)) * 7);
      c.fillStyle = b === 2 ? "#d94f3a" : "#d8d0be";
      c.fillRect(W - 26 + b * 4, 94 - h, 3, h);
    }
  };

  paintCas();

  const sticker = S.el("div", "kv-m-cas-label", front);
  const meta = S.el("div", "kv-m-cas-meta", sticker);
  S.el("span", "", meta, T.sideA);
  S.el("span", "", meta, T.pixelTape);
  const txtBox = S.el("div", "kv-m-cas-txt-box", sticker);
  const txtEl = S.el("div", "kv-m-cas-txt", txtBox);

  const pop = S.el("div", "kv-m-cas-pop", rig);
  pop.style.transform = `translate3d(-50%, 0, ${px(S, 0.85)})`;

  S.canvas((ctx, dt, w, h) => {
    clock += dt;
    spinAngle += dt * (2.6 + beat * 2.0);
    beat = Math.max(0, beat - dt * 2.8);
    ctx.imageSmoothingEnabled = false;

    // Clean 16-bit pixel-dithered dark-studio backdrop (zero synthwave laser grid)
    const bandH = Math.max(12, Math.floor(h / 18));
    for (let row = 0; row * bandH < h; row++) {
      const shade = row < 12 ? 0.045 : 0.095;
      ctx.fillStyle = row % 2 === 0 ? `rgba(255,255,255,${shade * 0.35})` : `rgba(0,0,0,${shade})`;
      ctx.fillRect(0, row * bandH, w, bandH);
    }
    paintCas();
  });

  return {
    step(i) {
      const w = S.words[i], line = S.lines[w.line], f = S.face(w.line);
      const localIdx = i - w.first;
      progress = S.words.length > 1 ? i / (S.words.length - 1) : 0.5;
      beat = 1;

      if (w.line !== curLine) {
        curLine = w.line;
        txtEl.replaceChildren();
        txtEl.style.cssText = type(f);
        const [bw, bh] = room(S, txtBox);
        const sz = fillBox(S, line.words.map((x) => ({ text: x.text, f })), bw * 0.94, bh * 0.88, isTall ? 0.62 : 0.78, 1.24, 0.22, 0.18);
        txtEl.style.fontSize = px(S, sz);
        lineEs = line.words.map((lw) => S.el("span", "kv-m-cas-w", txtEl, say(f, lw.text)));
        shrinkToFit(S, txtBox, txtEl, sz);
      }

      lineEs.forEach((el, j) => {
        const cur = j === localIdx;
        el.style.opacity = j <= localIdx ? "1" : "0.28";
        el.style.background = cur ? S.tone(w.line + j) : "transparent";
        el.style.color = cur ? "var(--ton)" : "#19181c";
      });

      const col = S.tone(i);
      const pSz = fit(S, f, w.text, isTall ? 1.05 : 1.12, cw * 0.8);
      pop.textContent = say(f, w.text);
      pop.style.cssText = `transform:translate3d(-50%, 0, ${px(S, 0.85)});${type(f)}font-size:${px(S, pSz)};background:${col};color:var(--ton);box-shadow:6px 6px 0 #09080c`;
      if (!S.jump) {
        S.anim(pop, [
          { transform: `translate3d(-50%, ${px(S, 0.26)}, ${px(S, 0.45)}) scale(.86)` },
          { transform: `translate3d(-50%, 0, ${px(S, 0.85)}) scale(1.04)`, offset: 0.68 },
          { transform: `translate3d(-50%, 0, ${px(S, 0.85)}) scale(1)` },
        ], { duration: quick(w, 320), easing: BACK });
      }

      const ry = (localIdx % 2 ? 1 : -1) * (isTall ? 8 : 11) + Math.sin(w.line * 1.1) * 3;
      const rx = 9 + (w.line % 2) * 3;
      move(S, rig, `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${((localIdx % 2 ? 1 : -1) * 1.2).toFixed(1)}deg)`, quick(w, 500), OUT);
    },
  };
};

const vinylFly = (S) => {
  const isTall = tall(S);
  const colors = paletteHex(S);
  const discSize = isTall ? Math.min(S.vw * 0.9, 8.2) : Math.min(S.vh * 0.84, 8.6);
  const uid = Math.random().toString(36).slice(2, 8);
  const rings = [];

  const world = space(S, S.root, 14);
  const stage = S.el("div", "kv-m-vfly-stage", world);
  stage.style.cssText = `width:${px(S, discSize)};height:${px(S, discSize)};transform:translate(-50%,-50%) rotateX(10deg)`;

  const disc = S.el("div", "kv-m-vfly-disc", stage);
  S.el("div", "kv-m-vfly-deadwax", disc);

  // Crisp silver-etched curved label engraving along outer vinyl groove
  const svgWrap = S.el("div", "kv-m-vfly-svg", disc);
  const grooveLabel = `${[S.song?.artist, S.song?.title].filter(Boolean).join("  ·  ") || "VINYL"}  ·  ${T.vinylRpm}  ·  `;
  svgWrap.innerHTML = `<svg viewBox="0 0 200 200"><defs><path id="kv-vg-${uid}" d="M 100,100 m -84,0 a 84,84 0 1,1 168,0 a 84,84 0 1,1 -168,0"/></defs><text fill="rgba(225,220,210,0.44)" font-size="7.2" font-weight="600" letter-spacing="2.2"><textPath href="#kv-vg-${uid}">${escXml(grooveLabel.repeat(2))}</textPath></text></svg>`;

  const label = S.el("div", "kv-m-vfly-label", disc);
  label.style.background = S.song?.cover ? `center/cover url("${S.song.cover}")` : `linear-gradient(180deg, #ede5d4 0 54%, ${colors[0]} 54% 100%)`;
  if (!S.song?.cover) S.el("b", "kv-m-vfly-rpm", label, "33⅓");
  S.el("i", "kv-m-vfly-hole", label);

  const layer = S.el("div", "kv-m-vfly-layer", S.root);
  let curLine = -1, box = null, es = [];

  S.canvas((ctx, dt, w, h) => {
    const cx = w / 2, cy = h / 2;
    const rimR = (discSize * S.u) * 0.5;
    for (let k = rings.length - 1; k >= 0; k--) {
      const r = rings[k];
      r.life += dt;
      if (r.life >= r.max) { rings.splice(k, 1); continue; }
      const p = r.life / r.max;
      ctx.globalAlpha = (1 - p) * 0.42;
      ctx.strokeStyle = "#e6e0d4";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, rimR * (0.98 + p * 0.24), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  });

  return {
    step(i) {
      const w = S.words[i], line = S.lines[w.line], f = S.face(w.line);
      const localIdx = i - w.first;
      rings.push({ life: 0, max: 0.72 });

      if (w.line !== curLine) {
        if (box) {
          const old = box;
          S.leave(old, [
            { opacity: 1, transform: "translate(-50%,-50%) rotate(0deg) scale(1)" },
            { opacity: 0, transform: "translate(-50%,-50%) rotate(-16deg) scale(.76)" },
          ], 260);
        }
        curLine = w.line;
        box = S.el("div", "kv-m-vfly-words", layer);
        box.style.cssText = `width:${px(S, Math.min(S.vw * 0.88, discSize * 1.15))};max-height:${px(S, discSize * 0.82)};${type(f)}`;
        const sz = fillBox(S, line.words.map((x) => ({ text: x.text, f })), Math.min(S.vw * 0.84, discSize * 1.05), discSize * 0.68, isTall ? 1.55 : 1.9, 1.32, 0.26, 0.22);
        box.style.fontSize = px(S, sz);
        es = line.words.map((lw) => {
          const e = S.el("span", "kv-m-vfly-w", box, say(f, lw.text));
          e.style.opacity = "0";
          return e;
        });
        shrinkToFit(S, layer, box, sz);
      }

      es.forEach((el, j) => {
        const cur = j === localIdx, past = j < localIdx;
        if (j > localIdx) {
          el.style.opacity = "0";
          el.style.background = "transparent";
          return;
        }
        el.style.opacity = "1";
        el.style.color = cur ? "var(--ton)" : "#f7f3eb";
        el.style.background = cur ? S.tone(w.line + j) : "transparent";
        el.style.textShadow = cur ? "none" : "0 3px 16px rgba(0,0,0,.95), 0 0 8px rgba(0,0,0,.9)";
        if (cur && !S.jump) {
          const dir = j % 2 === 0 ? -1 : 1;
          const dy = j % 3 === 0 ? -1.4 : 0.9;
          S.anim(el, [
            { transform: `translate3d(${dir * 4.2}em, ${dy}em, 0) rotate(${dir * 14}deg) scale(1.38)`, opacity: 0 },
            { transform: `translate3d(${-dir * 0.12}em, 0, 0) rotate(${-dir * 1.8}deg) scale(1.04)`, opacity: 1, offset: 0.72 },
            { transform: "translate3d(0,0,0) rotate(0deg) scale(1)", opacity: 1 },
          ], { duration: quick(w, 400), easing: BACK });
        } else if (past && el.style.transform !== "") {
          el.style.transform = "";
        }
      });
    },
  };
};

const emailInbox = (S) => {
  const isTall = tall(S);
  const maxRows = isTall ? 2 : 4;
  const winW = isTall ? Math.min(S.vw * 0.92, 8.6) : Math.min(S.vw * 0.9, 13.8);
  const winH = isTall ? Math.min(S.vh * 0.8, 12.6) : Math.min(S.vh * 0.82, 7.8);

  const win = S.el("div", `kv-m-mail ${isTall ? "tall" : "wide"}`, S.root);
  win.style.cssText = `width:${px(S, winW)};height:${px(S, winH)}`;

  // Real desktop mail toolbar (brushed cool grey, monochrome icons, crisp count badge)
  const bar = S.el("div", "kv-m-mail-bar", win);
  const titleWrap = S.el("div", "kv-m-mail-title", bar);
  const icon = S.el("span", "kv-m-mail-ico", titleWrap);
  icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="1"/><path d="m22 7-10 6L2 7"/></svg>`;
  S.el("b", "", titleWrap, T.inbox);
  const tools = S.el("div", "kv-m-mail-tools", bar);
  tools.innerHTML = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="4"/><path d="M5 8v11h14V8"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 15 9 22 9.5 17 14 18.5 21 12 17.5 5.5 21 7 14 2 9.5 9 9 12 2"/></svg>`,
  ].join("");
  const rightBar = S.el("div", "kv-m-mail-right", bar);
  const badge = S.el("span", "kv-m-mail-badge", rightBar, "1");

  const body = S.el("div", "kv-m-mail-body", win);
  const list = S.el("div", "kv-m-mail-list", body);
  const pane = S.el("div", "kv-m-mail-pane", body);
  const head = S.el("div", "kv-m-mail-head", pane);
  const fromEl = S.el("div", "kv-m-mail-from", head);
  const subjEl = S.el("div", "kv-m-mail-subj", head);
  const msgArea = S.el("div", "kv-m-mail-msg-area", pane);
  const msgEl = S.el("div", "kv-m-mail-msg", msgArea);

  const artist = S.song?.artist || "Live Mail";
  const songTitle = S.song?.title || "Lyrics";
  let curLine = -1, wordEs = [];

  const launchFlyer = (text, col) => {
    const fl = S.el("div", "kv-m-mail-flyer", S.root);
    fl.innerHTML = `<svg class="kv-m-mail-flap" viewBox="0 0 240 84" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,0 120,58 240,0" fill="#ebe4d4" stroke="#c5bda9" stroke-width="1.5"/></svg>`;
    const stamp = S.el("span", "kv-m-mail-stamp", fl);
    stamp.style.background = col;
    const info = S.el("div", "kv-m-mail-fltxt", fl);
    S.el("b", "", info, T.newMail);
    S.el("span", "", info, text);
    S.leave(fl, [
      { transform: "translate(68%, -120%) rotate(-18deg) scale(.64)", opacity: 0.96 },
      { transform: "translate(-22%, -12%) rotate(3deg) scale(1.02)", opacity: 1, offset: 0.68 },
      { transform: "translate(-34%, -16%) rotate(0deg) scale(.84)", opacity: 0 },
    ], 560);
  };

  return {
    step(i) {
      const w = S.words[i], line = S.lines[w.line], f = S.face(w.line);
      const localIdx = i - w.first;
      const col = S.tone(w.line);

      if (w.line !== curLine) {
        curLine = w.line;
        const count = w.line + 1;
        badge.textContent = String(count);
        fromEl.textContent = `${T.from}: ${artist}  ·  ${T.toYou}  ·  #${String(count).padStart(2, "0")}`;
        subjEl.textContent = `${T.subj}: ${songTitle}`;

        list.replaceChildren();
        const start = Math.max(0, w.line - maxRows + 1);
        for (let li = w.line; li >= start; li--) {
          const item = S.lines[li];
          const isNew = li === w.line;
          const rCol = S.tone(li);
          const row = S.el("div", `kv-m-mail-row ${isNew ? "now" : ""}`, list);
          if (isNew) row.style.borderLeftColor = rCol;
          const top = S.el("div", "kv-m-mail-rtop", row);
          const who = S.el("div", "kv-m-mail-who", top);
          if (isNew) {
            const env = S.el("span", "kv-m-mail-renv", who);
            env.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="4" width="20" height="16" rx="1"/><path d="m22 7-10 6L2 7"/></svg>`;
          }
          S.el("b", "", who, artist);
          S.el("small", "", top, fmtTime(item.t));
          const preview = (item.text || item.words?.map((x) => x.text).join(" ") || "").trim();
          S.el("div", "kv-m-mail-rsubj", row, preview);
          if (isNew && !S.jump) {
            S.anim(row, [
              { transform: "translateX(-1.2em) scale(.96)", opacity: 0.25 },
              { transform: "none", opacity: 1 },
            ], { duration: 340, easing: BACK });
          }
        }

        msgEl.replaceChildren();
        msgEl.style.cssText = type(f);
        const [pw, ph] = room(S, msgArea);
        const sz = fillBox(S, line.words.map((x) => ({ text: x.text, f })), pw * 0.94, ph * 0.86, isTall ? 1.45 : 1.7, 1.38, 0.24, 0.24);
        msgEl.style.fontSize = px(S, sz);
        wordEs = line.words.map((lw) => S.el("span", "kv-m-mail-w", msgEl, say(f, lw.text)));
        shrinkToFit(S, msgArea, msgEl, sz);

        if (!S.jump) {
          const preview = (line.text || line.words.map((x) => x.text).join(" ") || "").trim();
          launchFlyer(preview, col);
          S.anim(badge, [{ transform: "scale(1.35)" }, { transform: "scale(1)" }], { duration: 280, easing: BACK });
        }
      }

      wordEs.forEach((el, j) => {
        const cur = j === localIdx;
        const wc = S.tone(w.line + j);
        el.style.opacity = j <= localIdx ? "1" : "0.24";
        el.style.background = cur ? wc : "transparent";
        el.style.color = cur ? "var(--ton)" : "#15171e";
        if (cur && !S.jump) {
          S.anim(el, [
            { transform: "translateX(.65em) scale(.94)", opacity: 0.35 },
            { transform: "none", opacity: 1 },
          ], { duration: quick(w, 270), easing: BACK });
        }
      });
    },
  };
};

const MORE_3D = [
  { id: "3d-tunnel", name: { en: "Tunnel", de: "Tunnel" }, make: tunnel },
  { id: "3d-book", name: { en: "Book", de: "Buch" }, make: book },
  { id: "3d-domino", name: { en: "Domino", de: "Domino" }, make: domino },
  { id: "3d-cassette", name: { en: "Pixel Tape", de: "Pixel-Kassette" }, make: cassette3d },
];
const MORE_WORDS = [
  { id: "prism-split", name: { en: "Prism", de: "Prisma" }, make: prismSplit },
  { id: "neon-sign", name: { en: "Neon sign", de: "Leuchtschrift" }, make: neonSign },
  { id: "fireworks", name: { en: "Fireworks", de: "Feuerwerk" }, make: fireworks },
];
const MORE_LINES = [
  { id: "comic-strip", name: { en: "Comic", de: "Comic" }, make: comicStrip },
  { id: "wave-ribbon", name: { en: "Wave", de: "Welle" }, make: waveRibbon },
  { id: "magazine", name: { en: "Magazine", de: "Magazin" }, make: magazine },
  { id: "vinyl-fly", name: { en: "Vinyl Groove", de: "Schallplatte" }, make: vinylFly },
];
const MORE_SCENES = [
  { id: "arcade", name: { en: "Arcade", de: "Spielhalle" }, make: arcade },
  { id: "cinema", name: { en: "Cinema", de: "Kino" }, make: cinema },
  { id: "turntable", name: { en: "Record player", de: "Plattenspieler" }, make: turntable },
  { id: "email-inbox", name: { en: "Inbox", de: "Posteingang" }, make: emailInbox },
];

return { MORE_3D, MORE_WORDS, MORE_LINES, MORE_SCENES };
})();
/* choreo.js */
const $choreo = (() => {
// Wave analysis, scene choreography and color profiles for Animated Lyrics.
// Uses real audio segments (when provided by the player) and falls back to LRC energy, tempo and structure.
const { LANG } = $texts;

const WAVE_COLORS = {
  sunset: {
    a: "#ff6e40",
    b: "#ffd166",
    c: "#e4b3c8",
    bg: "#16081a",
    fg: "#fff7ef",
    on: "#1f0908",
    t: ["#ff6e40", "#ffd166", "#ff4d94", "#ff9f43", "#c77dff", "#ff5964"],
  },
  ocean: {
    a: "#00e5ff",
    b: "#5ef2b6",
    c: "#9cc7e8",
    bg: "#041122",
    fg: "#f0fbff",
    on: "#041824",
    t: ["#00e5ff", "#5ef2b6", "#3b82f6", "#7df9ff", "#64ffda", "#82b1ff"],
  },
  cyber: {
    a: "#ff2bd6",
    b: "#00f5ff",
    c: "#a9b7ff",
    bg: "#070419",
    fg: "#ffffff",
    on: "#0a0414",
    t: ["#ff2bd6", "#00f5ff", "#ffe600", "#8b5cf6", "#ff5f1f", "#00ff9c"],
  },
};

const SHAPES = {
  calm: {
    name: { en: "Gentle wave", de: "Sanfte Welle" },
    pool: ["3d-book", "starry-sky", "wave-ribbon", "cinema", "turntable", "vinyl-fly", "ride", "marker"],
    profile: {
      a: "#7ec8ff",
      b: "#ffd97d",
      c: "#9fb5d9",
      bg: "#070f21",
      fg: "#f5f7fc",
      on: "#091426",
      ton: "#0b1322",
      t: ["#7ec8ff", "#ffd97d", "#80edda", "#c3a6ff", "#ffb5a7", "#64b5f6"],
      many: false,
    },
  },
  groove: {
    name: { en: "Groove wave", de: "Groove-Welle" },
    pool: ["turntable", "vinyl-fly", "3d-cassette", "3d-carousel", "3d-drum", "3d-globe", "orbit", "bubbles", "accordion", "focus", "magazine", "old-pc", "kinetic-ui"],
    profile: {
      a: "#ff6e40",
      b: "#ffd166",
      c: "#d8b4cc",
      bg: "#150918",
      fg: "#fff8f0",
      on: "#1b0907",
      ton: "#160a0d",
      t: ["#ff6e40", "#ffd166", "#ff4d94", "#3de0b8", "#b388ff", "#ff9e40"],
      many: true,
    },
  },
  build: {
    name: { en: "Rising wave", de: "Steigende Welle" },
    pool: ["3d-helix", "3d-crawl", "3d-domino", "3d-split-flap", "email-inbox", "vinyl-fly", "flaps", "slope", "frames", "poster", "search-box"],
    profile: {
      a: "#2ef2b8",
      b: "#00d4ff",
      c: "#9ccbe0",
      bg: "#05141c",
      fg: "#f2fffb",
      on: "#041914",
      ton: "#04161a",
      t: ["#2ef2b8", "#00d4ff", "#a3ff12", "#66b2ff", "#c084fc", "#ffe066"],
      many: true,
    },
  },
  peak: {
    name: { en: "Peak wave", de: "Spitzen-Welle" },
    pool: ["3d-tunnel", "3d-flight", "3d-block", "3d-cube", "3d-shatter", "fireworks", "prism-split", "speed", "comic-strip", "arcade", "neon-sign", "kick"],
    profile: {
      a: "#ff2bd6",
      b: "#00f5ff",
      c: "#bcb4ff",
      bg: "#090418",
      fg: "#ffffff",
      on: "#0b0416",
      ton: "#0b0416",
      t: ["#ff2bd6", "#00f5ff", "#ffe600", "#ff5e1a", "#39ff14", "#8b5cf6"],
      many: true,
    },
  },
  punch: {
    name: { en: "Punch wave", de: "Stakkato-Welle" },
    pool: ["3d-fold", "3d-room", "3d-cassette", "comic-strip", "arcade", "stamp", "sticker", "tiles", "bend", "outlines", "relief", "twist"],
    profile: {
      a: "#ffbe0b",
      b: "#ff006e",
      c: "#b8c0ff",
      bg: "#12061c",
      fg: "#fffdf7",
      on: "#140804",
      ton: "#120710",
      t: ["#ffbe0b", "#ff006e", "#3a86ff", "#06d6a0", "#fb5607", "#c77dff"],
      many: true,
    },
  },
  story: {
    name: { en: "Story wave", de: "Szenen-Welle" },
    pool: ["old-pc", "kinetic-ui", "email-inbox", "cinema", "magazine", "3d-book", "newspaper", "title-cards", "marker"],
    profile: {
      a: "#ffb703",
      b: "#fb8500",
      c: "#c8b6a6",
      bg: "#130d16",
      fg: "#faf4ea",
      on: "#1c0e04",
      ton: "#140c08",
      t: ["#ffb703", "#ff5d8f", "#2ec4b6", "#8ecae6", "#c77dff", "#fb8500"],
      many: false,
    },
  },
};

const CALM_HINTS = /\b(night|moon|sleep|soft|quiet|slow|rain|snow|dream|blue|nacht|mond|regen|schnee|traum|ruhig|leise|still|schlaf|himmel)\b/i;
const PEAK_HINTS = /\b(fire|burn|dance|party|run|jump|electric|power|star|stars|scream|shout|boom|go|feuer|brennt|tanzen|tanz|rennen|lauf|licht|kraft|sterne|laut|bang|wild)\b/i;

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const normText = (s) => (s || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const syllables = (w) => Math.max(1, (w.toLowerCase().match(/[aeiouyäöüàâéèêëïîôûùаеёиоуыэюя]+/g) || []).length);

function shapeName(key) {
  const entry = SHAPES[key]?.name;
  return (entry && (entry[LANG] ?? entry.en)) || key;
}

function classifyShape({ energy, tempo, flux, trend, isChorus, gapBefore, calmHit, peakHit, idx }) {
  if (flux > 0.56 || (tempo > 0.72 && energy > 0.62)) return "punch";
  if (energy > 0.7 || (isChorus && energy > 0.58) || (peakHit && energy > 0.52)) return "peak";
  if (trend > 0.14 && energy > 0.36) return "build";
  if (gapBefore >= 2.4 && energy < 0.56) return "story";
  if (energy < 0.36 || (calmHit && energy < 0.5)) return "calm";
  if (idx > 0 && idx % 5 === 4 && flux < 0.42) return "story";
  return "groove";
}

function analyzeAudio(audio, lines, totalDur) {
  const segs = audio?.segments;
  if (!Array.isArray(segs) || !segs.length) return null;
  const louds = segs.map((s) => (typeof s.loudness_max === "number" ? s.loudness_max : -24));
  const lo = Math.min(...louds);
  const hi = Math.max(lo + 6, ...louds);
  const norm = (v) => clamp01((v - lo) / (hi - lo));

  const binCount = 48;
  const bins = Array.from({ length: binCount }, (_, b) => {
    const t0 = (b / binCount) * totalDur;
    const t1 = ((b + 1) / binCount) * totalDur;
    let sum = 0, flux = 0, n = 0, prev = null;
    for (const s of segs) {
      const st = s.start || 0;
      if (st < t0 || st >= t1) continue;
      const e = norm(typeof s.loudness_max === "number" ? s.loudness_max : lo);
      sum += e;
      if (prev !== null) flux += Math.abs(e - prev);
      prev = e;
      n++;
    }
    const e = n ? sum / n : 0.25;
    return { e, flux: n > 1 ? clamp01((flux / (n - 1)) * 2.4) : 0 };
  });

  const sections = Array.isArray(audio.sections) ? audio.sections.map((s) => s.start || 0) : [];
  const lineMetrics = lines.map((line) => {
    const t0 = line.t, t1 = Math.max(t0 + 0.3, line.end);
    let sum = 0, flux = 0, n = 0, prev = null;
    for (const s of segs) {
      const st = s.start || 0;
      if (st < t0 || st > t1) continue;
      const e = norm(typeof s.loudness_max === "number" ? s.loudness_max : lo);
      sum += e;
      if (prev !== null) flux += Math.abs(e - prev);
      prev = e;
      n++;
    }
    return {
      energy: n ? sum / n : null,
      flux: n > 1 ? clamp01((flux / (n - 1)) * 2.4) : null,
    };
  });
  return { bins, lineMetrics, sections, bpm: audio.track?.tempo || 0 };
}

/**
 * Analyses the song's energy wave and builds a coherent sequence of scenes and color profiles.
 */
function createDirector({ lines = [], duration = 0, styles = [], audio = null, songParts = null } = {}) {
  const byId = new Map(styles.map((s) => [s.id, s]));
  const totalDur = Math.max(duration || 0, lines.at(-1)?.end || 1, 1);
  const real = analyzeAudio(audio, lines, totalDur);
  const source = real ? "audio" : songParts?.length ? "parts" : "lyrics";
  const partOf = (t) => (Array.isArray(songParts) ? songParts.find((p) => t >= p.time - 0.3 && t < p.time + Math.max(0.5, p.duration || 8)) : null);
  const partShape = (name) => {
    const n = (name || "").toLowerCase();
    if (!n) return null;
    if (/intro|outro/.test(n)) return "calm";
    if (/pre.?chorus|build|rise/.test(n)) return "build";
    if (/chorus|hook|drop|refrain/.test(n)) return "peak";
    if (/bridge|break/.test(n)) return "story";
    if (/verse|strophe/.test(n)) return "groove";
    return null;
  };

  // Count repeated lines to spot choruses/hooks
  const repeats = new Map();
  for (const l of lines) {
    const k = normText(l.text);
    if (k.length > 3) repeats.set(k, (repeats.get(k) || 0) + 1);
  }

  // Per-line raw tempo (syllables / second)
  const rawTempo = lines.map((l) => {
    const dur = Math.max(0.4, l.end - l.t);
    const syl = l.words.reduce((a, w) => a + syllables(w.text), 0);
    return syl / dur;
  });
  const maxTempo = Math.max(1.5, ...rawTempo);

  const lineInfo = lines.map((l, i) => {
    const prev = lines[i - 1];
    const gapBefore = prev ? Math.max(0, l.t - prev.end) : 0;
    const tempo = clamp01(rawTempo[i] / maxTempo);
    const isChorus = (repeats.get(normText(l.text)) || 0) >= 2;
    const bang = /[!?]/.test(l.text);
    const avgLen = l.words.reduce((a, w) => a + w.text.length, 0) / Math.max(1, l.words.length);
    const staccato = clamp01((l.words.length <= 4 ? 0.35 : 0) + (bang ? 0.45 : 0) + (avgLen < 4.5 ? 0.25 : 0));
    const calmHit = CALM_HINTS.test(l.text);
    const peakHit = PEAK_HINTS.test(l.text);

    // Lyric-based wave energy when real audio data is unavailable
    const lyricEnergy = clamp01(
      0.22 +
      tempo * 0.38 +
      (isChorus ? 0.22 : 0) +
      (bang ? 0.16 : 0) +
      (peakHit ? 0.14 : 0) -
      (calmHit ? 0.16 : 0) -
      (gapBefore >= 2.2 ? 0.08 : 0)
    );
    const r = real?.lineMetrics[i];
    const energy = r?.energy !== null && r?.energy !== undefined ? clamp01(r.energy * 0.8 + lyricEnergy * 0.2) : lyricEnergy;
    const flux = r?.flux !== null && r?.flux !== undefined ? clamp01(r.flux * 0.75 + staccato * 0.25) : staccato;
    return { t: l.t, end: l.end, energy, tempo, flux, isChorus, gapBefore, calmHit, peakHit, bang };
  });

  // Compute energy trend and shape per line
  lineInfo.forEach((info, i) => {
    const prevE = i > 0 ? lineInfo[i - 1].energy : info.energy;
    info.trend = info.energy - prevE;
    const part = partOf(info.t);
    info.partName = part?.name || "";
    info.shape = partShape(info.partName) || classifyShape({ ...info, idx: i });
  });

  // Group lines into musical acts
  const acts = [];
  let start = 0;
  const hitSection = (t0, t1) => real?.sections.some((s) => s > t0 + 0.3 && s <= t1 + 0.2);
  const hitPart = (p0, p1) => p0?.partName !== p1?.partName && (p0?.partName || p1?.partName);
  for (let i = 1; i <= lines.length; i++) {
    const prev = lineInfo[i - 1];
    const cur = lineInfo[i];
    const len = i - start;
    const cut =
      i === lines.length ||
      len >= 5 ||
      (len >= 2 && cur.shape !== prev.shape && Math.abs(cur.energy - prev.energy) >= 0.18) ||
      cur.gapBefore >= 2.4 ||
      cur.isChorus !== prev.isChorus ||
      hitPart(prev, cur) ||
      hitSection(prev.t, cur.t);
    if (!cut) continue;

    // Dominant wave shape of the act
    const counts = {};
    let eSum = 0;
    for (let j = start; j < i; j++) {
      counts[lineInfo[j].shape] = (counts[lineInfo[j].shape] || 0) + 1;
      eSum += lineInfo[j].energy;
    }
    const shape = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "groove";
    acts.push({ from: start, to: i - 1, shape, energy: eSum / Math.max(1, i - start) });
    start = i;
  }

  // Pick a cohesive, non-repeating sequence of styles matching each act's wave shape
  const used = new Set();
  let lastGroup = "";
  const pickStyle = (shapeKey, actIdx, allowedIds = null) => {
    const allow = allowedIds ? new Set(allowedIds) : null;
    const pool = (SHAPES[shapeKey]?.pool || [])
      .filter((id) => byId.has(id) && (!allow || allow.has(id)))
      .map((id) => byId.get(id));
    const fallback = styles.filter((s) => !allow || allow.has(s.id));
    const candidates = pool.length ? pool : fallback;
    if (!candidates.length) return styles[0];
    const fresh = candidates.filter((s) => !used.has(s.id));
    const base = fresh.length ? fresh : candidates;
    const varied = base.filter((s) => !lastGroup || s.group !== lastGroup);
    const list = varied.length ? varied : base;
    const chosen = list[(actIdx * 3 + Math.floor(Math.random() * list.length)) % list.length];
    used.add(chosen.id);
    if (used.size >= styles.length) used.clear();
    lastGroup = chosen.group || "";
    return chosen;
  };

  // Annotate each act with its scene, label and color profile
  acts.forEach((act, idx) => {
    const def = SHAPES[act.shape] || SHAPES.groove;
    act.index = idx;
    act.label = shapeName(act.shape);
    act.profile = def.profile;
    act.color = def.profile.a;
    act.style = pickStyle(act.shape, idx);
  });

  // Build 48 normalized waveform bins for the HUD bar
  const binCount = 48;
  const bins = Array.from({ length: binCount }, (_, b) => {
    const t = ((b + 0.5) / binCount) * totalDur;
    const li = Math.max(0, lines.findIndex((l) => t >= l.t && t <= l.end));
    const act = acts.find((a) => li >= a.from && li <= a.to) || acts[0];
    const baseE = real?.bins[b]?.e ?? lineInfo[li]?.energy ?? 0.35;
    const waveMod = 0.88 + 0.12 * Math.sin(b * 0.72 + baseE * 5);
    return {
      e: clamp01(0.16 + baseE * 0.84 * waveMod),
      shape: act?.shape || "groove",
      color: act?.color || WAVE_COLORS.ocean.a,
    };
  });

  const groupCache = new Map();
  const findAct = (lineIdx) => {
    if (!acts.length) {
      const def = SHAPES.groove;
      return { index: 0, from: 0, to: 0, shape: "groove", label: shapeName("groove"), energy: 0.5, profile: def.profile, color: def.profile.a, style: styles[0] };
    }
    return acts.find((a) => lineIdx >= a.from && lineIdx <= a.to) || acts[Math.min(acts.length - 1, Math.max(0, lineIdx < 0 ? 0 : acts.length - 1))];
  };

  return {
    source,
    bins,
    acts,
    bpm: real?.bpm || 0,
    at(lineIdx) {
      const act = findAct(lineIdx);
      return { ...act, totalActs: Math.max(1, acts.length) };
    },
    pickFor(lineIdx, allowedIds) {
      const act = findAct(lineIdx);
      const key = `${act.index}:${allowedIds.join(",")}`;
      if (!groupCache.has(key)) groupCache.set(key, pickStyle(act.shape, act.index, allowedIds));
      return { ...act, style: groupCache.get(key), totalActs: Math.max(1, acts.length) };
    },
  };
}

return { WAVE_COLORS, createDirector };
})();
/* app.js */
const $app = (() => {
// Animated lyrics: keeps time, draws the page around the styles and holds the settings.
// Where the song comes from is up to the player it is given, see main.js.
const { icon } = $icons;
const { qrSvg } = $qr;
const { fonts, STYLES: PLAIN } = $styles;
const { DEEP } = $styles_3d;
const { PC } = $styles_pc;
const { KINETIC } = $styles_kinetic;
const { MORE_3D, MORE_LINES, MORE_SCENES, MORE_WORDS } = $styles_more;
const { WAVE_COLORS, createDirector } = $choreo;
const { LANG, T } = $texts;

const OUT = "cubic-bezier(.16,1,.3,1)";
const LEAD = 0.12; // animations start a touch early so they land on the word
const prefs = { style: "auto", color: "cover", font: "mix", offset: 0 };

const name = (x) => x.name[LANG] ?? x.name;

// which of the plain styles show single words and which whole lines; the others are scenes
const WORDS = ["stack", "symbols", "frames", "roller", "sticker", "kick", "outlines", "relief", "bubbles", "speed", "lens", "lens-symbols", "twist", "orbit"];
const LINES = ["focus", "stamp", "accordion", "flaps", "slope", "ride", "poster", "tiles", "bend", "ticker"];
const GROUPS = [
  { id: "3d", name: "3D", styles: [...DEEP, ...MORE_3D].map((s) => ({ ...s, deep: true })) },
  { id: "words", name: { en: "Single words", de: "Einzelne Wörter" }, styles: [...PLAIN.filter((s) => WORDS.includes(s.id)), ...MORE_WORDS] },
  { id: "lines", name: { en: "Whole lines", de: "Ganze Zeilen" }, styles: [...PLAIN.filter((s) => LINES.includes(s.id)), ...MORE_LINES] },
  { id: "scenes", name: { en: "Scenes", de: "Szenen" }, styles: [...PC, ...KINETIC, ...MORE_SCENES, ...PLAIN.filter((s) => !WORDS.includes(s.id) && !LINES.includes(s.id))] },
];
const STYLES = GROUPS.flatMap((g) => g.styles.map((s) => ({ ...s, group: g.id })));
// "auto" and "wave" mix all styles by wave shape, "auto-<group>" only those of one group
const isAuto = () => prefs.style === "auto" || prefs.style === "wave" || prefs.style.startsWith("auto-");
const groupOf = (id) => GROUPS.find((g) => id === `auto-${g.id}` || g.styles.some((s) => s.id === id));

// "mix": the 3D styles take another one for every line, the others keep their own
const FACES = [
  { id: "round", name: { en: "Round", de: "Rund" }, family: '"KV Outfit", sans-serif', wt: 800 },
  { id: "poster", name: { en: "Poster", de: "Plakat" }, family: '"KV Archivo", sans-serif', wt: 900, stretch: "extra-condensed", up: true, k: 1.25, ls: "0" },
  { id: "retro", name: "Retro", family: '"Cooper Black", "Bookman Old Style", "URW Bookman", Rockwell, Georgia, serif', wt: 700 },
  { id: "wide", name: { en: "Wide", de: "Breit" }, family: '"KV Archivo", sans-serif', wt: 900, stretch: "expanded", k: 0.92 },
  { id: "handwriting", name: { en: "Handwriting", de: "Schreibschrift" }, family: '"Segoe Script", "Snell Roundhand", "Brush Script MT", Z003, cursive', wt: 700, ls: "0" },
  { id: "tech", name: { en: "Tech", de: "Technik" }, family: '"KV Tech", sans-serif', wt: 700, up: true },
  { id: "elegant", name: { en: "Elegant", de: "Edel" }, family: '"KV Bodoni", serif', wt: 800, k: 1.08 },
  { id: "typewriter", name: { en: "Typewriter", de: "Schreibmaschine" }, family: '"Courier New", "Nimbus Mono PS", monospace', wt: 700, ls: "-.06em" },
];

/* ---------- lyrics ---------- */

const syllables = (w) => Math.max(1, (w.toLowerCase().match(/[aeiouyäöüàâéèêëïîôûùаеёиоуыэюя]+/g) || []).length);

function parseLyrics(lrc, duration = 0) {
  const raw = [];
  for (const row of (lrc || "").split("\n")) {
    const m = row.match(/^\s*\[(\d+):(\d+(?:[.:]\d+)?)\]\s*(.*)$/);
    if (m) raw.push({ t: +m[1] * 60 + parseFloat(m[2].replace(":", ".")), text: m[3].replace(/[♪♫]/g, " ").replace(/\s+/g, " ").trim() });
  }
  raw.sort((a, b) => a.t - b.t);
  const rows = [];
  for (const r of raw) {
    const last = rows.at(-1);
    if (last && r.t - last.t < 0.15) last.text = `${last.text} ${r.text}`.trim();
    else rows.push(r);
  }
  const lines = [];
  const words = [];
  rows.forEach((r, i) => {
    if (!r.text) return;
    const end = rows[i + 1]?.t ?? Math.max(r.t + 5, Math.min(duration || 0, r.t + 8));
    const toks = r.text.split(" ");
    const w = toks.map((x) => syllables(x) + (/[,.!?;:]$/.test(x) ? 0.6 : 0) + 0.25);
    const sum = w.reduce((a, b) => a + b, 0);
    // LRC only times whole lines: spread the words by syllables, long lines get a pause at the end
    const sing = Math.min((end - r.t) * 0.92, sum * 0.42 + 0.3);
    let acc = 0;
    const timed = toks.map((x, k) => {
      const t = r.t + (sing * acc) / sum;
      acc += w[k];
      return { text: x, t };
    });
    // Long lines become two or three phrases, broken after a comma where possible.
    const parts = Math.ceil(toks.length / 7);
    let from = 0;
    for (let p = 1; p <= parts; p++) {
      let to = p === parts ? toks.length : Math.round((toks.length * p) / parts);
      if (p < parts) for (const o of [0, -1, 1, -2]) if (to + o - from > 1 && /[,.!?;:)]$/.test(toks[to + o - 1])) { to += o; break; }
      const set = timed.slice(from, to);
      if (!set.length) continue;
      const li = lines.length;
      const first = words.length;
      set.forEach((x, k) => words.push({ ...x, line: li, k, n: set.length, first, i: first + k }));
      lines.push({ t: set[0].t, end: timed[to]?.t ?? Math.min(end, r.t + sing + 2.5), text: set.map((x) => x.text).join(" "), words: words.slice(first) });
      from = to;
    }
  });
  words.forEach((x, i) => (x.dur = Math.max(0.12, Math.min(lines[x.line].end, words[i + 1]?.t ?? 1e9) - x.t)));
  return { lines, words };
}

function parseWordLines(wordLines, duration = 0) {
  const sortedRows = (wordLines || []).slice().sort((a, b) => (a.t || 0) - (b.t || 0));
  const lines = [];
  const words = [];
  sortedRows.forEach((row, idx) => {
    const timed = (row.words || []).filter((w) => w.text?.trim()).slice().sort((a, b) => (a.t || 0) - (b.t || 0));
    if (!timed.length) return;
    const nextStart = sortedRows[idx + 1]?.t ?? Math.max(row.end || row.t + 5, duration || 0);
    const parts = Math.ceil(timed.length / 7);
    let from = 0;
    for (let p = 1; p <= parts; p++) {
      let to = p === parts ? timed.length : Math.round((timed.length * p) / parts);
      if (p < parts) for (const o of [0, -1, 1, -2]) if (to + o - from > 1 && /[,.!?;:)]$/.test(timed[to + o - 1].text)) { to += o; break; }
      const set = timed.slice(from, to);
      if (!set.length) continue;
      const li = lines.length;
      const first = words.length;
      set.forEach((x, k) => {
        const prev = words.at(-1);
        const safeT = Math.max(0, prev && (x.t || 0) < prev.t ? prev.t : (x.t || 0));
        words.push({ text: x.text, t: safeT, end: Math.max(safeT + 0.08, x.end || safeT + 0.25), line: li, k, n: set.length, first, i: first + k });
      });
      const lastWord = words.at(-1);
      const lineStart = words[first].t;
      const end = timed[to]?.t ?? Math.min(Math.max(row.end || lastWord.end, lastWord.t + 0.4), Math.max(lineStart + 0.3, nextStart));
      lines.push({ t: lineStart, end: Math.max(lineStart + 0.3, end), text: set.map((x) => x.text).join(" "), words: words.slice(first) });
      from = to;
    }
  });
  words.forEach((x, i) => {
    const nextT = Math.min(lines[x.line].end, words[i + 1]?.t ?? 1e9);
    const rawEnd = x.end && x.end > x.t ? Math.min(x.end, nextT) : nextT;
    x.dur = Math.max(0.12, rawEnd - x.t);
  });
  return { lines, words };
}

/* ---------- small helpers handed to the styles ---------- */

const ICONS = [
  [/^(star|stars|stern|sterne|sternen)$/, "star"], [/^(love|heart|hearts|liebe|liebst|lieb|herz|herzen)$/, "heart"],
  [/^(rain|raining|regen)$/, "weather-pouring"], [/^(sun|sunshine|sonne|sommer|summer)$/, "white-balance-sunny"],
  [/^(moon|night|tonight|mond|nacht|nights|nächte)$/, "moon-waning-crescent"], [/^(fire|burn|burning|feuer|brennt|brennen|flame|flames)$/, "fire"],
  [/^(music|song|songs|musik|lied|lieder|sing|singing|singen|melody)$/, "music"], [/^(eye|eyes|auge|augen|see|sehen|look)$/, "eye"],
  [/^(city|town|street|streets|stadt|straße|straßen)$/, "city"], [/^(home|house|haus|zuhause|heim)$/, "home"],
  [/^(dance|dancing|tanzen|tanz|tanzt|party|disco)$/, "dance-ballroom"], [/^(money|geld|cash|gold)$/, "cash"],
  [/^(car|drive|driving|auto|fahren)$/, "car-sports"], [/^(phone|call|telefon|ruf)$/, "phone"],
  [/^(sky|cloud|clouds|himmel|wolken|wolke)$/, "cloud"], [/^(water|sea|ocean|river|wasser|meer|see|wave|waves)$/, "waves"],
  [/^(world|earth|welt|erde)$/, "earth"], [/^(time|clock|zeit|uhr)$/, "clock-outline"],
  [/^(light|lights|licht|lichter|electric|power)$/, "flash"], [/^(fly|flying|fliegen|flieg|wings|flügel)$/, "bird"],
  [/^(king|queen|könig|königin|crown)$/, "crown"], [/^(flower|flowers|rose|roses|blume|blumen|rosen)$/, "flower"],
  [/^(snow|cold|winter|schnee|kalt|ice|eis)$/, "snowflake"], [/^(cry|tears|crying|tränen|weinen)$/, "water"],
  [/^(run|running|laufen|lauf|renn)$/, "run-fast"], [/^(drink|wine|wein|beer|bier|champagne)$/, "glass-wine"],
  [/^(angel|engel|heaven)$/, "cloud"], [/^(baby|kiss|kissing|kuss|küss)$/, "heart"],
];
const bare = (t) => t.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

const ruler = document.createElement("canvas").getContext("2d");
function measure(text, wt = 800, family = "KV Outfit", stretch = "normal") {
  ruler.font = `${wt} 100px ${fonts(family)}`;
  if ("fontStretch" in ruler) ruler.fontStretch = stretch;
  return Math.max(0.2, ruler.measureText(text).width / 100);
}

class Scene {
  constructor(app, style) {
    this.app = app;
    this.deep = !!style.deep;
    this.base = FACES.find((f) => f.id === prefs.font);
    this.words = app.words;
    this.lines = app.lines;
    this.song = app.song;
    this.jump = true;
    this.root = this.el("div", "kv-root", app.stage);
    if (this.deep) this.root.classList.add("kv-deep");
    else if (this.base) this.root.style.cssText = `font-family:${this.base.family};font-stretch:${this.base.stretch || "normal"}`;
    this.resize();
    this.timers = new Set();
    this.api = style.make(this);
  }
  resize() {
    this.W = this.app.stage.clientWidth;
    this.H = this.app.stage.clientHeight;
    this.u = Math.max(this.H / 9 < this.W / 16 ? this.H / 9 : this.W / 16, Math.min(this.W / 9, this.H / 12));
    this.vw = this.W / this.u;
    this.vh = this.H / this.u;
    this.mw = this.vw * 0.88;
    this.root.style.fontSize = `${this.u}px`; // 1em = 1 unit at root level
  }
  step(i, jump) {
    this.jump = jump;
    this.root.classList.toggle("kv-jump", jump);
    if (this.app.many && !this.deep) {
      const l = this.words[i].line;
      for (const [k, v] of [["--a", this.tone(l)], ["--b", this.tone(l + 1)], ["--c", `color-mix(in srgb, ${this.tone(l + 3)} 60%, var(--fg))`]]) this.root.style.setProperty(k, v);
    }
    this.api.step(i);
    if (jump) {
      this.root.offsetWidth;
      this.root.classList.remove("kv-jump");
    }
  }
  close() {
    this.root.classList.add("kv-gone");
    setTimeout(() => {
      this.timers.forEach(clearTimeout);
      cancelAnimationFrame(this.raf);
      this.api?.destroy?.();
      this.root.remove();
    }, 380);
  }
  el(tag, cls, parent, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    parent?.append(e);
    return e;
  }
  later(fn, ms) {
    if (this.jump) return void fn();
    const id = setTimeout(() => (this.timers.delete(id), fn()), ms);
    this.timers.add(id);
  }
  // one of the six colors, counted on and on
  tone(n) {
    return `var(--t${((n % 6) + 6) % 6})`;
  }
  // the typeface of a line
  face(n) {
    return this.base || FACES[(n + this.app.dice) % FACES.length];
  }
  // for boards and boxes: only the typefaces that stay legible in capitals
  plain(n) {
    return [FACES[0], FACES[1], FACES[5], FACES[7]][(n + this.app.dice) % 4];
  }
  // font size in units so that the text stays inside `max` units
  fs(text, size, { wt = 800, family = this.base?.family, stretch = this.base?.stretch, max = this.mw } = {}) {
    return Math.min(size, max / measure(text, wt, family, stretch));
  }
  // absolutely placed word; e.t is the inner element that carries the text
  word(w, { size = 2.4, wt = 800, up = false, icon = false, letters = false, max = this.mw, family = this.base?.family, stretch = this.base?.stretch } = {}) {
    const text = up ? w.text.toUpperCase() : w.text;
    const ic = icon && this.icon(w);
    const e = this.el("div", "kv-w");
    e.size = this.fs(text, size, { wt, family, stretch, max: ic ? max * 0.72 : max });
    e.style.fontSize = `${e.size * this.u}px`;
    e.style.fontWeight = wt;
    if (family) e.style.fontFamily = fonts(family);
    if (stretch) e.style.fontStretch = stretch;
    e.t = this.el("span", "kv-t", e, letters ? null : text);
    e.wide = measure(text, wt, family, stretch) * e.size;
    if (letters) this.split(e.t, text);
    if (ic) e.t[w.i % 2 ? "append" : "prepend"](ic);
    return e;
  }
  split(parent, text) {
    parent.ls = [...text].map((c) => this.el("span", "kv-l", parent, c));
    return parent.ls;
  }
  icon(w) {
    const hit = ICONS.find(([re]) => re.test(bare(w.text)));
    if (!hit) return null;
    return icon(hit[1], "kv-ico");
  }
  pose(e, p, ms = 450, ease = OUT, delay = 0) {
    const q = { x: 0, y: 0, z: 0, r: 0, rx: 0, ry: 0, k: 0, s: 1, sx: 1, sy: 1, o: 1, b: 0, ...p };
    e._p = p;
    const u = this.u;
    e.style.transition = !ms || this.jump ? "none" : `transform ${ms}ms ${ease} ${delay}ms, opacity ${ms * 0.5}ms ease ${delay}ms, filter ${ms}ms ease ${delay}ms, color ${ms}ms ease ${delay}ms`;
    e.style.transform = `translate(-50%,-50%) translate3d(${q.x * u}px,${q.y * u}px,${q.z * u}px) rotate(${q.r}deg) rotateX(${q.rx}deg) rotateY(${q.ry}deg) skewX(${q.k}deg) scale(${q.s * q.sx},${q.s * q.sy})`;
    e.style.opacity = q.o;
    e.style.filter = q.b ? `blur(${q.b * u}px)` : "none";
    if (p.c) e.style.color = `var(${p.c})`;
  }
  enter(e, from, to, ms, ease, delay) {
    this.pose(e, { ...to, ...from }, 0);
    e.offsetWidth;
    this.pose(e, to, ms, ease, delay);
  }
  anim(e, frames, opts) {
    const a = e.animate(frames, { duration: 450, easing: OUT, fill: "both", ...(typeof opts === "number" ? { duration: opts } : opts) });
    if (this.jump && a.effect.getComputedTiming().iterations !== Infinity) a.finish();
    return a;
  }
  // scale and move a free-size layer so that `focus` sits in the middle of the stage
  camera(cam, focus, { max = 1, fw = 0.86, fh = 0.8, r = 0, ms = 700, ease = OUT, dx = 0, dy = 0 } = {}) {
    const boxes = [].concat(focus);
    let l = 1e9, t = 1e9, rr = -1e9, b = -1e9;
    for (const n of boxes) {
      let x = 0, y = 0, m = n;
      while (m && m !== cam) { x += m.offsetLeft; y += m.offsetTop; m = m.offsetParent; }
      l = Math.min(l, x); t = Math.min(t, y);
      rr = Math.max(rr, x + n.offsetWidth); b = Math.max(b, y + n.offsetHeight);
    }
    const s = Math.min(max, (this.W * fw) / (rr - l), (this.H * fh) / (b - t));
    cam.style.transition = this.jump ? "none" : `transform ${ms}ms ${ease}, opacity 350ms ease, filter ${ms}ms ease`;
    cam.style.transform = `translate(${this.W / 2 + dx * this.u}px,${this.H / 2 + dy * this.u}px) rotate(${r}deg) scale(${s}) translate(${-(l + rr) / 2}px,${-(t + b) / 2}px)`;
  }
  leave(e, frames = [{ opacity: 1 }, { opacity: 0, filter: `blur(${this.u * 0.15}px)` }], ms = 320) {
    this.anim(e, frames, { duration: ms, easing: "ease-in", fill: "forwards" });
    this.later(() => e.remove(), ms + 20);
  }
  // particle layer: draw(ctx, dt, w, h) runs every frame
  canvas(draw) {
    const c = this.el("canvas", "", this.root);
    const d = Math.min(1.5, devicePixelRatio || 1);
    c.width = this.W * d;
    c.height = this.H * d;
    const ctx = c.getContext("2d");
    ctx.scale(d, d);
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, this.W, this.H);
      draw(ctx, dt, this.W, this.H);
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
    return c;
  }
  css(name) {
    return getComputedStyle(this.app.host).getPropertyValue(name).trim();
  }
}

/* ---------- colours ---------- */

const PALETTES = {
  vivid: { a: "#ff4d6d", b: "#ffc400", c: "#b9b1e0", bg: "#0d0722", fg: "#ffffff", on: "#14060c", t: ["#ff4d6d", "#ffc400", "#2ee6a6", "#29b6ff", "#a66bff", "#ff6ad5"] },
  neon: { a: "#39ff14", b: "#00f0ff", c: "#8f96b8", bg: "#040407", fg: "#ffffff", on: "#050805", t: ["#39ff14", "#00f0ff", "#ff2bd6", "#faff00", "#ff5e1a", "#8f6bff"] },
  orange: { a: "#ff6b1a", b: "#ffb357", c: "#8d93b3", bg: "#0a0b10", fg: "#f3f1ec", on: "#1a0c04", t: ["#ff6b1a", "#ffd23f", "#ff4f8b", "#37e0c8", "#9583ff", "#ffb357"] },
  paper: { a: "#f23a08", b: "#ffb066", c: "#a77d18", bg: "#fdfaf5", fg: "#2a211c", on: "#a81f00", t: ["#f23a08", "#c2185b", "#00838f", "#5e35b1", "#2e7d32", "#c96a00"], ton: "#ffffff" },
  ...WAVE_COLORS,
};
const COLORS = ["cover", "vivid", "neon", "orange", "paper", "wave", "sunset", "ocean", "cyber"];

function hueOf([r, g, b]) {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (d < 14) return null;
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}
function fromCover(p) {
  if (!p) return PALETTES.orange;
  const hs = [p.primary, p.accent, p.on_dark, p.background_dark].filter(Boolean).map(hueOf).filter((h) => h != null);
  if (!hs.length) return { a: "#ffffff", b: "#c9ccd6", c: "#8e93a3", bg: "#0b0c10", fg: "#f3f1ec", on: "#14151b", t: PALETTES.orange.t };
  const h = hs[0];
  let h2 = hs.find((x) => Math.abs(((x - h + 540) % 360) - 180) > 28);
  if (h2 == null) h2 = (h + 42) % 360;
  // six tones for the 3D styles: the cover first, then what goes well with it
  const t = [h, h2, h + 180, h2 + 45, h - 50, h2 + 160].map((x, n) => `hsl(${Math.round((x + 720) % 360)} ${n % 2 ? 94 : 96}% ${n % 2 ? 70 : 65}%)`);
  return { t, a: `hsl(${h} 96% 68%)`, b: `hsl(${h2} 92% 78%)`, c: `hsl(${(h2 + 18) % 360} 34% 62%)`, bg: `hsl(${h} 38% 6%)`, fg: "#f6f3ee", on: `hsl(${h} 70% 13%)` };
}

/* ---------- app ---------- */

// player: now() gives { song, position, playing }, lyrics(song) gives { plain, synced, palette }, cover(song) gives an address.
// mount: where the page goes. save: keeps the settings. onClose: only where the page can be closed.
class App {
  constructor({ player, save, mount = document.body, onClose, cast, tv = false }) {
    this.player = player;
    this.save = save;
    this.mount = mount;
    this.onClose = onClose;
    this.cast = cast;
    this.tv = tv;
    if (!COLORS.includes(prefs.color)) prefs.color = "cover";
    const h = (this.host = document.createElement("div"));
    h.id = "animated-lyrics";
    if (this.tv) h.classList.add("kv-tv");
    h.innerHTML = `<div class="kv-glow"></div><div class="kv-shade"></div><div class="kv-stage"></div><div class="kv-rest"></div>
      <div class="kv-ui kv-top"><div class="kv-song"></div><div class="kv-tools">
        <button class="kv-btn" data-a="font" title="${T.changeFont}"></button>
        <button class="kv-btn" data-a="color" title="${T.change}"></button>
        <div class="kv-off" title="${T.timing}"><button class="kv-btn" data-a="less" aria-label="${T.later}">−</button><output></output><button class="kv-btn" data-a="more" aria-label="${T.earlier}">+</button></div>
        <button class="kv-btn" data-a="cast" title="${T.castTitle}" aria-label="${T.cast}"></button>
        <button class="kv-btn" data-a="full" title="${T.full}" aria-label="${T.full}"></button></div></div>
      <div class="kv-ui kv-bot"><div class="kv-wave-hud" hidden><div class="kv-wave-bars"></div><span class="kv-wave-info"></span></div><div class="kv-styles kv-list" role="group" aria-label="${T.styles}"></div><div class="kv-styles kv-groups" role="group" aria-label="${T.groups}"></div></div>
      <div class="kv-cast-modal" hidden><div class="kv-cast-card"><div class="kv-cast-head"><h3>${T.castTitle}</h3><button class="kv-btn kv-cast-close">✕</button></div><div class="kv-cast-body"><div class="kv-cast-devices"><h4>${T.castDevices}</h4><div class="kv-cast-list">…</div></div><div class="kv-cast-qr-box"><h4>${T.castQrHint}</h4><div class="kv-cast-qr"></div><div class="kv-cast-url-row"><input type="text" readonly class="kv-cast-url"><button class="kv-btn kv-cast-copy">${T.castCopy}</button></div></div><div class="kv-cast-actions"><a class="kv-btn kv-cast-window" href="./?tv=1" target="_blank">${T.castWindow}</a></div></div></div></div>`;
    const $ = (s) => h.querySelector(s);
    this.stage = $(".kv-stage");
    this.rest = $(".kv-rest");
    this.glow = $(".kv-glow");
    this.songBox = $(".kv-song");
    this.out = $("output");
    this.tools = $(".kv-tools");
    this.colorBtn = $("[data-a=color]");
    this.fontBtn = $("[data-a=font]");
    this.castBtn = $("[data-a=cast]");
    this.castModal = $(".kv-cast-modal");
    this.dice = Math.floor(Math.random() * FACES.length);
    if (this.cast && !this.tv) {
      this.castBtn.append(icon("cast"));
    } else {
      this.castBtn.hidden = true;
    }
    const fullBtn = $("[data-a=full]");
    const canFull = Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled) && Boolean(this.host.requestFullscreen || this.host.webkitRequestFullscreen);
    if (canFull) {
      fullBtn.append(icon("fullscreen"));
    } else if (window.musicAssistant) {
      const link = document.createElement("a");
      link.className = "kv-btn";
      link.dataset.a = "full";
      link.href = "./";
      link.target = "_blank";
      link.title = T.fullWindow;
      link.setAttribute("aria-label", T.fullWindow);
      link.append(icon("fullscreen"));
      fullBtn.replaceWith(link);
    } else {
      fullBtn.hidden = true;
    }
    if (onClose) {
      const x = Object.assign(document.createElement("button"), { className: "kv-btn kv-x", title: T.close });
      x.dataset.a = "close";
      x.setAttribute("aria-label", T.close);
      x.append(icon("close"));
      this.tools.append(x);
    }
    this.styleBar = $(".kv-list");
    this.groupBar = $(".kv-groups");
    this.waveHud = $(".kv-wave-hud");
    this.waveBars = $(".kv-wave-bars");
    this.waveInfo = $(".kv-wave-info");
    this.director = null;
    this.actIdx = -1;
    const add = (bar, data, name, count) => {
      const b = document.createElement("button");
      b.className = "kv-btn";
      Object.assign(b.dataset, data);
      b.textContent = name;
      if (count) b.append(Object.assign(document.createElement("small"), { textContent: count }));
      bar.append(b);
    };
    this.addBtn = add;
    add(this.groupBar, { style: "auto" }, T.all);
    for (const g of GROUPS) add(this.groupBar, { group: g.id }, name(g), g.styles.length);
    add(this.groupBar, { style: "wave" }, T.waveMode);
    this.openGroup(groupOf(prefs.style));
    this.lines = [];
    this.words = [];
    this.song = null;
    this.cur = -1;
    this.bag = [];
    h.addEventListener("click", (e) => this.click(e));
    for (const t of ["pointermove", "pointerdown"]) h.addEventListener(t, () => this.wake());
    this.onKey = (e) => {
      if (e.target.tagName === "SELECT") return;
      const at = ["auto", ...GROUPS.flatMap((g) => [`auto-${g.id}`, ...g.styles.map((s) => s.id)]), "wave"];
      const go = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (go) this.setStyle(at[(at.indexOf(prefs.style) + go + at.length) % at.length]);
      else if (e.key === "Escape" && this.onClose) this.close();
      else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    this.onResize = () => {
      clearTimeout(this.rt);
      this.rt = setTimeout(() => this.rebuild(), 180);
    };
  }

  async open() {
    this.mount.append(this.host);
    addEventListener("keydown", this.onKey, true);
    addEventListener("resize", this.onResize);
    this.label();
    this.paint(null);
    this.wake();
    this.message(T.loading);
    try { this.lock = await navigator.wakeLock?.request("screen"); } catch {}
    await Promise.all(["800 40px 'KV Outfit'", "300 40px 'KV Outfit'", "800 40px 'KV Archivo'", "700 40px 'KV Bodoni'", "700 40px 'KV Tech'"].map((f) => document.fonts.load(f).catch(() => {})));
    const loop = () => {
      if (this.closed) return;
      try { this.frame(); } catch (err) { console.error(err); }
      requestAnimationFrame(loop);
    };
    loop();
  }

  close() {
    this.closed = true;
    clearTimeout(this.idle);
    removeEventListener("keydown", this.onKey, true);
    removeEventListener("resize", this.onResize);
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
    this.lock?.release?.();
    this.scene?.close();
    this.host.remove();
    this.onClose();
  }

  stop(text) {
    this.song = null;
    this.state = "";
    this.host.querySelector(".kv-plain")?.remove();
    this.message(text);
  }

  wake() {
    this.host.classList.remove("kv-idle");
    clearTimeout(this.idle);
    this.idle = setTimeout(() => this.host.classList.add("kv-idle"), 3200);
  }

  click(e) {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.style) return this.setStyle(b.dataset.style);
    if (b.dataset.group) {
      const g = GROUPS.find((x) => x.id === b.dataset.group);
      this.openGroup(g === this.group ? null : g);
      return this.label();
    }
    const a = b.dataset.a;
    if (a === "close") return this.close();
    if (a === "cast") return this.openCastModal();
    if (a === "full") {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      const run = fsEl
        ? (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)
        : (this.host.requestFullscreen || this.host.webkitRequestFullscreen)?.call(this.host);
      run?.catch?.(() => {});
    }
    else if (a === "color") {
      prefs.color = COLORS[(COLORS.indexOf(prefs.color) + 1) % COLORS.length];
      this.paint(this.palette);
      this.rebuild();
    } else if (a === "font") {
      const all = ["mix", ...FACES.map((f) => f.id)];
      prefs.font = all[(all.indexOf(prefs.font) + 1) % all.length];
      this.rebuild();
    } else if (a === "less" || a === "more") prefs.offset = Math.round((prefs.offset + (a === "more" ? 0.1 : -0.1)) * 10) / 10;
    this.save();
    this.label();
  }

  async openCastModal() {
    if (!this.cast) return;
    this.castModal.hidden = false;
    const listEl = this.castModal.querySelector(".kv-cast-list");
    const qrEl = this.castModal.querySelector(".kv-cast-qr");
    const urlInput = this.castModal.querySelector(".kv-cast-url");
    const copyBtn = this.castModal.querySelector(".kv-cast-copy");
    const closeBtn = this.castModal.querySelector(".kv-cast-close");

    closeBtn.onclick = () => { this.castModal.hidden = true; };
    this.castModal.onclick = (e) => { if (e.target === this.castModal) this.castModal.hidden = true; };

    copyBtn.onclick = () => {
      navigator.clipboard?.writeText(urlInput.value).then(() => {
        copyBtn.textContent = T.castCopied;
        setTimeout(() => { copyBtn.textContent = T.castCopy; }, 2000);
      });
    };

    try {
      const res = await this.cast.info();
      const { devices, url } = res;
      urlInput.value = url;
      qrEl.innerHTML = qrSvg(url);

      if (!devices || !devices.length) {
        listEl.innerHTML = `<p style="opacity:.6;font-size:13px">${T.castNone}</p>`;
        return;
      }

      listEl.innerHTML = "";
      let isAnyActive = false;
      for (const d of devices) {
        const row = document.createElement("div");
        row.className = "kv-cast-row";
        if (d.active) isAnyActive = true;
        row.innerHTML = `<div class="kv-cast-dev-info"><b>${d.name}</b><small>${d.model}</small></div>
          <button class="kv-btn ${d.active ? 'active' : ''}">${d.active ? T.castStop : T.castStart}</button>`;
        const btn = row.querySelector("button");
        btn.onclick = async () => {
          btn.disabled = true;
          try {
            if (d.active) {
              await this.cast.stop(d.id);
            } else {
              await this.cast.start(d.id);
            }
            this.openCastModal();
          } catch (err) {
            alert(`${T.castFailed}: ${err.message}`);
          } finally {
            btn.disabled = false;
          }
        };
        listEl.append(row);
      }
      this.castBtn.classList.toggle("casting", isAnyActive);
    } catch (err) {
      listEl.innerHTML = `<p style="color:#ff6b6b;font-size:13px">${err.message}</p>`;
    }
  }

  applyRemotePrefs(remote) {
    let changed = false;
    for (const k of ["style", "color", "font", "offset"]) {
      if (remote[k] !== undefined && remote[k] !== prefs[k]) {
        prefs[k] = remote[k];
        changed = true;
      }
    }
    if (changed) {
      this.openGroup(groupOf(prefs.style));
      this.pick(true);
      this.paint(this.palette);
      this.label();
      this.updateWaveHud(this.cur >= 0 ? this.words[this.cur].t : 0);
      this.rebuild();
    }
  }

  /** Shows the styles of a group in the upper row, or none. */
  openGroup(g) {
    this.group = g;
    this.styleBar.hidden = !g;
    this.styleBar.replaceChildren();
    if (!g) return;
    this.addBtn(this.styleBar, { style: `auto-${g.id}` }, T.mixed);
    for (const s of g.styles) this.addBtn(this.styleBar, { style: s.id }, name(s));
    this.styleBar.scrollLeft = 0;
  }
  setStyle(id) {
    prefs.style = id;
    if (id === "wave" && prefs.color === "cover") prefs.color = "wave";
    this.bag = [];
    this.actIdx = -1;
    const g = groupOf(id);
    if (g !== this.group) this.openGroup(g);
    this.save();
    this.pick(true);
    this.paint(this.palette);
    this.label();
    this.updateWaveHud(this.cur >= 0 ? this.words[this.cur].t : 0);
    this.rebuild();
  }

  label() {
    const face = FACES.find((f) => f.id === prefs.font);
    this.colorBtn.textContent = `${T.colors}: ${T[prefs.color]}`;
    this.fontBtn.textContent = `${T.font}: ${face ? name(face) : T.mixed}`;
    this.out.textContent = `${prefs.offset > 0 ? "+" : ""}${prefs.offset.toFixed(1).replace(".", T.point)} s`;
    const now = groupOf(prefs.style)?.id;
    for (const bar of [this.styleBar, this.groupBar]) {
      for (const b of bar.children) {
        const on = b.dataset.style === prefs.style, { group } = b.dataset;
        if (group) {
          b.setAttribute("aria-expanded", group === this.group?.id);
          b.classList.toggle("has", group === now);
        } else b.setAttribute("aria-pressed", on);
        if (on || (group && group === this.group?.id)) bar.scrollTo({ left: b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
      }
    }
  }

  paint(palette) {
    this.palette = palette;
    const curLine = this.cur >= 0 ? this.words[this.cur]?.line ?? 0 : 0;
    const waveAct = prefs.color === "wave" ? this.director?.at(curLine) : null;
    const p = waveAct?.profile || (prefs.color === "cover" ? fromCover(palette) : PALETTES[prefs.color] || PALETTES.orange);
    for (const [k, v] of Object.entries(p)) if (k !== "t" && k !== "many") this.host.style.setProperty(`--${k}`, v);
    p.t.forEach((v, n) => this.host.style.setProperty(`--t${n}`, v));
    this.host.style.setProperty("--ton", p.ton || "#12060c");
    this.many = prefs.color === "wave" ? !!waveAct?.profile?.many : (prefs.color === "vivid" || prefs.color === "neon" || prefs.color === "cyber");
    this.host.classList.toggle("kv-vivid", prefs.color === "vivid" || (prefs.color === "wave" && !!waveAct?.profile?.many));
    this.host.classList.toggle("kv-neon", prefs.color === "neon" || prefs.color === "cyber");
    this.host.classList.toggle("kv-paper", prefs.color === "paper");
    this.host.classList.toggle("kv-orange", prefs.color === "orange");
  }

  buildWaveHud() {
    this.waveBars.replaceChildren();
    if (!this.director?.bins?.length) return;
    for (const bin of this.director.bins) {
      const bar = document.createElement("i");
      bar.style.height = `${Math.max(16, Math.round(bin.e * 100))}%`;
      bar.style.background = bin.color;
      this.waveBars.append(bar);
    }
  }

  updateWaveHud(t = 0) {
    const show = (prefs.style === "wave" || prefs.color === "wave") && !!this.director?.bins?.length;
    this.waveHud.hidden = !show;
    if (!show) return;
    const dur = Math.max(this.song?.duration || 0, this.lines.at(-1)?.end || 1, 1);
    const curBin = Math.floor(Math.max(0, Math.min(0.999, t / dur)) * this.director.bins.length);
    [...this.waveBars.children].forEach((b, k) => b.classList.toggle("on", k <= curBin));
    const curLine = this.cur >= 0 ? this.words[this.cur]?.line ?? 0 : 0;
    const act = this.director.at(curLine);
    const styleLabel = this.style ? name(this.style) : "";
    this.waveInfo.textContent = `${T.waveMode} · ${act.label}${styleLabel ? ` · ${styleLabel}` : ""}`;
  }

  message(text) {
    this.scene?.close();
    this.scene = null;
    this.restKey = "";
    this.rest.replaceChildren(Object.assign(document.createElement("p"), { textContent: text }));
    this.rest.classList.add("on");
  }

  async load(song) {
    this.song = song;
    this.lines = [];
    this.words = [];
    this.cur = -1;
    this.restKey = "";
    this.state = "loading";
    this.scene?.close();
    this.scene = null;
    this.host.querySelector(".kv-plain")?.remove();
    this.glow.classList.remove("on");
    this.songBox.replaceChildren();
    if (song.art) this.loadCover(song);
    const box = document.createElement("div");
    box.append(Object.assign(document.createElement("b"), { textContent: song.title }), Object.assign(document.createElement("span"), { textContent: song.artist }));
    this.songBox.append(box);
    const [{ plain, synced, palette, wordLines, songParts } = {}, audio] = await Promise.all([
      this.player.lyrics(song).catch(() => ({})),
      this.player.audio?.(song).catch(() => null),
    ]);
    if (this.song !== song) return; // skipped to another song meanwhile
    Object.assign(this, wordLines?.length ? parseWordLines(wordLines, song.duration) : parseLyrics(synced, song.duration));
    this.director = createDirector({ lines: this.lines, duration: song.duration, styles: STYLES, audio, songParts, palette });
    this.actIdx = -1;
    this.buildWaveHud();
    this.paint(palette);
    this.state = this.words.length ? "synced" : plain ? "plain" : "none";
    if (this.state === "plain") {
      const p = document.createElement("div");
      p.className = "kv-plain";
      p.textContent = plain;
      this.stage.after(p);
    }
    this.pick(true);
    this.updateWaveHud(0);
  }

  // loaded once and kept, since several places show it
  async loadCover(song) {
    const url = await this.player.cover(song).catch(() => "");
    if (!url || this.song !== song) return;
    const old = this.cover;
    this.cover = song.cover = url;
    if (old?.startsWith("blob:")) setTimeout(() => URL.revokeObjectURL(old), 2000); // the last scene may still fade out
    this.glow.style.backgroundImage = `url("${song.cover}")`;
    this.glow.classList.add("on");
    this.songBox.prepend(Object.assign(new Image(), { src: song.cover, alt: "" }));
    this.restKey = null; // shows it on the title screen too
  }

  // Auto and Wave Director follow the song's energy wave; none repeats until needed
  pick(force) {
    if (!isAuto()) {
      this.style = STYLES.find((s) => s.id === prefs.style) || STYLES[0];
      return;
    }
    const lineIdx = this.cur >= 0 ? this.words[this.cur].line : 0;
    if (!force && this.style && this.cur >= 0 && lineIdx < this.until) return;
    if (this.director?.acts?.length) {
      const grp = prefs.style.startsWith("auto-") ? groupOf(prefs.style) : null;
      const act = grp ? this.director.pickFor(lineIdx, grp.styles.map((s) => s.id)) : this.director.at(lineIdx);
      this.style = act.style || STYLES[0];
      this.until = act.to + 1;
      if (act.index !== this.actIdx) {
        this.actIdx = act.index;
        if (prefs.color === "wave") this.paint(this.palette);
      }
      return;
    }
    if (!this.bag.length) this.bag = (groupOf(prefs.style)?.styles || STYLES).slice().sort(() => Math.random() - 0.5);
    this.style = this.bag.pop();
    this.until = lineIdx + 4 + Math.floor(Math.random() * 3);
  }

  rebuild() {
    this.scene?.close();
    this.scene = null;
    if (this.cur >= 0) this.show(this.cur, true);
  }

  show(i, jump) {
    const w = this.words[i];
    if (isAuto() && w.k === 0 && w.line >= this.until) {
      this.pick(true);
      this.scene?.close();
      this.scene = null;
    }
    if (!this.scene) {
      this.scene = new Scene(this, this.style);
      // replay the running line so that stacked styles look the same as when heard from its start
      for (let j = w.first; j < i; j++) this.scene.step(j, true);
      this.scene.step(i, jump && w.k > 0);
      return;
    }
    this.scene.step(i, jump);
  }

  frame() {
    const now = this.player.now();
    if (!now) return;
    if (!now.song) {
      if (this.state !== "idle") {
        this.state = "idle";
        this.song = null;
        this.message(T.idle);
      }
      return;
    }
    const { song, position: pos } = now;
    if (song.id !== this.song?.id) this.load(song);
    if (this.state !== "synced") return this.showRest(pos, null);

    const t = pos + prefs.offset + LEAD;
    this.songT = t;
    let i = this.cur;
    const ws = this.words;
    if (i >= ws.length || (i >= 0 && ws[i].t > t) || (ws[i + 4] && ws[i + 4].t <= t)) {
      // seek: find the word directly
      let lo = -1, hi = ws.length - 1;
      while (lo < hi) { const m = (lo + hi + 1) >> 1; ws[m].t <= t ? (lo = m) : (hi = m - 1); }
      this.cur = lo;
      this.scene?.close();
      this.scene = null;
      if (lo >= 0 && t < this.lines[ws[lo].line].end + 1.2) { this.pick(true); this.show(lo, true); }
    } else {
      while (ws[i + 1] && ws[i + 1].t <= t) { this.cur = ++i; this.show(i, false); }
    }
    this.showRest(t, ws[this.cur] || null);
  }

  showRest(t, w) {
    let key = "";
    let next = null;
    if (this.state !== "synced") key = this.state;
    else {
      const line = w && this.lines[w.line];
      next = this.lines[w ? w.line + 1 : 0];
      if (!w) key = "intro";
      else if (t > line.end + 0.6 && (!next || next.t - line.end > 4) && (!next || next.t - t > 0.5)) key = next ? "break" : "end";
    }
    if (key !== this.restKey) {
      this.restKey = key;
      this.rest.classList.toggle("on", !!key && key !== "plain");
      if (key) {
        this.scene?.close();
        this.scene = null;
        const add = (tag, text) => this.rest.append(Object.assign(document.createElement(tag), { textContent: text }));
        this.rest.replaceChildren();
        if (key !== "break" && this.song) {
          if (this.song.cover) this.rest.append(Object.assign(new Image(), { src: this.song.cover, alt: "" }));
          add("b", this.song.title);
          add("span", this.song.artist);
        }
        if (key === "loading") add("p", T.loading);
        if (key === "none") add("p", T.none);
        if (next) {
          const d = document.createElement("div");
          d.className = "kv-dots";
          d.innerHTML = "<i></i><i></i><i></i><i></i>";
          this.rest.append(d);
          this.restFrom = t;
        }
      }
    }
    if (key && next) {
      const left = next.t - t;
      const n = 4 - Math.floor((left / Math.max(1, next.t - this.restFrom)) * 4.99);
      this.rest.querySelectorAll(".kv-dots i").forEach((d, k) => d.classList.toggle("on", k < n));
    }
    if (this.state === "synced") this.updateWaveHud(t);
  }
}

return { prefs, App };
})();
/* assets.js */
const $assets = (() => {
const CSS = "/* Animated lyrics for Music Assistant */\n\n#animated-lyrics {\n  position: fixed; inset: 0; z-index: 99999; overflow: clip;\n  background: var(--bg); color: var(--a);\n  font-family: \"KV Outfit\", system-ui, sans-serif;\n  user-select: none; -webkit-user-select: none; cursor: default;\n}\n#animated-lyrics.kv-idle { cursor: none; }\n#animated-lyrics *, #animated-lyrics *::before, #animated-lyrics *::after { box-sizing: border-box; }\n\n/* background: blurred cover */\n.kv-glow { position: absolute; inset: -20%; background-size: cover; background-position: center; filter: blur(70px) saturate(1.5) brightness(.42); opacity: 0; transition: opacity 1.2s ease; animation: kv-drift 38s ease-in-out infinite alternate; }\n.kv-glow.on { opacity: .85; }\n.kv-shade { position: absolute; inset: 0; background: radial-gradient(75% 75% at 50% 50%, transparent, var(--bg) 130%); opacity: .8; }\n.kv-paper .kv-glow, .kv-paper .kv-shade, .kv-orange .kv-glow, .kv-neon .kv-glow { display: none; }\n@keyframes kv-drift { from { transform: rotate(-3deg) scale(1.02); } to { transform: rotate(5deg) scale(1.18) translate(3%, -2%); } }\n\n.kv-stage { position: absolute; inset: 0; overflow: hidden; }\n.kv-root { position: absolute; inset: 0; overflow: hidden; perspective: 1400px; transition: opacity .35s ease; }\n.kv-root.kv-gone { opacity: 0; }\n.kv-root canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }\n.kv-jump, .kv-jump * { transition: none !important; }\n\n/* single word, positioned from the middle of the stage */\n.kv-w { position: absolute; left: 50%; top: 50%; white-space: nowrap; line-height: 1.05; font-weight: 800; letter-spacing: -.02em; will-change: transform, opacity; }\n.kv-t { position: relative; display: inline-block; }\n.kv-l { display: inline-block; white-space: pre; }\n.kv-ico { display: inline-block; font-size: .72em; margin: 0 .16em; vertical-align: .06em; line-height: 1; letter-spacing: 0; }\n.kv-svg svg { display: block; width: 1em; height: 1em; }\n.kv-band { position: absolute; z-index: -1; background: var(--b); }\n.kv-box { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); transform-origin: 50% 50%; }\n.kv-cam { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform; }\n\n/* rest: intro, instrumental, no lyrics */\n.kv-rest { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 2.2vmin; padding: 8vmin; opacity: 0; transform: scale(.97); transition: opacity .5s ease, transform .7s cubic-bezier(.16,1,.3,1); pointer-events: none; }\n.kv-rest.on { opacity: 1; transform: none; }\n.kv-rest img { width: min(30vmin, 300px); aspect-ratio: 1; object-fit: cover; box-shadow: 0 2vmin 7vmin rgba(0,0,0,.45); }\n.kv-rest b { font-size: clamp(24px, 6.4vmin, 84px); font-weight: 800; line-height: 1.05; letter-spacing: -.02em; text-wrap: balance; }\n.kv-rest span { font-size: clamp(15px, 2.9vmin, 34px); font-weight: 500; color: var(--c); }\n.kv-rest p { margin: 0; font-size: clamp(14px, 2.1vmin, 22px); color: var(--fg); opacity: .75; max-width: 46ch; }\n.kv-dots { display: flex; gap: 1.6vmin; height: 2vmin; }\n.kv-dots i { width: 1.6vmin; height: 1.6vmin; background: var(--b); opacity: .25; transition: opacity .3s, transform .4s cubic-bezier(.34,1.56,.64,1); }\n.kv-dots i.on { opacity: 1; transform: scale(1.35); }\n.kv-plain { position: absolute; inset: 0; overflow: auto; padding: 14vh 8vw 24vh; text-align: center; white-space: pre-line; font-size: clamp(18px, 3.2vmin, 34px); line-height: 1.6; font-weight: 600; color: var(--fg); }\n\n/* controls */\n.kv-ui { position: absolute; left: 0; right: 0; display: flex; align-items: center; gap: 8px; padding: 14px; z-index: 5; transition: opacity .3s ease, transform .3s ease; font-family: \"KV Tech\", sans-serif; }\n.kv-top { top: 0; background: linear-gradient(rgba(10,11,16,.82), rgba(10,11,16,.5) 60%, transparent); padding-top: max(14px, env(safe-area-inset-top)); }\n.kv-bot { bottom: 0; flex-direction: column; background: linear-gradient(transparent, rgba(10,11,16,.5) 35%, rgba(10,11,16,.82)); padding-bottom: max(14px, env(safe-area-inset-bottom)); }\n.kv-idle .kv-ui { opacity: 0; pointer-events: none; }\n.kv-idle .kv-top { transform: translateY(-12px); }\n.kv-idle .kv-bot { transform: translateY(12px); }\n.kv-song { display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1; color: #f3f1ec; }\n.kv-song img { width: 42px; height: 42px; object-fit: cover; flex: none; }\n.kv-song div { min-width: 0; line-height: 1.25; }\n.kv-song b, .kv-song span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.kv-song b { font-size: 15px; font-weight: 700; }\n.kv-song span { font-size: 13px; opacity: .7; }\n#animated-lyrics .kv-btn { flex: none; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-width: 42px; height: 42px; padding: 0 12px; border: 2px solid #3a4056; background: #191c27; color: #f3f1ec; font: 700 13px/1 \"KV Tech\", sans-serif; cursor: pointer; border-radius: 0; white-space: nowrap; text-decoration: none; }\n#animated-lyrics .kv-btn:hover { background: #222634; border-color: #ff6b1a; }\n#animated-lyrics .kv-btn:focus-visible { outline: 2px solid #ff6b1a; outline-offset: 2px; }\n#animated-lyrics .kv-btn[aria-pressed=\"true\"] { background: #ff6b1a; border-color: #ff6b1a; color: #0a0b10; }\n.kv-off { display: flex; align-items: center; height: 42px; border: 2px solid #3a4056; background: #191c27; color: #f3f1ec; font: 700 13px/1 \"KV Tech\", sans-serif; }\n#animated-lyrics .kv-off .kv-btn { border: 0; height: 38px; min-width: 36px; padding: 0; font-size: 18px; }\n.kv-off output { min-width: 52px; text-align: center; font-variant-numeric: tabular-nums; }\n.kv-btn .kv-svg { font-size: 20px; }\n#animated-lyrics select.kv-btn { appearance: none; max-width: 200px; text-overflow: ellipsis; }\n#animated-lyrics select[hidden] { display: none; }\n.kv-styles { position: relative; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 3px; width: 100%; }\n.kv-styles::-webkit-scrollbar { display: none; }\n.kv-styles[hidden] { display: none; }\n#animated-lyrics .kv-groups .kv-btn { font-size: 15px; padding: 0 16px; }\n#animated-lyrics .kv-groups small { font: 500 12px/1 \"KV Tech\", sans-serif; opacity: .6; }\n#animated-lyrics .kv-groups .kv-btn.has { border-color: #ff6b1a; }\n#animated-lyrics .kv-groups .kv-btn[aria-expanded=\"true\"] { background: #f3f1ec; color: #0a0b10; }\n@media (max-width: 700px) {\n  .kv-top { flex-wrap: wrap; }\n  .kv-song { flex-basis: 100%; order: 2; }\n  .kv-tools { order: 1; width: 100%; flex-wrap: wrap; }\n  #animated-lyrics select.kv-btn { flex: 1 1 100%; max-width: none; }\n}\n.kv-tools { display: flex; gap: 8px; margin-left: auto; }\n.kv-tools .kv-x { margin-left: auto; }\n\n/* --- styles --- */\n.kv-sparkle { position: absolute; right: -.42em; top: -.42em; font-size: .3em; color: var(--b); animation: kv-spark 1.6s ease-in-out infinite; }\n@keyframes kv-spark { 50% { transform: scale(.55) rotate(45deg); opacity: .5; } }\n.kv-frame { position: absolute; inset: -.18em -.26em; border: .045em solid var(--b); }\n.kv-echo { position: absolute; left: 0; top: 0; z-index: -1; color: transparent; -webkit-text-stroke: .016em var(--b); }\n.kv-pill { position: relative; display: inline-block; padding: .28em .62em .32em; background: var(--b); color: var(--on); }\n.kv-pill::after { content: \"\"; position: absolute; inset: -.06em -.04em .06em .04em; border: .018em solid var(--c); border-radius: inherit; z-index: -1; opacity: .8; }\n.kv-arrow { position: absolute; right: calc(100% + .14em); top: 50%; width: 1.4em; height: 1.4em; margin-top: -.7em; border-radius: 50%; background: var(--b); color: var(--on); display: grid; place-items: center; font-size: .42em; }\n.kv-tape { display: inline-block; text-shadow: none; background: var(--b); color: var(--on); padding: .1em .3em .14em; }\n.kv-dotted { -webkit-mask: radial-gradient(circle at 50% 50%, #000 60%, transparent 68%) 0 0 / .062em .062em; mask: radial-gradient(circle at 50% 50%, #000 60%, transparent 68%) 0 0 / .062em .062em; }\n.kv-tile { position: absolute; display: grid; place-items: center; overflow: hidden; border: 1px solid var(--c); color: var(--on); font-weight: 700; line-height: 1.05; padding: .08em .22em; }\n.kv-page { position: absolute; font-family: Georgia, \"Times New Roman\", serif; text-align: justify; color: var(--pt); line-height: 1.42; }\n.kv-page mark { background: linear-gradient(var(--b), var(--b)) no-repeat 0 60% / 0% 86%; color: inherit; transition: background-size .26s linear; padding: .02em .05em; margin: 0 -.05em; }\n.kv-page mark.on { background-size: 100% 86%; }\n.kv-page .cur { font-weight: 700; text-align: left; font-family: \"KV Outfit\", sans-serif; color: var(--ph); }\n.kv-grain { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(90% 80% at 50% 50%, transparent 45%, rgba(20,16,30,.62) 118%); }\n.kv-clip-row { position: absolute; left: 50%; top: 50%; display: flex; align-items: center; gap: .5em; white-space: nowrap; transform: translate(-50%, -50%); }\n.kv-fill { position: absolute; left: 50%; white-space: nowrap; transform: translateX(-50%); }\n.kv-silver { font-family: \"KV Bodoni\", Didot, serif; font-weight: 700; text-transform: uppercase; letter-spacing: -.02em; background-clip: text; -webkit-background-clip: text; color: transparent; }\n.kv-field { display: flex; align-items: center; background: #fff; color: #15161b; border-radius: 9em; box-shadow: 0 .25em 1.2em rgba(0,0,0,.28); padding: .42em .5em .42em .95em; font-weight: 500; white-space: nowrap; }\n.kv-caret { display: inline-block; width: .07em; height: 1.05em; background: var(--caret, #2a7fff); margin-left: .05em; animation: kv-blink .9s steps(1) infinite; vertical-align: -.16em; }\n.kv-block { display: inline-block; width: .5em; height: 1em; background: var(--b); margin-left: .08em; vertical-align: -.14em; animation: kv-blink .9s steps(1) infinite; }\n@keyframes kv-blink { 50% { opacity: .15; } }\n.kv-bubble { width: max-content; background: var(--b); color: var(--on); border-radius: 1.1em 1.1em .2em 1.1em; padding: .36em .8em .42em; margin: .22em 0 0 auto; font-weight: 600; transform-origin: 100% 100%; white-space: nowrap; }\n.kv-bubble:nth-child(even) { background: var(--c); }\n.kv-card { position: relative; overflow: hidden; border-radius: .12em; box-shadow: 0 .4em 2em rgba(0,0,0,.35); }\n.kv-photo { position: absolute; left: 50%; top: 44%; width: 46%; aspect-ratio: 4/3; border: .12em solid #fff; background: #17181d center/cover; box-shadow: 0 .2em .9em rgba(0,0,0,.35); }\n.kv-wall { position: absolute; left: -20%; width: 140%; white-space: nowrap; font-weight: 700; }\n\n/* --- styles with depth --- */\n.kv-space { position: absolute; inset: 0; overflow: hidden; }\n.kv-world { position: absolute; left: 50%; top: 50%; width: 0; height: 0; transform-style: preserve-3d; will-change: transform; }\n.kv-free { left: 0; top: 0; }\n.kv-p { position: absolute; left: 0; top: 0; transform-origin: 0 0; white-space: nowrap; line-height: 1.05; font-weight: 800; letter-spacing: -.02em; }\n.kv-p.kv-free { transform-style: preserve-3d; will-change: transform; }\n.kv-say { transition: none; }\n.kv-face { position: absolute; left: 0; top: 0; transform-origin: 0 0; display: grid; place-items: center; white-space: nowrap; font-weight: 800; letter-spacing: -.02em; line-height: 1.05; border: 3px solid #100e16; border-radius: 0; box-shadow: inset 4px 4px 0 rgba(255,255,255,.36), inset -4px -4px 0 rgba(0,0,0,.38); text-shadow: 3px 3px 0 rgba(0,0,0,.32); background-image: linear-gradient(#100e16, #100e16), linear-gradient(#100e16, #100e16), linear-gradient(#100e16, #100e16), linear-gradient(#100e16, #100e16); background-size: 6px 6px; background-repeat: no-repeat; background-position: 6px 6px, calc(100% - 6px) 6px, 6px calc(100% - 6px), calc(100% - 6px) calc(100% - 6px); transition: background-color .14s, color .14s; }\n.kv-ring { position: absolute; left: 0; top: 0; transform-origin: 0 0; border: 3px dashed var(--c); border-radius: 50%; opacity: .68; }\n.kv-fog { -webkit-mask: linear-gradient(transparent 6%, #000 48%); mask: linear-gradient(transparent 6%, #000 48%); }\n.kv-plane { position: absolute; left: 50%; top: 61%; transform-origin: 50% 0; text-align: center; font-weight: 800; line-height: 1.12; letter-spacing: -.01em; will-change: transform; text-shadow: 3px 3px 0 #09080c; }\n.kv-plane div { color: color-mix(in srgb, var(--a) 68%, transparent); padding: .16em 0; text-wrap: balance; overflow-wrap: anywhere; }\n.kv-plane .on { color: var(--fg); }\n.kv-say.now { text-shadow: 3px 3px 0 #09080c; }\n.kv-grad { padding: .16em .1em; color: var(--a); background: none; -webkit-background-clip: border-box; background-clip: border-box; text-shadow: -2px 0 0 #0a090f, 2px 0 0 #0a090f, 0 -2px 0 #0a090f, 0 2px 0 #0a090f; }\n/* pixel-art stepped dither backdrop behind all 3D styles */\n.kv-deep canvas { image-rendering: pixelated; image-rendering: crisp-edges; }\n.kv-deep::before { content: \"\"; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(0deg, rgba(255,255,255,.028) 0 8px, rgba(0,0,0,.07) 8px 16px), repeating-conic-gradient(rgba(255,255,255,.025) 0 25%, transparent 0 50%) 0 0 / 8px 8px; opacity: .9; }\n.kv-deep .kv-p:not(.kv-grad):not(.kv-lay):not(.kv-page3) { text-shadow: 3px 3px 0 #09080c; }\n.kv-px-active { background: var(--a) !important; color: var(--ton) !important; padding: .04em .14em; border: 2px solid #0a090f; box-shadow: 4px 4px 0 #0a090f; text-shadow: none !important; }\n.kv-vivid .kv-glow { opacity: .28; }\n.kv-vivid .kv-deep::before { opacity: .95; }\n.kv-neon .kv-deep::before { opacity: .65; }\n.kv-paper .kv-deep::before { opacity: .4; background: repeating-conic-gradient(rgba(0,0,0,.04) 0 25%, transparent 0 50%) 0 0 / 8px 8px; }\n.kv-neon .kv-deep .kv-p:not(.kv-grad):not(.kv-lay):not(.kv-page3), .kv-neon .kv-page3 span, .kv-neon .kv-plane .on { text-shadow: 3px 3px 0 #09080c; }\n\n.kv-fold { position: absolute; top: 0; transform-origin: 0 50%; transform-style: preserve-3d; margin-top: -.62em; padding: 0 .06em; height: 1.24em; line-height: 1.18; white-space: pre; font-weight: 800; color: var(--ton); border: 3px solid #100e16; box-shadow: inset 3px 3px 0 rgba(255,255,255,.35), inset -3px -3px 0 rgba(0,0,0,.35); text-shadow: 2px 2px 0 rgba(0,0,0,.22); }\n.kv-fold .kv-fold { margin-top: 0; }\n.kv-board { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: grid; gap: .08em; font-weight: 700; }\n.kv-board div { position: relative; display: grid; place-items: center; overflow: hidden; background: color-mix(in srgb, var(--fg) 13%, var(--bg)); border: 2px solid #09080c; border-radius: 0; box-shadow: inset 2px 2px 0 rgba(255,255,255,.15), inset -2px -2px 0 rgba(0,0,0,.45), 3px 3px 0 #050408; }\n.kv-board div::after { content: \"\"; position: absolute; left: 0; right: 0; top: 50%; height: 2px; margin-top: -1px; background: #09080c; box-shadow: inset 0 0 0 0 #000; }\n.kv-board div::before { content: \"\"; position: absolute; left: 0; right: 0; top: 50%; height: 6px; margin-top: -3px; background: linear-gradient(90deg, #09080c 4px, transparent 4px, transparent calc(100% - 4px), #09080c calc(100% - 4px)); z-index: 2; pointer-events: none; }\n.kv-board span { display: grid; place-items: center; width: 100%; height: 100%; white-space: pre; line-height: 1; text-shadow: 2px 2px 0 rgba(0,0,0,.45); }\n.kv-wallgrid { position: absolute; left: 0; top: 0; transform-origin: 0 0; opacity: .62; background: repeating-linear-gradient(90deg, var(--c) 0 3px, transparent 3px var(--g)), repeating-linear-gradient(var(--c) 0 3px, transparent 3px var(--g)), repeating-conic-gradient(rgba(255,255,255,.04) 0 25%, transparent 0 50%) 0 0 / var(--g) var(--g); border: 4px solid var(--c); will-change: transform; }\n.kv-page3 { white-space: normal; display: flex; flex-wrap: wrap; justify-content: center; gap: 0 .26em; transform-style: preserve-3d; }\n.kv-page3 span { display: inline-block; white-space: nowrap; text-shadow: 4px 4px 0 #09080c; }\n\n/* --- the old computer --- */\n.pc { position: absolute; inset: 0; overflow: hidden; font-family: Tahoma, \"DejaVu Sans Condensed\", Verdana, sans-serif; line-height: 1.3; color: #000; background: radial-gradient(26% 9% at 22% 20%, #fffc, #fff0), radial-gradient(20% 7% at 34% 25%, #fffb, #fff0), radial-gradient(30% 9% at 74% 14%, #fffb, #fff0), radial-gradient(18% 6% at 62% 30%, #fff9, #fff0), linear-gradient(#1f5fd0, #5b9bee 42%, #cfe5fb 66%); }\n.pc * { letter-spacing: normal; }\n.pc-hill { position: absolute; left: -22%; right: 18%; bottom: -46%; height: 88%; border-radius: 50%; background: radial-gradient(60% 60% at 60% 10%, #9bd23a, #4f9a1f 62%, #2f7414); }\n.pc-hill.far { left: 34%; right: -30%; bottom: -50%; height: 84%; background: radial-gradient(60% 60% at 40% 8%, #7fc23a, #3f8a20 65%, #2a6a14); }\n.pc-layer { position: absolute; inset: 0; }\n.pc-icons { position: absolute; left: .8em; top: 1em; display: grid; gap: 1em; justify-items: center; }\n.pc-icons div { display: grid; justify-items: center; width: 6.6em; color: #fff; text-shadow: .08em .08em .15em #000; }\n.pc-win { position: absolute; display: flex; flex-direction: column; background: #ece9d8; border: .2em solid #0a4bdc; border-top: 0; border-radius: .6em .6em 0 0; box-shadow: .2em .3em 1em rgba(0,0,0,.5); transform-origin: 50% 50%; }\n.pc-win:not(.on) { border-color: #7d98e0; }\n.pc-bar { flex: none; display: flex; align-items: center; gap: .4em; height: 2em; margin: 0 -.2em; padding: 0 .35em 0 .5em; border-radius: .6em .6em 0 0; color: #fff; font: 700 1.04em \"Trebuchet MS\", Tahoma, \"DejaVu Sans Condensed\", sans-serif; text-shadow: .07em .07em .05em #0b1a7a; background: linear-gradient(#5aa9ff, #0a5cf0 10%, #0350e6 45%, #0a66ff 88%, #0341c4); }\n.pc-win:not(.on) .pc-bar { background: linear-gradient(#b4c6f2, #8aa4e6 12%, #7f9ae0 85%, #6b86d2); }\n.pc-bar span, .pc-tab span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pc-bar > i:not(.kv-svg) { position: relative; flex: none; width: 1.42em; height: 1.42em; border: .07em solid #fff; border-radius: .22em; background: linear-gradient(135deg, #8ab4ff, #2a62ea 55%, #1a48c8); }\n.pc-bar > i.close { background: linear-gradient(135deg, #f7a48c, #e0492a 55%, #b8300f); }\n.pc-bar > i.min::after, .pc-bar > i.max::after { content: \"\"; position: absolute; left: 22%; right: 40%; bottom: 20%; height: .16em; background: #fff; }\n.pc-bar > i.max::after { right: 22%; top: 20%; height: auto; background: none; border: .09em solid #fff; border-top-width: .22em; }\n.pc-bar > i.close::before, .pc-bar > i.close::after { content: \"\"; position: absolute; left: 45%; top: 16%; width: .15em; height: 68%; background: #fff; rotate: 45deg; }\n.pc-bar > i.close::after { rotate: -45deg; }\n.pc-body { flex: 1; min-height: 0; display: flex; flex-direction: column; }\n.pc-menu { flex: none; display: flex; gap: 1em; padding: .22em .6em; white-space: nowrap; overflow: hidden; }\n.pc-menu span::first-letter { text-decoration: underline; }\n.pc-paper { flex: 1; min-height: 0; margin: 0 .15em .15em; padding: .35em .45em; background: #fff; border: 1px solid #7f9db9; overflow: hidden; line-height: 1.28; }\n.pc-hold { flex: 1; min-width: 0; min-height: 0; align-self: stretch; display: grid; align-content: center; }\n.pc-in { min-width: 0; line-height: 1.28; }\n.pc-caret { display: inline-block; width: .08em; height: 1em; margin-left: .04em; vertical-align: -.14em; background: currentColor; animation: kv-blink .9s steps(1) infinite; }\n.pc-win:not(.on) .pc-caret { visibility: hidden; }\n.pc-ask { flex: 1; min-height: 0; display: flex; align-items: center; gap: 1.2em; padding: .4em 1.2em 0; }\n.pc-btns { flex: none; display: flex; justify-content: center; gap: .8em; padding: .5em 0 .9em; }\n.pc-btn { font-weight: 400; padding: .22em 1.5em; border: 1px solid #003c74; border-radius: .25em; background: linear-gradient(#fff, #f1efe7 80%, #d9d3c5); box-shadow: inset 0 0 0 .1em #ffd98a; transition: background .12s; }\n.pc-btn.down { background: linear-gradient(#cfcabb, #e6e3d6); box-shadow: inset 0 0 0 .12em #f0a52a; }\n.pc-chat { overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; }\n.pc-chat small { color: #6a6a6a; font-size: 1em; }\n.pc-chat p { margin: 0 0 .3em .6em; font-size: 1.5em; }\n.pc-chat p.new { line-height: 1.25; }\n.pc-send { flex: none; display: flex; align-items: center; justify-content: space-between; gap: 1em; padding: .4em .5em; color: #555; font-style: italic; }\n.pc-send span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pc-send .pc-btn { font-style: normal; color: #000; }\n.pc-paint { flex: 1; min-height: 0; display: flex; }\n.pc-tools { flex: none; align-self: flex-start; display: grid; grid-template-columns: 1fr 1fr; padding: .3em; gap: .1em; }\n.pc-tools span { display: grid; place-items: center; width: 1.6em; height: 1.6em; border: 1px solid; border-color: #fff #9a9786 #9a9786 #fff; }\n.pc-tools span.on { background: #fff; border-color: #9a9786 #fff #fff #9a9786; }\n.pc-page { display: flex; flex-wrap: wrap; align-content: center; justify-content: center; align-items: center; gap: 0 .9em; }\n.pc-page span { display: inline-block; white-space: nowrap; line-height: 1.12; }\n.pc-colors { flex: none; display: grid; grid-template-columns: repeat(8, 1.05em); gap: .12em; padding: .2em .5em .35em 4.2em; }\n.pc-colors i { height: 1.05em; border: 1px solid #777; }\n.pc-dos { flex: 1; min-height: 0; padding: .5em .6em; background: #000; color: #d4d4d4; overflow: hidden; }\n.pc-dos p { margin: 0 0 .4em; font-size: 1.25em; line-height: 1.25; }\n.pc-dos p:not(.new) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pc-dos p.new { color: #fff; overflow-wrap: anywhere; }\n.pc-nav { flex: none; display: flex; align-items: center; gap: .45em; padding: .2em .5em; border-top: 1px solid #fff; border-bottom: 1px solid #cbc7b8; overflow: hidden; }\n.pc-nav span { flex: 1; min-width: 0; padding: .16em .5em; background: #fff; border: 1px solid #7f9db9; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.pc-web { display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; background: repeating-linear-gradient(45deg, #fffbe0 0 .6em, #fff5c4 .6em 1.2em); }\n.pc-web marquee { width: 100%; color: #c00; font-weight: 700; }\n.pc-web .big { width: 100%; }\n.pc-web .big span, .pc-vis .big span { display: inline-block; }\n.pc-web small { font-size: 1em; color: #00c; }\n.pc-player { background: #1c3f86; }\n.pc-vis { position: relative; flex: 1; min-height: 0; margin: .4em; display: grid; place-items: center; background: #000; overflow: hidden; }\n.pc-vis .bars { position: absolute; inset: 0; display: flex; align-items: flex-end; gap: .2em; opacity: .55; }\n.pc-vis .bars i { flex: 1; height: 80%; transform-origin: 50% 100%; animation: pc-bars .6s ease-in-out infinite alternate; }\n@keyframes pc-bars { from { transform: scaleY(.12); } to { transform: scaleY(1); } }\n.pc-vis .big { position: absolute; inset: .4em 1em; color: #fff; text-align: center; text-shadow: 0 0 .12em #000, .05em .05em .1em #000, 0 0 .4em #000; }\n.pc-keys { flex: none; position: relative; display: flex; align-items: center; gap: .5em; padding: .9em .7em .35em; background: linear-gradient(#6f9be6, #2a55a8 45%, #1c3f86); }\n.pc-keys .run { position: absolute; left: .7em; right: .7em; top: .35em; height: .3em; border-radius: .2em; background: #0d2250; }\n.pc-keys .run i { position: absolute; top: -.2em; left: 0; width: .7em; height: .7em; margin-left: -.35em; border-radius: 50%; background: #d8ffb0; transition: left .3s; }\n.pc-sheet { flex: 1; min-height: 0; padding: .6em 1.6em 0; background: #9a9a94; display: flex; }\n.pc-art { flex: 1; min-width: 0; padding: .15em .3em; background: #fff; box-shadow: .1em .1em .3em #0006; display: grid; align-content: center; overflow: hidden; }\n.pc-art .pc-in { display: flex; flex-wrap: wrap; justify-content: center; gap: .02em .24em; line-height: 1.15; }\n.pc-art span { display: inline-block; white-space: nowrap; padding: .04em; -webkit-background-clip: text; background-clip: text; color: transparent; }\n.pc-fly { flex: none; position: relative; display: flex; justify-content: space-between; align-items: center; padding: .5em 3em 0; }\n.pc-fly .page { position: absolute; left: 22%; top: 1.1em; animation: pc-fly 1.1s linear infinite; }\n@keyframes pc-fly { 50% { transform: translate(4.4em, -.8em) rotate(14deg); } to { left: 70%; transform: translate(0, 0); } }\n.pc-text { flex: 1; min-height: 0; padding: 0 1em; display: grid; align-content: center; overflow: hidden; }\n.pc-progress { flex: none; margin: .4em .8em 1em; height: 1.35em; padding: .16em; border: 1px solid #686868; border-radius: .3em; background: #fff; }\n.pc-progress i { display: block; width: 0; height: 100%; transition: width .25s; background: repeating-linear-gradient(90deg, #34c924 0 .6em, #fff .6em .75em); }\n.pc-task { position: absolute; left: 0; right: 0; bottom: 0; height: 2.1em; display: flex; align-items: stretch; color: #fff; background: linear-gradient(#3f8cf3, #245edb 12%, #1f56d0 85%, #1941a5); }\n.pc-start { flex: none; display: flex; align-items: center; gap: .3em; padding: 0 1.1em 0 .6em; margin-right: .6em; border-radius: 0 .8em .8em 0; font: italic 700 1.25em \"Trebuchet MS\", Tahoma, sans-serif; line-height: 1; text-shadow: .08em .08em .1em #143d10; background: linear-gradient(#8fd37c, #3c9a34 14%, #3a9a32 80%, #22701c); }\n.pc-tabs { flex: 1; min-width: 0; display: flex; gap: .2em; padding: .22em 0; }\n.pc-tab { flex: 0 1 11em; min-width: 0; display: flex; align-items: center; gap: .35em; padding: 0 .5em; border-radius: .2em; background: linear-gradient(#6ea6f8, #3c81f3 20%, #3578ea); }\n.pc-tab.on { background: linear-gradient(#17429a, #1e52b7); }\n.pc-tray { flex: none; display: flex; align-items: center; gap: .5em; padding: 0 .8em; border-left: 1px solid #0f3f94; background: linear-gradient(#59c0f7, #139ee9 14%, #1290e0 85%, #0c62ab); }\n.pc-balloon { position: absolute; right: .8em; bottom: 3em; padding: .5em .8em .6em; border: 1px solid #000; border-radius: .6em; background: #ffffe1; box-shadow: .15em .2em .6em #0006; transform-origin: 92% 100%; line-height: 1.25; }\n.pc-balloon::after { content: \"\"; position: absolute; right: 2.4em; bottom: -.62em; width: 1.1em; height: 1.1em; background: #ffffe1; border: solid #000; border-width: 0 1px 1px 0; rotate: 45deg; }\n.pc-balloon b { display: flex; align-items: center; gap: .3em; }\n.pc-blue { position: absolute; inset: 0; z-index: 99999; display: flex; flex-direction: column; justify-content: center; gap: 1.6em; padding: 0 7%; background: #0a18a8; color: #fff; font-family: \"Lucida Console\", \"Courier New\", monospace; line-height: 1.3; }\n.pc-blue p { margin: 0; font-size: 1.2em; }\n.pc-mouse { position: absolute; left: 0; top: 0; z-index: 100000; width: 1.35em; }\n.pc-mouse svg { display: block; width: 100%; filter: drop-shadow(.1em .12em .08em #0007); }\n\n/* --- more styles --- */\n/* 3d-tunnel */\n.kv-m-tun-bg { position: absolute; inset: 0; background: #0d0c13; }\n.kv-m-gate { position: absolute; left: 0; top: 0; transform-origin: 0 0; border: 3px solid rgba(236,232,224,.48); border-radius: 0; background: transparent; will-change: transform, opacity; }\n.kv-m-gcor { position: absolute; width: 10px; height: 10px; background: currentColor; pointer-events: none; }\n.kv-m-gcor.tl { left: -4px; top: -4px; } .kv-m-gcor.tr { right: -4px; top: -4px; }\n.kv-m-gcor.bl { left: -4px; bottom: -4px; } .kv-m-gcor.br { right: -4px; bottom: -4px; }\n.kv-m-tun-w { font-weight: 900; will-change: transform, opacity; }\n\n/* 3d-book */\n.kv-m-book { position: absolute; left: 0; top: 0; transform-origin: 0 0; transform-style: preserve-3d; display: flex; }\n.kv-m-cover { position: absolute; inset: -.26em -.32em; border-radius: 0; background: #1e1824; box-shadow: 8px 10px 0 rgba(0,0,0,.55); border: 3px solid #09080c; }\n.kv-m-bclasp { position: absolute; width: 14px; height: 14px; background: #e6b84c; border: 2px solid #09080c; z-index: 4; pointer-events: none; }\n.kv-m-bclasp.tl { left: -2px; top: -2px; } .kv-m-bclasp.tr { right: -2px; top: -2px; }\n.kv-m-bclasp.bl { left: -2px; bottom: -2px; } .kv-m-bclasp.br { right: -2px; bottom: -2px; }\n.kv-m-ribbon { position: absolute; left: 50%; bottom: -.75em; width: .38em; height: 1.4em; margin-left: -.19em; background: var(--t1); border: 2px solid #09080c; border-top: 0; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%); }\n.kv-m-pg { position: relative; flex: none; background: #faf4e8; color: #1b1610; padding: .55em .65em; display: flex; flex-direction: column; overflow: hidden; backface-visibility: hidden; -webkit-backface-visibility: hidden; border: 2px solid #1b1610; }\n.kv-m-pg-l { border-radius: 0; background: linear-gradient(90deg, #f3ecdd, #faf4e8 78%, #ddd2bc 100%); border-right: 3px solid #1b1610; box-shadow: -4px 0 0 #dfd2b5, -8px 0 0 #c6b692; }\n.kv-m-pg-r { border-radius: 0; background: linear-gradient(270deg, #f3ecdd, #faf4e8 78%, #ddd2bc 100%); box-shadow: 4px 0 0 #dfd2b5, 8px 0 0 #c6b692; }\n.kv-m-pg-hd { flex: none; font: 700 .26em/1 \"KV Tech\", monospace; letter-spacing: .16em; color: #5c5045; margin-bottom: .7em; }\n.kv-m-pg-l .kv-m-pg-hd { text-align: left; }\n.kv-m-pg-r .kv-m-pg-hd { text-align: right; }\n.kv-m-pg-body { flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }\n.kv-m-pg-title { font-weight: 800; line-height: 1.1; color: #1b1610; text-wrap: balance; }\n.kv-m-pg-art { margin-top: .5em; color: #5c5045; font-weight: 600; }\n.kv-m-pg-text { display: flex; flex-wrap: wrap; align-content: center; gap: .1em .18em; line-height: 1.24; }\n.kv-m-pg-w { display: inline-block; padding: .04em .12em; border-radius: 0; transition: none; }\n.kv-m-pg-rule { flex: none; height: .1em; width: 42%; border-radius: 0; margin-top: .5em; border: 1px solid #1b1610; }\n.kv-m-leaf { position: absolute; top: 0; transform-origin: 0 50%; transform-style: preserve-3d; }\n.kv-m-leaf-f, .kv-m-leaf-b { position: absolute; inset: 0; }\n.kv-m-leaf-f { border-radius: 0; background: linear-gradient(270deg, #f3ecdd, #faf4e8 78%, #d8ccb3 100%); }\n.kv-m-leaf-b { border-radius: 0; background: linear-gradient(90deg, #f3ecdd, #faf4e8 78%, #d8ccb3 100%); }\n\n/* 3d-domino */\n.kv-m-floor { position: absolute; left: 0; top: 0; transform-origin: 0 0; background: repeating-conic-gradient(rgba(255,255,255,.11) 0 25%, rgba(0,0,0,.14) 0 50%) 0 0 / var(--g) var(--g); -webkit-mask: radial-gradient(50% 50% at 50% 50%, #000 18%, transparent 74%); mask: radial-gradient(50% 50% at 50% 50%, #000 18%, transparent 74%); }\n.kv-m-slab { position: absolute; left: 0; top: 0; transform-origin: 50% 100%; display: grid; place-items: center; border: 3px solid #121016; border-bottom-width: 8px; border-radius: 0; padding: .2em .35em; backface-visibility: visible; will-change: transform, opacity; }\n.kv-m-slab-n { position: absolute; left: .48em; top: .36em; font: 700 .22em/1 \"KV Tech\", monospace; opacity: .62; letter-spacing: .08em; }\n.kv-m-slab-rule { position: absolute; left: .3em; right: .3em; top: 26%; height: 0; border-top: 2px dashed currentColor; opacity: .28; pointer-events: none; }\n.kv-m-slab-t { line-height: 1.05; white-space: nowrap; }\n\n/* prism-split */\n.kv-m-optics { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }\n.kv-m-inray { position: absolute; right: 50%; top: 50%; width: 52%; height: 2.5px; transform: translateY(-50%); opacity: .78; }\n.kv-m-prism-tri { position: absolute; left: 50%; top: 50%; width: 7.4em; height: 6.4em; opacity: .9; }\n.kv-m-prism-tri svg { display: block; width: 100%; height: 100%; }\n.kv-m-outray { position: absolute; left: 50%; top: 50%; width: 58%; height: 3px; transform-origin: 0 50%; opacity: .76; filter: blur(.04em); }\n.kv-m-trail { position: absolute; left: 50%; top: calc(50% - 3.35em); transform: translate(-50%, -50%); max-width: 86%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 700 .7em/1.2 \"KV Tech\", sans-serif; color: var(--fg); opacity: .72; }\n.kv-m-prism { display: grid; place-items: center; }\n.kv-m-prism-g { position: absolute; left: 0; top: 0; white-space: nowrap; opacity: .7; mix-blend-mode: screen; }\n.kv-paper .kv-m-prism-g { mix-blend-mode: multiply; opacity: .52; }\n.kv-m-prism-main { position: relative; white-space: nowrap; color: #fff; text-shadow: 0 .04em .22em rgba(0,0,0,.55); }\n.kv-paper .kv-m-prism-main { color: #18121e; text-shadow: none; }\n\n/* neon-sign */\n.kv-m-brick-wall { position: absolute; inset: 0; background-color: #161316; background-image: linear-gradient(335deg, #1b171b 23px, transparent 23px), linear-gradient(155deg, #1b171b 23px, transparent 23px), linear-gradient(335deg, #1e191d 23px, transparent 23px), linear-gradient(155deg, #1e191d 23px, transparent 23px); background-size: 58px 58px; background-position: 0 2px, 4px 35px, 29px 31px, 34px 6px; box-shadow: inset 0 0 120px rgba(0,0,0,.85); }\n.kv-m-neon-spill { position: absolute; inset: 0; pointer-events: none; }\n.kv-m-neon-mount { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .38em; padding: .9em .6em; }\n.kv-m-neon-rail { position: absolute; left: 4%; right: 4%; height: .09em; background: linear-gradient(#2c282b, #0e0c0f); box-shadow: 0 2px 6px rgba(0,0,0,.8); pointer-events: none; }\n.kv-m-neon-rail.top { top: 38%; }\n.kv-m-neon-rail.bot { bottom: 38%; }\n.kv-m-neon-trail { position: relative; z-index: 2; max-width: 92%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 700 .56em/1.3 \"KV Tech\", sans-serif; opacity: .9; }\n.kv-m-neon-slot { position: relative; z-index: 2; display: grid; place-items: center; width: 100%; }\n.kv-m-neon-w { white-space: nowrap; line-height: 1.06; }\n.kv-m-neon-tube { position: relative; z-index: 2; width: 64%; height: .14em; border-radius: 9em; margin-top: .18em; }\n.kv-m-boot { position: absolute; top: 50%; width: .38em; height: .28em; margin-top: -.14em; background: #141214; border: 1px solid #353035; border-radius: .05em; }\n.kv-m-boot.l { left: -.12em; }\n.kv-m-boot.r { right: -.12em; }\n\n/* fireworks */\n.kv-m-fw { text-shadow: 0 4px 20px rgba(0,0,0,.72); }\n.kv-paper .kv-m-fw { text-shadow: 0 2px 12px rgba(255,255,255,.75); }\n\n/* comic-strip */\n.kv-m-comic-bg { position: absolute; inset: 0; background: radial-gradient(color-mix(in srgb, var(--t0) 20%, transparent) .09em, transparent .1em) 0 0 / .46em .46em, #f5eedb; }\n.kv-m-comic { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: grid; gap: .24em; }\n.kv-m-panel { position: relative; display: grid; place-items: center; background: var(--pcol); color: var(--ton); border: .1em solid #111; box-shadow: .14em .14em 0 #111; padding: .2em .32em; overflow: hidden; transition: opacity .2s, transform .25s cubic-bezier(.34,1.56,.64,1); }\n.kv-m-panel.empty { background: #f9f3e4; border: 2px solid rgba(20,16,12,.32); box-shadow: none; }\n.kv-m-panel.empty .kv-m-ptxt, .kv-m-panel.empty .kv-m-burst { opacity: 0; }\n.kv-m-panel.now { z-index: 5; box-shadow: .2em .2em 0 #111; background: repeating-conic-gradient(from 0deg, var(--pcol) 0deg 15deg, color-mix(in srgb, var(--pcol) 80%, #fff) 15deg 30deg); }\n.kv-m-pnum { position: absolute; left: .4em; top: .3em; font: 700 .22em/1 \"KV Tech\", sans-serif; opacity: .45; color: #14100c; }\n.kv-m-panel:not(.empty) .kv-m-pnum { color: var(--ton); opacity: .65; }\n.kv-m-ptxt { position: relative; z-index: 2; white-space: nowrap; line-height: 1.05; }\n.kv-m-burst { position: absolute; right: .26em; top: .14em; font: 900 .44em/1 \"KV Archivo\", sans-serif; font-style: normal; width: 1.35em; height: 1.35em; display: grid; place-items: center; background: #fff; color: #111; border: .09em solid #111; border-radius: 50%; }\n\n/* wave-ribbon */\n.kv-m-wave-w { font-weight: 800; line-height: 1.05; }\n.kv-m-wave-bar { position: absolute; left: 0; right: 0; bottom: -.12em; height: .1em; border-radius: 0; background: var(--wcol); opacity: 0; transform: scaleX(.2); transition: opacity .2s, transform .28s cubic-bezier(.16,1,.3,1); }\n.kv-m-wave-w.now .kv-m-wave-bar { opacity: 1; transform: scaleX(1); }\n\n/* magazine */\n.kv-m-mag { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); background: #f6f1e6; color: #161412; display: flex; flex-direction: column; padding: .58em .78em; box-shadow: 0 .45em 1.9em rgba(0,0,0,.46); overflow: hidden; }\n.kv-m-mag-hd, .kv-m-mag-ft { flex: none; display: flex; align-items: center; justify-content: space-between; gap: .6em; font: 700 .26em/1 \"KV Tech\", sans-serif; letter-spacing: .18em; color: #4f4841; }\n.kv-m-mag-hd { padding: .38em 0 .48em; border-top: 3px solid #161412; border-bottom: 1px solid #161412; }\n.kv-m-mag-art { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.kv-m-mag-ft { padding-top: .48em; border-top: 1px solid rgba(22,20,18,.32); }\n.kv-m-mag-ft span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.kv-m-mag-pg { flex: none; font-weight: 800; color: #161412; }\n.kv-m-mag-body { position: relative; flex: 1; min-height: 0; display: grid; place-items: center; overflow: hidden; padding: .4em 0; }\n.kv-m-mag-quote { position: absolute; left: -.04em; top: -.04em; font: 800 4.6em/1 \"KV Bodoni\", Georgia, serif; color: rgba(22,20,18,.075); pointer-events: none; font-style: normal; }\n.kv-m-mag-words { position: relative; z-index: 2; display: flex; flex-wrap: wrap; justify-content: center; align-items: baseline; align-content: center; gap: .08em .22em; text-align: center; line-height: 1.15; }\n.kv-m-mag-w { display: inline-block; padding: .04em .14em; border-radius: 0; transition: opacity .2s, background .2s, color .2s; }\n\n/* arcade */\n.kv-m-arc { position: absolute; inset: 0; padding: .48em; background: #0d0e12; display: flex; }\n.kv-m-crt { position: relative; flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; border: .16em solid #252832; border-radius: .14em; overflow: hidden; background: #05060a; box-shadow: inset 0 0 1.8em rgba(0,0,0,.92); }\n.kv-m-hud, .kv-m-arc-ft { flex: none; display: flex; align-items: center; justify-content: space-between; gap: .5em; padding: .52em .85em; font: 700 .38em/1 \"KV Tech\", monospace; letter-spacing: .12em; color: #f6f4ff; background: #090b10; z-index: 3; }\n.kv-m-hud { border-bottom: 2px solid #202430; }\n.kv-m-hud .mid { color: #ffd166; }\n.kv-m-hud .hp { color: #ff4d6d; letter-spacing: .2em; }\n.kv-m-arc-field { position: relative; flex: 1; min-height: 0; display: grid; place-items: center; padding: .55em .75em; overflow: hidden; }\n.kv-m-arc-stars i { position: absolute; width: 2px; height: 2px; border-radius: 0; opacity: .78; }\n.kv-m-arc-stars i.big { width: 3px; height: 3px; }\n.kv-m-arc-txt { position: relative; z-index: 2; display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: .1em .24em; text-align: center; line-height: 1.22; }\n.kv-m-arc-w { display: inline-block; padding: 0 .06em; }\n.kv-m-arc-banner { position: absolute; top: .5em; left: 50%; transform: translateX(-50%); font: 700 .4em/1 \"KV Tech\", monospace; letter-spacing: .18em; padding: .35em .85em; background: #ffd166; color: #12080a; z-index: 3; }\n.kv-m-hazard { position: absolute; left: 0; right: 0; height: .36em; background: repeating-linear-gradient(-45deg, #ffc400 0 .42em, #111 .42em .84em); z-index: 2; }\n.kv-m-hazard.top { top: 0; }\n.kv-m-hazard.bot { bottom: 0; }\n.kv-m-arc-ready { position: absolute; top: .75em; left: 50%; transform: translateX(-50%); font: 700 .38em/1 \"KV Tech\", monospace; letter-spacing: .2em; color: #ffc400; z-index: 3; }\n.kv-m-ship { position: absolute; bottom: .28em; width: 1.25em; height: 1.02em; transform: translateX(-50%); transition: left .24s cubic-bezier(.16,1,.3,1); z-index: 3; }\n.kv-m-ship svg { display: block; width: 100%; height: 100%; image-rendering: pixelated; }\n.kv-m-laser { position: absolute; top: 68%; bottom: 1.22em; width: 3px; transform: translateX(-50%); border-radius: 0; opacity: .82; z-index: 1; transition: left .24s cubic-bezier(.16,1,.3,1); }\n.kv-m-plus { position: absolute; font: 700 .46em/1 \"KV Tech\", monospace; z-index: 4; pointer-events: none; text-shadow: 0 2px 0 #000; }\n.kv-m-arc-ft { border-top: 2px solid #202430; }\n.kv-m-arc-ft .tit { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; opacity: .78; }\n.kv-m-arc-ft .coin { flex: none; color: #ffc400; animation: kv-blink 1.1s steps(1) infinite; }\n.kv-m-scan { position: absolute; inset: 0; pointer-events: none; z-index: 5; background: repeating-linear-gradient(0deg, rgba(0,0,0,.22) 0 1px, transparent 1px 4px); }\n\n/* cinema */\n.kv-m-cin { position: absolute; inset: 0; display: flex; align-items: stretch; background: #0e0610; overflow: hidden; }\n.kv-m-curtain { flex: none; width: 1.6em; background: repeating-linear-gradient(90deg, #4f0815 0 .24em, #8a1026 .24em .48em, #5f0a1b .48em .7em); box-shadow: inset 0 0 .9em rgba(0,0,0,.65); position: relative; z-index: 2; }\n.kv-m-curtain::after { content: \"\"; position: absolute; left: 0; right: 0; top: 64%; height: .14em; background: linear-gradient(90deg, #c99728, #ffe588, #b5821d); }\n.kv-m-cin-mid { flex: 1; min-width: 0; display: flex; flex-direction: column; padding: .48em .55em; gap: .38em; }\n.kv-m-marquee { flex: none; text-align: center; background: #260d18; border: .08em solid #d9a73e; border-radius: .2em; padding: .24em .4em; }\n.kv-m-marquee b { display: block; font: 700 .38em/1.4 \"KV Tech\", sans-serif; letter-spacing: .22em; color: #ffe7a3; }\n.kv-m-bulbs { height: .24em; margin: 0 .1em; background: radial-gradient(circle, #fff5b8 38%, #ffb703 52%, transparent 60%) 0 50% / .46em .24em round no-repeat; filter: drop-shadow(0 0 .14em #ffc400); animation: kv-m-bulbs .9s steps(2) infinite; }\n@keyframes kv-m-bulbs { 50% { opacity: .62; filter: drop-shadow(0 0 .06em #ffb703); } }\n.kv-m-board { flex: 1; min-height: 0; position: relative; display: grid; place-items: center; padding: .45em .55em; border: .12em solid #2c1e16; border-radius: .16em; background: repeating-linear-gradient(0deg, transparent 0 1.38em, rgba(40,26,14,.14) 1.38em 1.43em), radial-gradient(90% 90% at 50% 50%, #fff8e2, #eadbb6); box-shadow: 0 0 .8em rgba(255,222,140,.22); overflow: hidden; }\n.kv-m-screen { flex: 1; min-height: 0; position: relative; display: grid; place-items: center; padding: .55em .65em; border: .1em solid #332028; background: radial-gradient(75% 70% at 50% 45%, #1c162b, #08050d 85%); overflow: hidden; }\n.kv-m-proj { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(118deg, rgba(255,244,200,.14) 0%, transparent 46%); }\n.kv-m-clap { position: absolute; top: .55em; left: 50%; transform: translateX(-50%); font: 700 .3em/1 \"KV Tech\", sans-serif; letter-spacing: .2em; color: #ffe59e; opacity: .78; }\n.kv-m-cin-txt { position: relative; z-index: 2; display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: .1em .2em; text-align: center; line-height: 1.3; }\n.kv-m-cin-w { display: inline-block; padding: .04em .14em; border-radius: .08em; transition: opacity .22s, background .2s, color .2s; }\n.kv-m-cin-ft { flex: none; text-align: center; font: 700 .3em/1.2 \"KV Tech\", sans-serif; letter-spacing: .12em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; opacity: .82; }\n@media (max-width: 600px) { .kv-m-curtain { width: .68em; } }\n\n/* turntable */\n.kv-m-tt { position: absolute; inset: 0; display: flex; flex-direction: column; gap: .42em; padding: .5em .58em; background: repeating-linear-gradient(0deg, rgba(255,255,255,.018) 0 1px, transparent 1px 3px), #1a1817; }\n.kv-m-tt-main { flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; gap: .7em; }\n.kv-m-tt.tall .kv-m-tt-main { flex-direction: column; gap: .48em; }\n.kv-m-disc-wrap { position: relative; flex: none; display: grid; place-items: center; }\n.kv-m-vinyl { position: relative; width: 100%; height: 100%; border-radius: 50%; display: grid; place-items: center; background: conic-gradient(from 25deg, #0d0d0f 0deg, #282726 36deg, #0e0e10 80deg, #131315 168deg, #2e2c2a 212deg, #0e0e10 256deg, #0d0d0f 360deg); box-shadow: 0 .25em 1.1em rgba(0,0,0,.65), inset 0 0 0 .1em rgba(255,255,255,.08); animation: kv-m-spin 5.4s linear infinite; }\n.kv-m-vinyl::before { content: \"\"; position: absolute; inset: 5%; border-radius: 50%; background: repeating-radial-gradient(circle, transparent 0 3px, rgba(255,255,255,.055) 3px 4px); }\n.kv-m-strobe { position: absolute; inset: 2%; border-radius: 50%; border: .08em dotted rgba(218,205,176,.5); pointer-events: none; }\n@keyframes kv-m-spin { to { transform: rotate(360deg); } }\n.kv-m-label { position: relative; width: 34%; height: 34%; border-radius: 50%; display: grid; place-items: center; border: 1px solid rgba(255,255,255,.28); box-shadow: 0 0 .35em rgba(0,0,0,.5); }\n.kv-m-hole { width: 18%; height: 18%; border-radius: 50%; background: #141210; border: 1px solid rgba(255,255,255,.35); }\n.kv-m-arm { position: absolute; right: -4%; top: 1%; width: 36%; height: 74%; transform-origin: 64% 12%; transition: transform .42s cubic-bezier(.16,1,.3,1); pointer-events: none; z-index: 3; filter: drop-shadow(0 4px 8px rgba(0,0,0,.6)); }\n.kv-m-arm svg { display: block; width: 100%; height: 100%; }\n.kv-m-sleeve { flex: 1; min-width: 0; min-height: 0; align-self: stretch; max-width: 9.2em; display: flex; flex-direction: column; padding: .52em .62em; background: #f3ede1; color: #181614; border: 1px solid #d5ccb9; border-radius: 0; box-shadow: 0 .3em 1.1em rgba(0,0,0,.45); overflow: hidden; }\n.kv-m-tt.tall .kv-m-sleeve { max-width: none; }\n.kv-m-tt-meta { flex: none; display: flex; align-items: center; justify-content: space-between; gap: .5em; font: 700 .26em/1.2 \"KV Tech\", sans-serif; letter-spacing: .12em; color: #5b554e; padding-bottom: .42em; border-bottom: 1px solid #c9bfae; }\n.kv-m-tt-meta b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #181614; }\n.kv-m-tt-meta span { flex: none; opacity: .8; }\n.kv-m-tt-body { flex: 1; min-height: 0; display: grid; place-items: center; padding: .35em 0; overflow: hidden; }\n.kv-m-tt-txt { display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: .08em .18em; text-align: center; line-height: 1.24; }\n.kv-m-tt-w { display: inline-block; padding: .04em .12em; border-radius: 0; transition: opacity .2s, background .18s, color .18s; }\n.kv-m-vu { flex: none; display: flex; flex-direction: column; gap: .18em; padding: .32em .55em; background: #100f0e; border: 1px solid #35312d; border-radius: .08em; }\n.kv-m-vu-row { display: flex; align-items: center; gap: .16em; }\n.kv-m-vu-row small { flex: none; width: 1.1em; font: 700 .26em/1 \"KV Tech\", monospace; color: #c7beb1; }\n.kv-m-vu-row i { flex: 1; height: .24em; border-radius: 0; transition: opacity .18s ease; }\n\n/* 3d-cassette */\n.kv-m-cas-rig { position: absolute; left: 0; top: 0; transform-style: preserve-3d; will-change: transform; }\n.kv-m-cas-slice { position: absolute; inset: 0; border-radius: .28em; border: 1px solid #2b2933; pointer-events: none; }\n.kv-m-cas-front { position: absolute; inset: 0; transform: translateZ(0); }\n.kv-m-cas-px { display: block; width: 100%; height: 100%; image-rendering: pixelated; image-rendering: crisp-edges; filter: drop-shadow(0 .45em 1.0em rgba(0,0,0,.62)); }\n.kv-m-cas-label { position: absolute; left: 8.6%; right: 8.6%; top: 19.6%; height: 18.8%; display: flex; flex-direction: column; justify-content: center; padding: .1em .22em; pointer-events: none; }\n.kv-m-cas-meta { flex: none; display: flex; justify-content: space-between; font: 700 .17em/1 \"KV Tech\", monospace; letter-spacing: .1em; color: #3a3740; opacity: .88; margin-bottom: .1em; }\n.kv-m-cas-txt-box { flex: 1; min-height: 0; display: grid; place-items: center; overflow: hidden; }\n.kv-m-cas-txt { display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: .06em .16em; text-align: center; line-height: 1.15; }\n.kv-m-cas-w { display: inline-block; padding: .04em .1em; border-radius: 0; transition: opacity .16s, background .16s, color .16s; }\n.kv-m-cas-pop { position: absolute; left: 50%; bottom: -.52em; padding: .1em .38em; border: 2px solid #09080c; border-radius: 0; white-space: nowrap; line-height: 1.02; pointer-events: none; }\n\n/* vinyl-fly */\n.kv-m-vfly-stage { position: absolute; left: 0; top: 0; transform-style: preserve-3d; }\n.kv-m-vfly-disc { position: relative; width: 100%; height: 100%; border-radius: 50%; display: grid; place-items: center; background: conic-gradient(from 18deg, #0b0b0d 0deg, #27272c 34deg, #0c0c0f 76deg, #111114 160deg, #2c2b30 208deg, #0c0c0f 252deg, #0b0b0d 360deg); box-shadow: 0 .45em 1.45em rgba(0,0,0,.78), inset 0 0 0 2px rgba(255,255,255,.08); animation: kv-m-spin 7.2s linear infinite; }\n.kv-m-vfly-disc::before { content: \"\"; position: absolute; inset: 4.5%; border-radius: 50%; background: repeating-radial-gradient(circle, transparent 0 3px, rgba(255,255,255,.065) 3px 4px); }\n.kv-m-vfly-deadwax { position: absolute; inset: 31%; border-radius: 50%; border: 1px solid rgba(255,255,255,.08); pointer-events: none; }\n.kv-m-vfly-svg { position: absolute; inset: 0; pointer-events: none; }\n.kv-m-vfly-svg svg { display: block; width: 100%; height: 100%; }\n.kv-m-vfly-label { position: relative; width: 32%; height: 32%; border-radius: 50%; display: grid; place-items: center; border: 1.5px solid rgba(255,255,255,.28); box-shadow: 0 0 .4em rgba(0,0,0,.6); }\n.kv-m-vfly-rpm { position: absolute; bottom: 16%; font: 700 .22em/1 \"KV Tech\", monospace; letter-spacing: .08em; color: #fff; }\n.kv-m-vfly-hole { width: 18%; height: 18%; border-radius: 50%; background: #0e0e11; border: 1px solid rgba(255,255,255,.35); }\n.kv-m-vfly-layer { position: absolute; inset: 0; pointer-events: none; z-index: 5; }\n.kv-m-vfly-words { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: .16em .26em; text-align: center; line-height: 1.18; }\n.kv-m-vfly-w { display: inline-block; padding: .08em .22em; border-radius: 0; transition: background .2s, color .2s, opacity .18s; }\n\n/* email-inbox */\n.kv-m-mail { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; flex-direction: column; border: 1px solid #c6ccd6; border-radius: .14em; background: #fff; box-shadow: 0 .48em 1.75em rgba(0,0,0,.48); overflow: hidden; color: #15171e; }\n.kv-m-mail-bar { flex: none; display: flex; align-items: center; gap: .55em; padding: .42em .65em; background: #eaedf2; border-bottom: 1px solid #cfd5df; color: #20242d; }\n.kv-m-mail-title { flex: 1; min-width: 0; display: flex; align-items: center; gap: .32em; font: 700 .36em/1 \"KV Tech\", sans-serif; letter-spacing: .1em; }\n.kv-m-mail-ico { display: inline-flex; width: 1.3em; height: 1.3em; color: #2a2f3a; }\n.kv-m-mail-ico svg { width: 100%; height: 100%; }\n.kv-m-mail-tools { flex: none; display: flex; align-items: center; gap: .45em; color: #5b6270; }\n.kv-m-mail-tools svg { width: .52em; height: .52em; display: block; }\n.kv-m-mail-right { flex: none; display: flex; align-items: center; }\n.kv-m-mail-badge { min-width: 1.6em; height: 1.5em; padding: 0 .42em; border-radius: 2px; display: grid; place-items: center; font: 700 .3em/1 \"KV Tech\", sans-serif; background: #1e232e; color: #fff; }\n.kv-m-mail-body { flex: 1; min-height: 0; display: flex; }\n.kv-m-mail.tall .kv-m-mail-body { flex-direction: column; }\n.kv-m-mail-list { flex: none; width: 42%; display: flex; flex-direction: column; background: #f5f6f9; border-right: 1px solid #d7dce4; overflow: hidden; }\n.kv-m-mail.tall .kv-m-mail-list { width: 100%; border-right: 0; border-bottom: 1px solid #d7dce4; }\n.kv-m-mail-row { position: relative; display: flex; flex-direction: column; gap: .14em; padding: .42em .5em; border-bottom: 1px solid #e1e5ec; border-left: 3px solid transparent; opacity: .74; min-width: 0; }\n.kv-m-mail-row.now { background: #ffffff; opacity: 1; }\n.kv-m-mail-rtop { display: flex; justify-content: space-between; align-items: center; gap: .3em; font: 700 .26em/1.15 \"KV Tech\", sans-serif; }\n.kv-m-mail-who { display: flex; align-items: center; gap: .26em; min-width: 0; }\n.kv-m-mail-renv { flex: none; display: inline-flex; width: 1.15em; height: 1.15em; color: #1b1f29; }\n.kv-m-mail-renv svg { width: 100%; height: 100%; }\n.kv-m-mail-who b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: #15171e; }\n.kv-m-mail-rtop small { flex: none; color: #677080; font-weight: 600; }\n.kv-m-mail-rsubj { font: 500 .28em/1.2 \"KV Tech\", sans-serif; color: #434957; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kv-m-mail-pane { flex: 1; min-width: 0; min-height: 0; display: flex; flex-direction: column; padding: .56em .68em; background: #ffffff; }\n.kv-m-mail-head { flex: none; display: flex; flex-direction: column; gap: .14em; padding-bottom: .44em; border-bottom: 1px solid #dce1e8; }\n.kv-m-mail-from { font: 600 .25em/1.2 \"KV Tech\", sans-serif; color: #626a78; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kv-m-mail-subj { font: 800 .36em/1.2 \"KV Tech\", sans-serif; color: #15171e; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.kv-m-mail-msg-area { flex: 1; min-height: 0; display: grid; place-items: center; overflow: hidden; padding: .34em 0; }\n.kv-m-mail-msg { display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: .12em .22em; text-align: center; line-height: 1.24; }\n.kv-m-mail-w { display: inline-block; padding: .05em .15em; border-radius: 2px; transition: opacity .18s, background .18s, color .18s; }\n.kv-m-mail-flyer { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 7.4em; min-height: 2.6em; display: flex; flex-direction: column; justify-content: flex-end; padding: .85em .55em .42em; background: #f8f3e8; border: 1px solid #c5bda9; border-radius: 2px; box-shadow: 0 .35em 1.1em rgba(0,0,0,.38); z-index: 10; pointer-events: none; overflow: hidden; }\n.kv-m-mail-flap { position: absolute; left: 0; right: 0; top: 0; width: 100%; height: 1.35em; }\n.kv-m-mail-stamp { position: absolute; right: .42em; top: .36em; width: .52em; height: .62em; border: 2px dotted #f8f3e8; z-index: 2; }\n.kv-m-mail-fltxt { position: relative; z-index: 2; min-width: 0; display: flex; flex-direction: column; gap: .08em; }\n.kv-m-mail-fltxt b { font: 700 .21em/1 \"KV Tech\", sans-serif; letter-spacing: .12em; color: #5b5448; }\n.kv-m-mail-fltxt span { font: 700 .28em/1.15 \"KV Tech\", sans-serif; color: #191815; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n\n/* wave director hud */\n#animated-lyrics { transition: background-color .7s ease, color .5s ease; }\n.kv-wave-hud { display: flex; align-items: center; gap: 10px; width: 100%; padding: 6px 10px; border: 1px solid rgba(255,255,255,.16); background: rgba(12,13,20,.74); backdrop-filter: blur(8px); }\n.kv-wave-hud[hidden] { display: none; }\n.kv-wave-bars { flex: 1; min-width: 0; height: 22px; display: flex; align-items: flex-end; gap: 2px; }\n.kv-wave-bars i { flex: 1; min-width: 1px; border-radius: 1px; opacity: .34; transition: opacity .25s ease, transform .25s ease; }\n.kv-wave-bars i.on { opacity: .95; }\n.kv-wave-info { flex: none; font: 700 11px/1 \"KV Tech\", sans-serif; letter-spacing: .04em; color: #f3f1ec; white-space: nowrap; }\n#animated-lyrics .kv-groups .kv-btn[data-style=\"wave\"] { border-color: #2ef2b8; }\n#animated-lyrics .kv-groups .kv-btn[data-style=\"wave\"][aria-pressed=\"true\"] { background: #2ef2b8; border-color: #2ef2b8; color: #051412; }\n\n\n/* cast & tv receiver */\n.kv-btn.casting { background: #2ef2b8 !important; border-color: #2ef2b8 !important; color: #051412 !important; }\n.kv-tv .kv-ui, .kv-tv .kv-tools [data-a=\"cast\"] { opacity: 0; pointer-events: none; }\n.kv-tv:hover .kv-ui { opacity: 1; pointer-events: auto; }\n.kv-cast-modal { position: fixed; inset: 0; z-index: 100010; background: rgba(5,6,10,.82); backdrop-filter: blur(12px); display: grid; place-items: center; padding: 20px; font-family: \"KV Tech\", sans-serif; }\n.kv-cast-modal[hidden] { display: none; }\n.kv-cast-card { background: #13151f; border: 2px solid #3a4056; width: min(480px, 94vw); max-height: 90vh; overflow-y: auto; color: #f3f1ec; display: flex; flex-direction: column; gap: 14px; padding: 20px; box-shadow: 0 10px 30px rgba(0,0,0,.6); }\n.kv-cast-head { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #2a2f42; padding-bottom: 10px; }\n.kv-cast-head h3 { margin: 0; font-size: 18px; font-weight: 700; }\n.kv-cast-close { min-width: 32px !important; height: 32px !important; padding: 0 !important; font-size: 16px; }\n.kv-cast-body h4 { margin: 12px 0 6px; font-size: 13px; text-transform: uppercase; letter-spacing: .05em; color: #ff9d5c; }\n.kv-cast-list { display: flex; flex-direction: column; gap: 6px; }\n.kv-cast-row { display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; background: #1a1d2c; border: 1px solid #2e354a; }\n.kv-cast-dev-info { display: flex; flex-direction: column; }\n.kv-cast-dev-info b { font-size: 14px; }\n.kv-cast-dev-info small { opacity: .6; font-size: 11px; }\n.kv-cast-row .kv-btn { height: 32px !important; font-size: 12px !important; padding: 0 12px !important; }\n.kv-cast-row .kv-btn.active { background: #ff4d6d !important; border-color: #ff4d6d !important; color: #fff !important; }\n.kv-cast-qr-box { display: flex; flex-direction: column; align-items: center; gap: 10px; margin-top: 6px; }\n.kv-cast-qr { width: 170px; height: 170px; background: #fff; padding: 6px; display: grid; place-items: center; }\n.kv-cast-qr svg { width: 100%; height: 100%; }\n.kv-cast-url-row { display: flex; width: 100%; gap: 6px; }\n.kv-cast-url { flex: 1; min-width: 0; background: #0c0e15; border: 1px solid #2e354a; color: #f3f1ec; padding: 6px 10px; font-family: monospace; font-size: 11px; }\n.kv-cast-copy { height: 32px !important; font-size: 12px !important; padding: 0 12px !important; }\n.kv-cast-actions { margin-top: 10px; display: flex; }\n.kv-cast-window { width: 100%; }\n\n/* ---------- Kinetic UI (2.5D spring camera + procedural UI archetypes) ---------- */\n#animated-lyrics.kv-k-host .kv-glow {\n  animation: none;\n  transform: scale(1.08) translateZ(0);\n}\n\n.kv-root.kv-k-root {\n  perspective: none;\n}\n\n.kv-k-vp {\n  position: absolute;\n  inset: 0;\n  overflow: hidden;\n  perspective: 1350px;\n  perspective-origin: 50% 50%;\n  pointer-events: none;\n  -webkit-font-smoothing: antialiased;\n  text-rendering: geometricPrecision;\n}\n\n.kv-k-world {\n  position: absolute;\n  left: 0;\n  top: 0;\n  width: 0;\n  height: 0;\n  transform-style: preserve-3d;\n  transform-origin: 0 0;\n}\n\n.kv-k-line {\n  position: absolute;\n  left: 0;\n  top: 0;\n  backface-visibility: hidden;\n  transition: opacity .16s ease;\n  color: var(--fg);\n}\n\n.kv-k-box {\n  position: relative;\n  opacity: 1;\n  transition: opacity .2s ease;\n  line-height: 1.1;\n  letter-spacing: -.01em;\n}\n\n.kv-k-next .kv-k-box {\n  opacity: .28;\n}\n\n.kv-k-past {\n  opacity: .38;\n}\n\n.kv-k-out {\n  opacity: 0;\n}\n\n.kv-k-w {\n  position: relative;\n  z-index: 1;\n  display: inline-block;\n  opacity: 0;\n}\n\n.kv-k-w.on {\n  opacity: 1;\n}\n\n.kv-k-g {\n  display: inline-block;\n  transform-origin: 50% 85%;\n}\n\n.kv-k-hot {\n  color: inherit;\n}\n";
const FONTS = [{"family": "KV Outfit", "display": "swap", "weight": "100 900", "data": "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"}, {"family": "KV Outfit", "display": "swap", "weight": "100 900", "unicodeRange": "U+0100-02BA, U+1E00-1E9F, U+1EF2-1EFF", "data": "d09GMgABAAAAADaUABQAAAAAfbAAADYgAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoQzG6AMHIF8P0hWQVKCfz9NVkFSUAZgP1NUQVSBHgCECC9sEQgKxji5CQuCWAAw8mQBNgIkA4UsBCAFhRgHIAwHG1V0JWObBbfbgbkCl2xDFMHGAQEkv7aRCGHjAFBo7yj+/+OCGhG35ZmpA4RO7ZyZxmhcz85uUYc64RAIdLO3nPvftXvawqN9veOHPLdapaUOEWMIGrOhm/o1v4owVP7hU5gVyhbn11i8hMPVhxY61vZbqYsBO3ZYKENPnofeE/pzZ9IUCxFfXYB8EHJAc9bsJoQkxEgCBIgRQhLiRhQLooGAN0ARLzUNVafiXE+s5z3riVPas5azynl7tL3vUb5QAz/U+b6TjFLs79jhEsAKRMusq8vAW3ltZ0Se//6gnfv+300DWokLuZmVJAnoYuLFTUoJ9omv7dl690DBby+W1hnAmLhesvaATszBG3gb1M/nZv+niCZoICFILtoQtIZZ2zHR5RO9pc/3vlKzX9WpKPPpkVs5s7PAsSz6HlUrrUqVNpXct126dKJ+nCMWOGCbnayLr8qwasMAfF8xwCxcWtPkb5g0AyJhSNjZBy6RnRqfvSq9ubEidmsCmghMzOvWt1BXE5SZ8ipUpSgm4eF/TStpP71R3fTMJV2K03vWpQCY4cIpA2YTtNOasJqvXl3IqrkUohxiKp5RTsUPOSTEXeaZUAPAbGaAkS9UzVqQwIo0aHMgnI2BM5zhrHFR0WfK4zKF8uzKRUUCJwAMyZnU3RwvUzoHnOQAgxcoAjwpj+gQIseVLIe0znCGJAfZRRdiUYaQqw8hFFXzRVW870Z9+pJ/9JhPXYYQJLVBgrjWvXqf6sbU6zEQis+p7/U0106foqwK1Cw5MLWhnVD63AkYRRqzGOqa2HcvOpTj+SDLlJCI/VcpMOgA/Bsgk0KJoKIgohEgYpAgKGIhGOIgWJIhuLgQfKkQaSQQUjIIBRWEhh7CxAxh5YRw8UL4ZUHkCEDkK4IoUQYRUgNRpwEirAWiVStEu3aITj0QfQYgFlgIsdhSiOVWQawRgVhrI8Rm2yB22Amx216Igw7COOwIjJNOwTjtNAwEAgwgohx02BGLQUCmCCD9/wI2AKZEhUAhwKVTQWQFWLUivL6mNdv6odK6He3b047DvXm4d4527hjnjvXxUh8vEwIKkM/u+ePchJ6omnSngulP09PT2EfykTvzayZhNjWZFX/3L/81BuFMYBLbySlQpEoRisVQOhQVQYeJ0WRd3QIrrA894rKbXv+qJY0/wUmeTxPSpHQ2nUsXMuRMPlPETGfKmRqmlmmI08RL440sYaKJzWYbuUqukWvlOlLS0yrT3dJWZWerlXaxodK0LHNR9sLcZU3drf2ABQKZkEKfGRAomJULn4sLBBiRKICuuXZeGVAO3G2gGyiwgG6WBAKFOWCv/m74qNQaSHrv2JYAs2z3RF4b1GGudfBwaJcyYtCi5bsqQhLFSk0kHgnGJ6ho8GmzDsZnaPZgBBEqegyqJTP0GWlKYAzJ4JvifP1Xin5wpfhEgcGLOzyIG3HhDZx47Te6nhoPGbzwbn3dgRxJ+0Nm39gXEeIVbpr2LqD9OT7F23ja3D0Pz13YgBWmG7R7Yvt512+trbRNamkKN0vvPqD3W3yNt/Gierx23vv2cXRsG4MwA6C3P3bFpljbXxELYnYzeQ/FTuNf/IlL5lPQPIk7cSXOxBhHY2/siM3Nio28YYOk0GnqBKD+Ep+b1+vZfgnD6uA0sYN6JsaVQ2sDWFKD4uTMaqwiUGeEanX5O37r/2g+LB+Xs+YZUK7FxTgZx/uH+ruaTYurGCH3BRU6KAOdf+KX+Bzv4lk8rO58E9XfqB53zDIcwpz+/YnFCSFalPajsibkIxR4yTp9ol8ph1WH6gl9knUWLtegMy5sTAvI28zX/gqgc1NG0lxOeK3rBBHXWiQ1dgz7EnMfiFh1lGfLsG7O0L7vGDKKexVK23ZRXoAFFgnXyBEAR7CBIyjz5HOFV0SEqVtWsDEY1ebZde9jEttkLl5eLYcsVmkBHBP2vor40BBVlGcBpX3rZxhzTfJJqxexXoKW0xcbe/kVDRmFgsSt2ohFH47VC+5bIHYIxYlp1UVvFOZALR/PhVFtzvD1fuhxFumXRk9In0ZAcpvTl1bn4fdLbNEP13i6GHXn0OrnlNLacVIWY4aMyt27hoq4SLCxRG1nRecJoLFLNQ09iobCLNDS/qmVBNzZJsNezLm0P7HsASrHXjXjUlIXCZj0kXHSaQgZbtbX1uHYkZBSTD3AArlZDyNpCDCb+P0DZZh55HLnDJSjNa4QDgvpy+N0Xg+34JYlKsCzkpl/ZdQMWGJjdjng5hLYK5kZJ2vUeY5acnGGXHxOLtZROPXWmsEkcnhZGQmUUHia7vUz0t9vE10SckclQ+hmCEpqerdxjaEnIup+IPTUXjyCNi9ThijNDIShpZH1JTp43iJpb8JiTbwyLEqL84wuuc7QwTYScK1j23yhF2AHPIPfAYAjM9uFrhkoDUXT3l0AU+KXjoq2A9pggWS71Mr6AtNf20o0Yftgk0C6BiTHg/WdJLmyvrgMErO9tAwrKjmf6mZuDyQOL629XuWIMsAVm9wCsAjSrOC/rkkgltEkkCy01zLJJItscpnCNIopp5o6Gmmlg276JPv1S+Ywn8UsZZBVrGEjm690LhywP7A9sD6wPDA/RBKMjUtCTPAJMopc5slnKqws4BJI6ecQkijGK/VB0oqS+wbuzZhf1dNQeGjvPojQuocP9M7NGCqqvL4bzzciP124+3+iO+se4uH/nBGHIbfz6cTuZs5lZ/dZqCsD7rT5PK/ef5Ofobu7e4/mhbtlj1RtPX1P7+PK9oN3AXuQTLhH9OD/ZlsA92vjiw57/7vWBvU+k9Ya5dZDvu7uzyyztDm6+7MrRnyYszXIwW6bw7zgRtf8d3qHTr7b8+MT6PtzcGc6vNK1NHU3U9ddCnSXmm3JTuTiuz+5nZLuJuhOdmQFtmz7NXmg+G47s/s8rm7XtppGg576tKWX76xZeOoioaEtCFZu2OyhrrtHwTI1p/u2980d330aWrcI4iS2u+AbrOIOLui83ySvO7dm/n9636b/9MKt7MVa6nPgf4VCDYWBFSUaHgEFFU0sKRkTMysbOwcnFzcPL79MWUqUKhNSpVqNRn36zTNggYUi1lpnvQ02ehbCVBA5BQh9QXgKEBkF4SgIY0FkFyB0BRE9BhEzBpFWEOqCyC1ACAqCWUAZg+AXBKeAjEGkFASrIDILENQxCNwYBL0gsgoQyoKILwhGQaQXRFJBmAsisSDiCsJWELyCggsVBfeKgyjRwViJ1mrP0asPokSJFZRJJJ6k65PfJ/EAQRXvmYjeG8FoRl8dI5hXFiRI1KuJFTGevQoongMq1PDECCG2YINJdCSSGUWixIR5Pkmjxvd+7I+KiMC3c7hGb4fg8gEjC67QzQW7jRDE1as1bKzV9v0I0Nu71D0b9mSZ25ksC1lLl7XBdVbG/nIk+OfxCKcq/SBQBvDUswOTQsoiE0pBz+2Wnsq8XD6IUBDH7rFHVy/QPxb0G1LwP7DSYsNTJAzOUchqErQgDTgZFXYaDmgn58rkJIBGdNjzcAQi2PcaESFCBKi0mCNuaDYXX4KBU+rqeX6bw8yBd0xRUX0x8kZ1zl01d3R+OJxbcrWoAmR7JcVyD5u9MjSh0ctCzpisumAAvg8MdbSuae3o6urpaWuLtPlDSWWiwasc2766vdSrVlWovRa43YXwjX7YXVNvDRDgbljgVmBFYG5gWggUCsSWmGCvwY+6b2J4fxsXq12upQbGv8mjdHH1IlPO7WCP7on89lTRVO3p9Ons6YKZkpl+SKKIsymilZL10uWyJcpVasMMs3wUsy6i2xjrMWykX4rL0xkmy2xM2p+csDXaWtP2SI6li2xYWiZtUJVqunXNxqWAAN4b9UkMYAjvva0DAMqfiv8yABz7NnfgJTDa3/CMLn21iy89IWNKPksI2KLRJAqUM6sS2EC8CsjOtGHK3aP1fyR5TfgQyDP/BXPz/48BtiXBGo28XYazWREiCf6UTYkQ65tBj9mndQBBAEyOS8ooU4k67RZAACbT5Le6wpfKpgaR6+NwNDtAedqwukUmqbdPLeQHxpFDDD8YYQY7FN/OlDBRBev32qtziYIi4ztOPynCSHJSI44s6uhiijPZyU9xqtOY5qzIxZJcTOW9+qJcrQgGi8FzT7kdvd2b7cDpmwFkhMSHG1GkUUYbYyxxJzdFKUtdmtKeC4WVAsBUjDHxgi+w8Ewj/4z/1zy5c347I+fw2XZWgh/2z++vaUW5arTo1W/AIksss84eBx32nDNe9TNc4exjgMI/qUYhVL4oRaKVICiDVypGEEkFmmpUVWLVoAhhqBOnAVO9eI2SNEvWIhFLE652fJ0EuqXokqpHmj5i84j0kxggs5DUAgqLqSyltITGcjoraa1gsobdelZrOW1ks47DBm5b+O2QKcduAXvl2gOjgN4qZhFe27hs5rFVlp0QYFIoBBMBfk3XQRPY1ZdlQ4Kgqk6tvA6QRmfBuEc4Hy3+qvrR7SgeCDxthgB1Vjdy3BlIN/tWineXztbqqb3PZTA9mGBr0KwJyvUAlG6W7LJUK2tzBMwDXKLjo5BIWmfZmCR721aQMKfZJ0koquIsXST3NgwgL4pRqVaFGk3RzwBiHwWN3xYOKCPqUxKKqkC+1LCppwzuNfsiVwOiSoRzwQsSlkUVMZ2VvK4OZiQWzaPo8VhlCdohQ3e9r7yhrFTLXxTtkZCNtHwcWjlWw8D5yALF41B2RUWUkoJbSOxifOl3VjHEoodAC9qt6HkEeW43iyt5SEenK0grF95c+l7rDq5Tg2seCQBYmkeI7jhKzJsxYVD/EW593Y3bH9F8EgO+NyW3/hl3f0ktdYSYZcyRaBb1pzwRakRyYDRM1MkdCgpKwwoFSkhR2IpQoFIVHEIYGTlKZ4mg08uDiCB3dGI/HGhMQMHsOGSgxdTNMWPKNzaaj4otvcX+SlWXsJxx5vhoFMrGAFHHNGuRG/MCG1brCQ126JwSXcoNWXV0BP5VO9KGuAGFOJ20oxF9zQH1+FdaKtuMQqVnCz3Nhsvyy8aL7fafA9GadJSbB8OF+K+NNaWhlLVL1WuACEljT9xW3FMYa6WoZn7FUjrpVaCd67cYixGVjkulWdzAfjj1LLBcl37fEtkQKZnqBtVxQtk3Jqb0J1CdqQOKuORLtvaburYDiANokMAK1JM5qavCLH6OJ/aSq97Gh0OeS2xJD5Jin0dxBY16FWR39FEZar1/PS+5vGrjQ3ITBWoGPZDNQBvJIDKy66r64VHVrNrT26SzERJIKqQaDcv1as3rlrLDc6qqRR94BzRANsdHRaFAIoPyOb3nieZ5gWIrlU6GmjI4n4FqSW+bEenrF+fcicQvfd5/eXSuLnNKKRR1DvNLQlkQgwn7hVFs7WaaSVM5mhVbQ/CMqpRCXRbquSalVDgmUvB5tcbhjjn9CpZXFnCq2sPjHTN2cas4t6Tbr7GvJ9RTs74XXaD5vPz5CD7qSrNI+btOiALOUCtn6710GkeiarClN8ansA0s9+1RZcTGxZRG21upAimxSf/Fftl2qAR2lf0AwWZofQFPp0V4giSROKeN9C4xzggW01y2ksc5Pu/Y+VommXcukdOHlZviAkS3W4s65JYW1qBpBrR7XuBNNDTv2h28DeF0Ay3PkiFTzhMf0Rwe+dgK+S+iPLanxB1sLnYO+S/b6x74kZO5KR4JiXuG69OjNNbA9Zhf5TIt/RSXdioVu56KW190jVPLAViXenZ0wwGu+Yv56J6NTNjjZy/VV9drV+TkapZX1S7WZ+UsN33bsrxf53V1qorL5f1er2JeUbBb5fIN6Je3fLTcbHhuDOYkNdLNvVq1qTB/U1UInDYVVP3E/SmwVFMd0izNzUnZqqrNjZE7Pswflj53nG6IYBz4kxYlEXwssbD9mCicE5zjeewIe42Fc4izMzqLxvFC7/Vyl+mqajQrAgHtiuq6pbrc0vWeIwuXLHLmhTaVFGyvqc7ftqEoVLY0y7cOat5Wcry4zsCBTcWQkHQgyRVfY8/CorE8zheE9wKQKh5PHseVkn79jIz5pgLJZPkJn0AtyhIoC1xX+X/4jKGgHITP15/0as7kx73Tfs9/wwYOFKbM7OKbo3qR31F/edbiJa99tKi9RObT5w+f6nCnkjaBrX7WIn2oXrMiJ1e9PFS7UJ+19VfWus7NUa8I1S3QZ3PL15bmb6/yyvsLyztULm0uydvGzCsM9qYVU9LnUdbP7MJz726h38G5Vlpe4vWVF5de4/zkrZarigwGjdB7hvemY5g/fJwSSIsvlq4jlob61zQ2oWCefbB5qE3tya3Ncqk7/x9gB9gPRR69RpldKjG7mzXO5qSgwuYr9zsVrZOBpADnkchnKO8MItShn3T+37CG7bN/b3tw/bF/cUarju87X6e2mktlqiKDUVVUJrfQ7unr32ElOuoNplqbw1wzR9/5YkY9yRVLgg4Wjj7Kj1bm9kgd+bo/eH/a/VXLtaDdyd/JX8cRcL77re1YV7kEf6fD2eH7kP+O21hfp7PZa3Wkd73L/8jnbPdrUhp97K8S6YljpwRfrqUanvfVWpomWE6T/WWE/EUEXDxaRHw3SLwXFNIjVJ6b7wbNUytF+e0oph98nvPGOs779Ofu/YzeirgEX7vT8Vcon6OzLcNrKBOZs04cecWcXSJ6HGzur3cp68r1FnuN0VDncBjq6oz36UvxffjuXt6ohXr3B35M0Nue4ezyeZ0d7U6vNij81fdCgC+3Dn+t/T2tvsZkVeTx3/f9Vyk0GJ37FdN/RSUQPC1OW4fPb+uc63RrK9KcWSePnLFnB8VXLEGDus6RoamrMFitIYOuzunQ1VcbEum8pYQ+QncND1I8XBlXn4dzLwKCv9Pp7PT77M7/tsBZZzQ0urDQPcXZuc4qC5VoLfYqvbbG6dLX1xtc6qLU13x/1klN++UF/3+WSBc8HRqK4HSjytXQ2xqaj+/At/bx3vXawp0m8wVvq93e5vPa2lodHkNQZM06sfeMNatM9NgS1KpqnA51dVBvtVXrddV2u762Wm/1DdV8SFH3bfxZIrUpNnZ9LG1hbLS2Rx4CL1fG3eBhBMqrszW5UmmOJqDXFgdVJlOJRlFhYUTO8s5C0ShvlOokM8iUWDIlhUJO3d8LfxSYBePJ4026H18s7QKvRe8TnGClbzck8lgyywvYP8h6VnL3DSviblOuyRL/jhX8v5orapVFf3gP8muIrzt3UUZ5o1L9JK3ft8iJ5nhe3JnPuIBRbQA0D0So6PU7O50P6GZbq02GBofNUFtttA7EmtYcxb+7fORcf+yJ/sqaukzB0xszMzF8R6Bkb/RfVfH9Rf57P83F1Jv8Y/lCpcWrlok6fvAxfm6QCnRujkJTLGjw2bL4cvPOtNS5l330K3MUljKPbj9/v/+6cGA5b8fQmWR6MszKWKZVVdlJvBidqCBTrswsb8yP4ZFsqupSrcroneQclJ0/cD7l4Mv0wy+RWUtZFhlH32AV93D3vfOCD15O+PJlwU/nl3/S9duTmk+A73s2Lb0drticouSyM8lVsf/cR6MUp2+x8DZXxoUqfl/2PQzUwSKxDs6V9m1+7n8R9KxRPP45mMddNj/rNNOOEKyUUVmwiiMykd8jliv8YpqsjGPyZVlTGh4IYZvFHT/C4RwZ53JGNmTkHc5BPv8gR7BJJ7YJKCncp/Yksy+9orq8WZDy6XxWwqf327gUxAXGZCO4n5D/bg4+4QzP2TtzJlH8fGLiuJyZUJDK9H1j+0ckHoEFF1IfiPmq/Dt1Ke183ngypeKLMz8/BDMm2f1yZ+P8slKaUDfPs/FdYw8BOjcE6Dtutx8h9upTdpjTuQWIm3IkRPjRP1QgD/RJhMUlPplbHZ2VF0hfPRy7gkVWDAUl9t2EMVxhwtBD3YNKAtC2/30lZ9EwWNT+eGVvRlroqD6Rndd9Ia8nQkP34LPWXIVL74ojTl7N4YK87DenZp6kesRTdkTMi85I/M9ZRsPNztI0v0GbcjoixOyE9w1JBt023VR9LJLqgzENPZwi+qqPiVQftGvoYc8zu/qIZ/1DyNvdOn6oU/nUQY3YwQBwxT75/ewdUlieHc0/ky5UrncKIPL1ti9UjvYQiPna5q5245ucY+b6ECCZsyreL/w2Dhc6it1fCvwO8USRDi4NT+x6O+Bu1+vE95L5Ib0dZZEy8MimTZdkWTG3I5WfWqfhp9YqbnWIYLFvCqu9bZPBfnOrcvnUSo2h8AIHSycOd5tic4qb7nvMK1r1QR8OPewnbH9M69gKXDq8B3d1O3IgD5H4VRy4P/jsvvLdX3srf6ZGPGfd9FJc/sa1SwCzAouDcmRdIJT4Y452TtQwz7kvNvVQmtMqDMrUPWaE6TVT4nxd0ItiSXlZrVFP9VQ0JZ5Rql3Uy63SzsRhagfFTCD/k0P1ooWFLhtbMwpsM1cQ6oF/qGJTrKXem2pNKK0uLxGNNYTSuKq6Y68LCGJlbxVf3bN0oF7TQ0it2K0GZWukVhX6FGT5MJ0n4ihQuF070oxxZ6R8iMFz6NaLvXUWuFsHCpV9AY2ZdmozI44imMNVcZdVYrQj71V0UHq+ziIDD9QhHg38vtdYLGKDxfp8VD40J9+HWC9i0ELGETBinhLNp16qCaWNVEExNQ9ksXJYH3TFDn7uvFtHgUJlX/Ia5Vf3rRRQXigfIp2DmF+VH6MpqSDn9JgBq6+v4S8F6UAO/LgkDv2v/0NjPjYD1hnyLwLIPlmcTwq39Jb99Uu5U2Yx2dpb1/SePt3n66/1nhWF5TWaprXZm6fzcXOpudE8sAW94l64d2q8Mb5oRe3++ey850ZFN/T7+z/3bw+aBwsHG1fsUDasGXYPT603NhAnHwlHxlH3aNXetYf3m/v66D+NiYmbwD9BxQT7v88+JBJ3wl3P8PPmL3oBNsfI6+QtgSsba12jXMixaA9Sa6m91MlcnPNa9HkexS3G7oo9G9ue3Zf9Oz/ZsIa+j36ZjuM98en48wL8AGu8yLiF0VtooR7OvZa7XThTlBW3N+7D/LfF2fH74i/E3144WHihcLP4YUkg4WDC5QRcfLX4aclYyc2Sh6iQiTFrWNey7i6NoFfQK+ht9HG5WMvuxLbygfLL5b/KYydE2cNJD1VerNyoILKeSL6n2gvV/qrwsCq4sEoAE7gFAHABuAWEDy4AecAzW/s3O+aswREaWNhwUAY7T47BM+//dzfNUkg2Lx4lelfE6kseyGfDqenBjlIJB0qsB1JfwFG4x0JrkGEPRTggs4MQrBGUlLIe4lqfMs035R4RXfkkCBC+ifZUy7JXJVPlPMrK+r2Z0ZPlOn4DJAjv0OY3wtnvhllZaGTDV4VoiNavEnZg4TkX5hfkz1aEbCjUpc65fLMpiMXuy1Ss+hhz17GcaNqJRuySxPtGnIyp4DZzZVTRDemamMSzvWXcFkpzXBcjzYWY21CNz07FFTSuxIlgWJ3Bed64O6mnrO9aievOAE/e+f6yXrIJprk8wwKW8Bjk8SEI4Q8PnbqXB+JHnmTnEg9sp7GzVocnp8s6c/otE/wrCCGoH6aMlenvGNJrLCbH2LWmTgZDN8xmZt7ptqJyUssp/cpcMlOrq+mnTPDbINjBq+eEQooI+xOkzFdL96ulR1txoA2E8dfS0Q4oNoUBRBY7kRNCAnVj0pHS0OgWoUx7ubSUvfztCsjXh5P8frY3VsrB6DF4bX9h3WDV2IUBLjbdYYs+alYaFj6v11NTjywGFdXpmmgHg3woCzvtDl0Rpl1xDadNAhKqQv6adL0z/HqbbFct2Q1jOhMqA1aX1+ClAhisrmWKF1zJyoY6iDU1OZNxcF4hDC54OcfV6NFCiMPl8dszOQJ2RbhCX9/AgMPa87WQfxUcp1ocqyrC7RjDwUzHUmg7nBjvAgMZGGF/t/n/O7BvAgGTnP54hAGCnkwT/8+KIrJoKJoYxbPkUf2xRgE+d1nVtq7V6jw9hg4Rctk4xpa+Izxkn2AMrPR6OEznlKJIRCaXn0C4Xwplosj6408C60dAM5jRw0Cclwd/t1INCBaZ74bl6CxNlxTeJ9jXU+EqwrXGBUNa9bd6eDMV+W16O/0RoX9tUYMiTFjmPZYLKHcMOiiBis3E096uL6adcZpWtmAJCUkaE5Q9g/DzldDjYiCYLIYZbjA7K30TxqFogbUPYn9F2qjFy24yWmjJO3VtkU1dC1MxNk8QDqSTkybVJb4W+HTFsRWF1UuVjXebzpc8DO/AUWOCBFx8EoNojUc7XF4ED//2gZOmt26m4aIHttE7Ui01ae8IhhSa3Mr/mZD+xZ7Jv0ukYFUww71DguXeyM++r4A5cILH/QK54TaZ7XPTpplqgl84igILDMOwikb84YLN1t+lTtlJfPllIQih7BEWSSwAI9pf978d04CFEbqXrYQQq6cIDASM7ipQxhqZ/QBcePmM7tUKDo2FGIoSiJI8Bt937Z+OaaLjdAaLDVcBCmI59cxaPjYIaZwAKkFCaXBgLHm+U9USZKHr7c94SjACZpizU+W27ELcZSv0DIMcmvEkOsQVnY1Iy74LIVY/arMRcthiWZV2vQ8GsZ1WXu1OyvB4NlpMIx/wqDQjYH5s820LN6zzCKdFWieSuiZmjTLLNVdnHaP4s/5TLwxSjZoHayl3E9XdEws8HpDhfGKHMYtBEseDaogZgCZkZC8TEQnCgjyO9oVinlIT4WduK7uI/hYMfpcNuL54Re/uBt04CIo/swqY5p6CAhyK94oCeTwZ15RKawo1VuCFX9mpn5zSA4vBNDBvMCDLJ3WeWNXB5vEMW+Ardgb13P0ahB7cB7ZiqzyQAhKN+uL5VLNnKuVTRLlO10IHbGwQlPmAk++XuqFY+nYMGyj3c1KOwjzx5K9fi7rAzwap6XmLOYfru2CfQVY+sycRHVYMjvYCbcqCMZOE1URz+RnvmGQaB3IykJlVzXxxUbXDjd6dbssVDT0ZPcZDa/FZE7BniMFvrUg5QnAobqosNXzsaVBpwXgKwBJDrJgiCSZe/BZLdD6gCinHKKcGBHMNjCqk6ZoZnM16UgqVoHCQzUbAzWdc7hWPSlakpTDSiAy3E64Bp4HMhrMtiu1hC9n5uFH8WDRlSg+tvLeOgAAScfI4WskyLOvjLfMhxkDwMup6QzhPY6iIH65zxQ8eumTHIhdslQIamzqH35KDqfvlFNhV5QAurW6wQJ4rpT05G8rNOb2Xfr/nuriJu9sF54x5nW753TVoP8TIWODlBHvLgYNy64HD8xX8e1oQ0XkSmWIOFkhFTUjI07diqDDFhVuN5PUrN74l0O46GabOBh2FRkPSYL69PeqXp7bQRLW3S+tay+f65ChZYfbZdwuKQIQL1wbI86uaZ0RNg5XAyEQQ8C3vxu4o4A0E/6gNBakS+LDTlELUNgtCVVzZNscb3MFJ+eC4Oj7kC7MIVRF+QwGxJExxtyGCKmjE5NM2m7kKfdH7gx+RSI7heiPq0agDLNNtjEh2HFFjRPAiOyYFLOY6s9ju6/PBDZyhJnH3+lGiMBgEytKN8d2a4pmafCDAuxHd3hwbGxTtTW7D1CdEXz/jSZQYSudI4vvCj594ovXLEC0e6GlranwEHViwzbJRfnGBB1aRQ51iMdkkVITBSscrIgWv94NTN9+ppcCKtWb7nfGYo7qjo8TgVDvogL6R0jM30Tz/rG9C+owAu0vTigEfqfa2uM1N+7Lw/y/f+btNWtmkNn9gXYCdgYHFWpEShryARbDGWbTwCKHvgA2mfQ516XovCq5xhJNePEuRikdrXThaiYy2eOvRXVypj0hJAmLYha8EAm5HaBA5v3iDZ8+am5sRmZBe/E8raDRZROnCsg2eeueIOLPW/kzq/v03ME3Kmd+UiIt8ZRF7VN8FL3Z6UqDeVZ/r9OrmpR/BJf+paBg70rxkQU9zPdsuVOhEfNDTwiwrgObfv5z4cVJaD+ixqt73s+EFDvLi6fRFHthE+gb9WQrDoEhBKKwn4pFgiLepcGVDJLjQff7r65uj91z5wZsfq2Wq520QF0gDkAqbKd+rdANuWAnA+g6wr467rqbytSC8D3AKIlJUBER98yoyUNM235xFeauOhy9hcT0mu4SG6mgCr52aUH39elM1lfQNKkIHPwKq9aZrE4f99YX3uZwVwg3uJajACJiPGAkKzlAhhgf3tX+dHKLPzbWsTTaHcW5OYXwYCVbRd8VObBSFTdaV794ipj5uiR702GdZMz3r8XhbBuYgit5Kb9rywmb9ZFzSQcXgYEsQBgKTj47VIaXw/mjmoD3AyoWPsnNZxHm2DjENv3wXAoCt7dv976mnhn75SReMGmxfVOO4RjcrBqZaWgvOyoDNbYfecm9k5FsABSimEjtvap2kblR8ZJNUof0XkVLA1c7XLkIEkRdTxnR67c68a8r1hejlCYqe12OKPr+3qRWU835yga/20Vd9+5aubKP/JQe7Glsqkn/D7yMfhf8hmfhGgJPhL7j+KUf1lMwqW+r7DG1MkIxVEGUhxDCLwOPaSaboCrvVkgunpzV/9dWyPjBjpawprLKzhL/Dk7/jK7pfITjc1rIj34T/Gcl8kyCg0v+VCNSJ33UK//23jcg3758r7gAWDjr/o+4Mzg15MFpi/SPYIai9I13wmqaodmVlN26MDqLgwPa65w+tg8V9YAM2mMSL9YXPbvZH+jd65gY7FftVQN4S71hSP5WR1AcsnAdSegUsJLmNsi2OKp0750dAMlPpbYKSn33/QAnUlSSDVsYWB4a20LRBpTLarL4P3xCJTAFDlisFlLcv/ZoL0tNh6lA+WxObRrUDwYChV0Cgn1QdqbggmqBgJ9cDTmn9oGuvXNXipBp+xJTcb5+ufB9RJF26oOm1CS8/4YFB0qkZ0nvX3h14ayPEYc5OEC7DoTIJuU3f/uYHd17Q6QGxI09XqHtO0wyXXMuxNYlp9ghCNa93isMgDsJUz9kBar7qPDIxNeyGvN+loFYLYSxripUt4IvvQkxWGMViRz+zBJl1x4Gk1x99r+v1jjgJqSBBRG+pSP0O2Q4uyCvxKoE2E9wRyDHGev/PnUtplkkIRO76jGUQEKaZy6NqTVqppNGei/8oUgVqyamNiN9Fwo1nCYVJyyOZWclk3e8/mpLKEx5YQy7VTBWRir40SDIBEednWIgmhxwuBTf39v4Tplc2qva8B7Z2Y2Zt7MTBDF/WBtOcBohQDDXDEHMxZVX4o0wef4RTuDUqHG3TOF98p3EtmmkyMThqJJlRh9XOOmnkGiICU6Bx8mrJLCAiYngvlRIFQv7yRWATJhyMze7pfMcwg7Ob/fv2jclxZN+99PNdFdhWwjsUpUZg6OQQ6MdR3+Wms33bMAqQPGYkiXYiDQylVUgkSo0hffzNJkzvGIr6pAcitLqaqYzdu/bOsWPhvBbt2IE/u+mX8fBymcUG/eizo/+Z1XPZy+fn8ZSXj0KOLOjlIxV7piV0yx3YE+2qzeDYbPK+kJN6M86udAbO67i4EXmf/8qIscD4j8FSMb7qkghQlC7x2uYlf0fnitNSjQmu12a6e398enQjKMQJzLXKwFImRWZC3YbVUU3HSSr9LYapl078JwWK8JDgJNed1mUQV4NiUk490VEBFss3iTdELZbKvT2f6ei0Hb1MpkyoyElVbT4NDNxghgW8dthfcZbgqUWHt7WRmfy9Iul9mbqhZUmoAH0SkdAIc0ZABW/y8+j/IxLo/7FobYOK6BuBVua86/Uxd5/Uv+8cGLiFWbXFIFXGfgWGfcXd0PgI5IdLdZ3tWXUGvbAGMy7azVQFjjRVv4r2ZWqJiuDRW5OF1qzPqNVCyOWkxez/yfugiP930JBmcL8KJrj94yhi12fWMAmBmDM+SImxjAqidHR6o8wOHHhWvep0uU+ozbVcJ6WNWIJSecTzGSSiJrKav+/6zq6kUuq9s3fWdFvUytVf1BoHLan88+nCu89/L8U+3FnA8XcJEB6aCjvISQLA4Pq3GVdwas58C1ZyQpl4fyZ5yBQyaStrdfyuOd+4L5glOIqjWK16J0+9WV/vwDfOJL8bVuFoOqpTE00YGIKXRj5DMMM8QyVuWXJSCSo9t2Hjn6QSYIJ7iVgKyNx8xPdHu07kp9xmODSzr+6wsETh+9h1RvUIH8xv9pmlf4Rvbn9FBvdZ2+txhQ3h4p6Fy5f0ucREAKTmhg4PfC7cPnzoBEoa8gfSAt7JBbq+pk1IUpyemBm7EUl+kdGN/np07XZwTud4R4o9rwO5wcWcSHaMlNnCosNqr3fm69FbWOYzbhgcRj0oPxAoKK0MecT16293GjDjfGItAvLr6RK/0EO8w4WWuoUwbk2DCKSG2Al7J4dZHshr8d6Ykxek2GQXUvDgp5HEZyjjWXW6gwhi+lYMmhnH5As0mwfyhdBgN1ZF8MsbhJ89ZaMOJHq/o+ElNDtIgElcPxQRzAFfWCXqQ3XzVs7U4VxsxNzD/ut3OkhEhylMfDqS9Ps/P7E45swXPScA0mX8pgZwQS7GdajgQTMhbZKHIXYJFh7pq7zLjxRQFWhw9cdRhbrdl8Wtmt0U5aZlhVyYbsOJs4mlFr9+1EJ32EE6f3NFhnPZudMzDh764GISdHP120xEbe1b5u2qd/FRs0ruywkSUnH+ADrk5YMGR2DWMIS8fOjm6MvttNr4Kx3uD972Kqx1hty54zFumTpIzVRj7BsmVztMyWjAEfohxpbi0BcjBCrWBUZWD0tt+s2GHdOB1eAgwhC21+iiXvBwWN1n+sj3Mp2gVtqioe1wCJe9hLVDOkdCGOIgLk5or51KJquWAvdaa2i7Tzoc5MnV7Sxw8enEQRU/fg0CQErAfuT8aFrMAQPap33MU17rsNRAuPNZFJaHKirOyOQGvt3qj7UDhTOCGXyQl+X/kjl0AhPvcCd3Fnf6gmOlasqYLT9lFCjY5KK/ud0GHKfO6rCa3tWiv3qkih0zhq1qt4SOzx4QLpRDLZZeMeGlqUjg/iELUe3MmKUGXhoouG440RP2QYApQffUbopvCn7UYot66qSN67OYxR+qvnXDjz66dcjgOvBDcSFlOVAw6pxxVjkqIrV6+I/g3Vz+P+EpGgb3mSthNF06lPetJ/QaQf4Aq1URqyZnfp29IFLBZ0WhzhjS4v0NJRJo+a8nS45/TEWnH81Q9yenpQMVV7EsEg4GuznMWoFlS02fma8m/VeruuMlTdac2wZIhW9qrgnY5L8/GjFFpb3BW1FrgSSVcz6pmQHhvRd9tf1S9frEbS542xjT6RZvr5zp7Xkbq4b7HAFUkK6tPRJneNI0MoEAFwgFg0scuj2YgQRscpkUTPwXuQgG7Qc5X2zYEWYhwzSbiCXBU1yrzif6+1vrohjxXXZyGvzXXY8Q3/DCtm1IgMZ6IYFzgx2sKY/iIMmdqWZO7bRnVDyFOHNUjeG5RJJLMIt05xOdeJp/PAUXDPqt92cT7lfo+gPs2KB8jRU6a6d/R27Sjh5CQgU0oDIZZc5m5URC6ysjYPh/M426Kz+2oEk7EFAMoSHMuxFmBDKeVQtV1xSyQRW0vM9Y7Z4AKBSCRn0pF7i1Rg2O281ZbdrxmjxzRadqkMbqh98ifOZeJqlHCQynJ492J5tdqcNe2ES6iLe2oyEkbgUfN3kUKQl3oa0fNFes7RoNVm+iJNUiOIwfXH36TiqblKJohEcOTV4RsU4gc27wQSv0jpCOten/1VMnHIWp4+x3h8YZcOyasQNEqrsvJh+3sUdtfsAmA3mGA3zWipSe5NluXSHNjpOtpZJRYH7LA/y58WZnGVYE/IdWgOtLKBkW7qxAOmcbGny/N1wwS2VeKVcKZcANGI8sppCMolm6QMnsMh1sAf0Yl4vG2Sg1aZCcnN5UkEYOKhUG/8TgtIyQI+u60Ji8iXdLXSW33NCT4Sn3a6QlS6Rp5Iz1GNlZ03QqAmQtEMVRoIGMVL5iiSvKXX7HO2DFREeZpqAMvr+WXUg8AlGYy2M0fVBTmWRSM27cRoxEWajr1mq2DD05hvqI0n9OPtH3yU644LyBBvvgWQdNZvkZj/SwoKoHmc9geGVmTei5BBGnpSL1J+ytFB3ihzSQTCO2amrL03arIF2sHr0foSwEGjZphdTplpP/1Fy5JTXB9F+6dQrFs3U+7m+LXLDB1lVRnYd8c7EqOtdW/rPtjWG6vHXn8T9JGqcw85N2xbC9lDxsMRULCQMXUv7cIA/R3Snow1r8b93ThEDDOlLIPNLApCrRw48e10mMd4XNqlP11tCOsamr80GFTXpVFAohBBPDYCJlcdGMoAJM0b1lq8lx/lO55P793SxmMTiW+BvQcWgwbGkAsrU5cD7HHObDuPeNcvhQT7hPBIP37p2tQCAf0ex3Ls6GFmY1Vjd0pTb/nW2wc9xAByHzLfsqnXoEjEavKkBKBlXAQhLlP2VVAcnMmpbJklbQEAKiIOo9YBV+53QrXORUCfD98ZXUoxWhbF4HoJ21sGzPhwAr0FE+BBCXsS1muOpK4TXrbDyfXhdqbxmKFMnm1HBmy2XsYY58o1SPbfZ5+cm2vSv40MKQNnJe5oO9eOdqpb1pYig0zbm/jLiON8GJll73ytnyQHLfNCBw6suar/FK1EvcJuq0hu9v6hBupbxo61cYKGAIsNaVJRI1Fe/5vmC+uDjpbu9QzUxjGC9MFUXm8hTna4HhyaLIEPuHoSEdFE7Rltn0FLuF0bW5+c5IS0bssXJ84ozyKiZNvN5Z5RxX7o6rxTtizVSepd7n1PiJz1OtH8DbqiN9Zotm59GeOHXvQuI/q+5PO35BJXy8NhwwgUlEO8/qdZrKEHHTl0ajEZXC6wUxMLY1u/5ddJv8HSR8el6j8UinfcEEAQIxxnBqK4NIAVlFwk+VWimrkN8bMqvFKzSSuRNXgk6vFroHqp1z6UpGbYymdy3KCZs7xFMShKhEJGQKJ7zEuiuHaCZKFDX1ykE2mioIV3PJtYTBCIkIkRC5IYAYWCVzmiXDzmIMs6klX64+GOCR5voWoA7oCtOEuFqP01MrCDxQkdfr83l5v7DNqynnMaRoEIRYXQj4c7Km7fMlaqgeu122bHOO3wuUUCqZTicS2VyBElZn3hbPmZ+cvIfNJv8zBVuIuQ22tKVGTX4y+L48kI0mRkogx02QQApLIpM/zTBl4lRBEhE8ewFLAZLpitB3fH86+sWHif/2+r+YV+7f73766lyExPyJqDhTr+aQWXNWDHhhu6cM2ZNle0Zcpzja+HXy0O79x78Zd18SRy999Gzvwa6zS2c5kL4xllDxRH0VCT2/ZNSS4fxmLWEuxwRS7ig+jqbxBJ478SZZYjcm48gxyBWlKCNsjaOYxullbSlaWuNudr03JdSoeaGfcHdaFVL84Bl5RK2cgCmL49UEExFADtYiAzESCLVpLV6H2/pAMMQnEpFy8jiaa7FKBSg04wsmJCxUOY93ONM0klS+cEMAXscLePpYfhDbsRGDWC21efX4hNtMLdjskNiYaC3gJXk50/8PAEnAvUdcPUz2WR7IKMAWs9sOpxT6BNKxLnqDpQWO4yr24xsyWfyIaYG/hbkDbZ4QD/EYQbOycQXSGqugq1Dv60t+1+YSRom/5g40V3tjFuSgNjI7HBnRxDJr5qOSHUZ9nBhicfz2q9+0ysRTXmI5SiMHKb+VFn7rHqPLsCVIvMuW7XAI2PUgxL1nF9KePffoSuK/Xw3PWqmCS59v7Dpb1haIQHTCGI0Qhw0QyrKaEzLkywzUspiAAJnuysenPmfrQ/vf8BjMTcDXv/w1A8D31gTp7NqDBif7WaCFAgR8j+XsRH+2+P+3ng9Evu13lWHhOU272+sHPOv9LjxLKBsKH2ThwLPcHAB+biBKo2KzUn/PzpRzcxeaWSdMM1Me1i2K5hXhTVYiz0FnufDeS2hjn9G8QRrs4z5VB7u+oTvorKXeq4F+b/Np95z/kZHXzV148veOSyubemLbicDz4CoUZbXIzt7CdiDGR7NrN8hXigI+aCcnB4wxx85oEsE5aDfOLkUe7ayNOUEkFOFli4QrHoC1sLe/S9k098HfyytSsZmmEvj5PHlLEbAitue8LeX8wNRTzxkBSVb9wtyD7PkdCHCX11Hkwy20VHXl5K7JkxoCgNtDP4eIeI9DFMW/IYbcx3msMYxitSHGFf3+q2Lhtc+EIEBS1x1BQwww5YZYIHLlopovQHAOvj6MBhphiAc8dkgAOuKVE4EIrK5To7AOfosM6NfIo0enJnF4qWZd2jjOV9EUz9/iPMqvNVerAZfKwrwKzUpzmdZ8t8JqZkBLlDKK87aDmvWbF+vRpsanoaShpmYzV4sBPRHy81TTm1WyUNIyqbUnWkJcmLlsrTwl2lzInffvN/r4Me/lxF6L9cdfmU9LTUtjPb9mfIdYUU2+R3s5Eb4k3Jb2Vj2dtfNJ3PIDerUOKxUVJdpsb26+OZTCenRRecvjGEjVTSJzRGUD5kmHkQ+pO0yr6+OZXfuL3QoAAA=="}, {"family": "KV Archivo", "display": "swap", "weight": "100 900", "stretch": "62% 125%", "data": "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"}, {"family": "KV Bodoni", "display": "swap", "weight": "400 900", "data": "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"}, {"family": "KV Tech", "display": "swap", "weight": "100 900", "data": "d09GMgABAAAAADIoABAAAAAAfcwAADHHAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoIoG8gmHIlOBmA/U1RBVCoAhFoRCAqBgGTmFguESAABNgIkA4kMBCAFhGYHiwoMBxsabQXs2AuwcQAgxnUBA+6w25FS2Jb1KCo5L2X/3w7oGDvoOJiVUBFKFBDswqUypcaGUqO2PExw6NY0lZwhorMy286GyZ84kX1XwG05OLXM2iNYgvSyPJjYr+UUtUhIP/99Yy+/OfuO0NgnuTz/Znv03DfrXdsBYvoh6KJ0wB1WCOoRq6gnnJ/nt/nn3vd4PB4hIiI8ER8xQIeFDO0pRq5dttHLdB2h7H9dumh0US6SIXKzJrYoApK1BgGxgLRqgb6UtiC2igUQlBZEJYokGmPIxZhiYkwr17p35+W8bsrlvFJ78nmvVJ5+DHDv7g82xliMC0UwGaJxyoJNMMQsZtkVwP/pUnlRUMWrosCiJ6CIBtAA2IWCumfGHlbkjH7Wy7Is62RZH8v6IKXb6Qm9mWUhaPIKRTASqZEIp+l9OntnpNXBzMrWIRs+EWi1d9aR7QCB1eVJ7UekpCjz+pR4tLagQic0GqEUSvMXPdfZw3TFGqGGsAlzgD5ycVzOE4//s5m2MyY8cBIFiHqGouWi/PtnVtrZ1YrQoJNMICmknAxaS/FbbQChMnSp9mQiXRCpirs0JfWNX4qKi64PPP/tl9q9mTOnC6WfllVGldiTNZtZysuEaEs8Z1UQfpEcGdFT4YDJVcgaA+h/P/dpm39+CsunlAKgcOyAlc8kbyF7fxYIVKcSKD9/Mz9ZAlei8R3fqVxlCpJ1bbVp3U4V2CpZeGq/rLxulBx3y4KDxDCE+D21/jv8fnnAtPpnMmmwIlYeS9j72Btkb0jTNPXzn3n+hrFZy7ytXWGj0iJS+v8KFFg+YGGQAeRoORBaEtFC5aBBaJWqvPTKay51kUNIKIdgShRUj2ASFFQXwvpw23nJS2u0JCokGsKQQbwpISwWoqaDGDSCmFkgIawQGxvELgJSLGCDmWZCXOKY89FIqIHQ+ECteMz8CS/VwT76hNDgK+I7jcjPrSK//EZEvhA4quAREARYjRRxqqHBTBwwkSU8yAiYz6y5pD33zs4B7IWnDSwGLBLQ3RoQGHHBWeXF8PmXFOB/FDzCkBPEqSNaOGit2i40ihTCPG0cK77dzaFRLIw4LDkJ5GHrge61pOlGa9e9VjS62vjGJ7VDx1GMs0y9CLRDjf3Zk53ZnA1Zm1VZniVZeC/qhpTIx0cN8JpwjYQWWKjQmMKA/k5D3seVZ6nN7ThzLRdyCpBXcut9IM/mtnrrNTmWQ5mzfCJTvYz8WIOBXJr89Em3dEjrZCcVyK6JjigckHVTArJiJE8WbT28LihEwj8/fPbWK0/CwH3VgFetdMU5J4CXgBeTZxsQk3MdUjEkciLYWisBD6CcXNTXAlc0JZ7QOi5MU1MTnSBSxEuY7O4mOWuoyJrITuuTCogvEvaFXUbS42LWYnRIToRM9gJyUSlopVGeRAKRclZLS8DIGMAoIEFAa2kNaQ4cpQFIBIrnhTpMBJNiVwHAdmiJFjDCjAQkIBvZiIvFvQeBSBQ+GkNIREzCg5QnGW8KPpRYan40OFq6NW+OswcI1JhFiFBhrGwweZ97ffeTGLgZcC3gcsCFNugHOBVwPOBIwMGAfQG7A3YEtl4x2onFD/PRdriBRViKfTjAYYC4Fngig4GBpeL1Ef14dPB5A152SWC+1xLXQgpY+ilnWbALZqqdi1sdwlbkRdVpLwaXBFHzjGgSbV5a0CoYIksNtYBL6qUnzJYzUswEFGWtdRnTtHAsbbVA8Z0eTTYDXebUl0JmYVgkMFR7lYyeqkx+CGaOTvdOX0nWq1Fgh8Myf16nHf6dVYPoAHsj2ZCmg/mqlLYlcI7p24YuEKn7vwHEnL7XLJ4v+/E+zHxtE/T3tMaxMS77Xm5czP6lHEq8Jw6ti/kcetSnYD0ryQrhtu3GOU40X+N13G5rOC77YkV1YVYWMRB4JYe1Nch0qHXhbc1IucFTMGQVZP+Nyvc2kqr69RDGYp9qs0ph7xs4SU1hvcluQq4z6GsuYabadMcbkTlj7wbXOM6yi6bzQpIr9Kaosj5F0p1uLzcReT0mOHGrzxej698McDsptWdrdd5pfJAy8ltG717gCPRL17/dR/Kjlzdb72/EURzNolFeHWrtC/BAZY22HZztalHnTjRyY9pS1rsKacndpdqFS7umnJDVq/n9+mL9tMweEad8DUAaeGN8D7ozDdpe/4lUzvhrJZ1vj9Yyo6m/b/D3gJlO0KzRW0U5+yFrhPb1EmC/zDR58PBmWlPnZZvP3JGMovKXK5LvZuNdbCgRdZz408SZGcGOXBYCPBA/W+PDxqa+boKnixy22iNIhS698tUyeAXHdx8U3RMDpA1exh+PeRRe9/ZSXU26X+VEufRIB4/grXK1SbafT+6Sd8IGM6r5hF56uYKY/Y1QWOnS2ITWJjUu55wNO8ne4SpqsZokFllIy1FGrMeHLbAU9cLI2IicJ/v6we8L/2uSTGGR9MBagnBChAkQrgmLCJFCRHPgS6Ylka2RVActdBx66HlEmIzaqZ1dVuvrdpuN9rIqY7yp2ji33TbeffdN8NRTE71Up8I330zzww/TuaHDA8EgMcwMFMisFKXIbFhrKUgUHh4+CgXjnzSGmJgKMmJyYgqK+FBOSZKKjbH04UsLNaX8qKQhj//BAhwdRE+GgUijVwkYmQiZBeTLAzVGs0AkiLRgIiGkhVIsjAwrCeGUsJHVhEHsJETQVyQ5UTSKZqAYBoilQTzNmtIkgaUSSZHEEimvL5GtFqS1RptlwWYttz8gTQkfQpIhorIMtx02zkSkChWkJpuJZ5b5kAUWElpkMU9LLEFbajVkrU0ISSEAAwVkkEFdz3gH/Xyj0HfSflDoJ2nuvNWSVAkaqeEPb80LbUGAg6IeoSFJwDDMwUpCIhQxVSQ08tCkGz1RZES8aCUn4k1PCjJ8yFISUzEcSz++tFFTws/16Q1HCwX0DNBI6H7Q+CaOYV3YFXYPwAtCUYsPEfylieyQi15whCKkvrG4hwQqBCMItHoWByyXnF4OkEDSCvv9khXDFCXMU9q/QZkIVifUYwyTg9MMt80GY4XsCmBNos2w+gF83cOpFPJVUaA6WtUDmtbk4ACvvMbnokCd8LXwO0H4WtYSHzr4Aow3FLg5uOFx1hSbyqfcqdfUYUqNEmu3t0+sCZrQ1L+xYawfa8fKwRwY7xovcJf1r7Zq3D8OjD3GdmNLkBm5zeTh3xDb8hrOV/9TWKHa4zRyeG656lEoRSfREVL1tWb8cMeVZEO3msHSBvirg4nguh2tSoowtZSiQIEaAGRrL3la/syiHUvbzw0ZIRmJh09AzIOMF/nngJxqTBL449BPMjJVBoHwbyVSvARqMC0dPSOLOvUaNGrh0K2Hh9eAQT5+ISOixoyLmRC3zaTxJpiowiSTTTHVNNPNMNMss80x1zzzu8MOb7/EUssst8JKq6y2xmYHVbrlP/+r9uwz4R+rzhvvffMjgBoSIgmSJT+EkCEHPxEe45ZMRkDb9GFZcsL125+USx16A+NpTernnu/+1+B2L5qkPEtQ7uOIyZPCWFZEL0L6LYVZ7/Ct2cZVIlXwkle8xkXdxShp7Cyc2qPpJ7NT7itfNgvZ53yWpRrFTvNdkXpNfuvKrUuekk8BhRRRLBXt3tggwNXAzBCufd0J0U1GYB1yC4CHgN+BP4FEWmdI6wSjXtwlWRQ5L6+YzWfflONUy2O3pp6fZgo3oDV0oq+LQY1JJpYE40MnhdUubh0RPso2mz1LiTGcEYxkFKMZw1gzbtx4JjBx0Yr5TZ4yhalMYzozmGlmDcxmDnOZx3yWsozlrGAlq1ht1o5Yx3o2sJFNprLnVfnqLr2EV/IaXNT1D0UCC3W274uK0zWDJoiBvJGGFTU+F3AenM8FXMhFXGzuHpjCVKYxnRnM3KPK/AIaCzGL9HFkjyutq+5r4eYaP2i0ktIlqguM1Ig7IosiF68AVq57bpQWdKIvMRgTC4sEk5YUicSCJ4XIi0fNFD0tdkj8ThKERJ8GJxfyyJcCKKSIYlMyYTgjGMkoRjOGsWbypClMZRrTmcFMM2vUbOYwl3nMN4u0dESOwjJZDitYySpWm7WT1rGeDWxkE5VU+eqOvIRXvBYX1Nn1IusQmJgl7SyYPJd+tjOWoQT0PmxeLxuv8BVf8w3f8p1LzpV0yBKkbaeQLCSSVOA0gtqubONzW5bNhAIOPGFzf6rzLBiR5PxABWsEwuUzBZHnqDWm+paFrcIiDmey16QBFYGcZuMUmSPTJa3aO2vjUO4DeCyUZMESOjMN4cgc0fVABiIirwI4YUNKZN/JMmdRZc9OUTd98tZar6WNkUNbOkj3mvSAniZ3Qh75FFBIEcWFisnIBOoM5luRkq8Q0mOv20HyHrvlcBxfs5M5lm+tszgK0N3mArU/Bnz0oZjAqqnleZMmKD2sI8HTFaGj8IwzikohPp33e3FJEUR/a87bQOA9r39P8LyX9C6E3nuqo1fTz0FF5WD/GFaD+RcW0wJCTnkpkaIUo/h4V7av+bA+YldLrzhy/fwI9tTCjadKUbwqyYc5l0WJpEfY5I/3FA6YJ5i3Q2eX897Q12UgZOSwMHyRQpnpqClIVcEC1MFMKmFGL2F6LgS9AK9tscmr0oZCEoYD+u+Ho8FEmxTklwIfvI0HEsHzoGgU+1EkkIuVqFpT8WJEi4QwnnvrQxAikWjTDGWIKS4g2du1KF9sHkJkELsmwD0e46l677gRRgwSI0UKU5REoJapxcqfHTlyx43MYDGy2BpK0fLAdO6R2JvFP0nIN3neqY8Y6Sm4q/vP4ZKM1Mn33ptIkBCeBaAgkRKBtLsxsGo/IJiY6Yk2o9QyFliDiKcjGRxRpoMWtutEF7x18daTawNyF2ztUzXPeQQr2YBjoea6XtPBAc1RzuWN8k2vVqPWJ1/9DltMqzGsuQ+GNXMQc+UVGQMwhDNHUq5RoL+GKRzJvM/1/E4PfNTgV1QoYNCLUQVJj+h+lbWa+/sB55rBvsfiolKI1/GV4eViVwyWtHjrkMfBah1jlVB5KyXGO5PlVyt4oO6rFsAB9vw5mSClzLIzcA7gfF9u7y8APE68+lLEu/9jMNwcw6qAHgTkpzoBrIqASBCAJa8GVoSvOSd3IAKmvCBM7Dg4N44kWFKjhSpNfecfSSWVnFiIKAnadBsT97TLqjz22gduFJb6OlGX637VNkSQhIDQryogL0BekmM5DafjjFw4F80lc89qS7RztfM6SOft3mEhnFDRErXrMe6MM65wesLlY8JSV8cJ1weiEfS6S3BKTn2QVi7qF7//BswF/TzoJwF9yxfQN38G/RLg//r78993AP574yn66TJPrAD4cbcnRwA/rvlkyxPj8ezjvY+tj14eXYWAwwEXA64FzEwCeAfga+B3PwD41cX5WSjwacf+HzYdWd1vr0P6QegZ9LuoLYcGRk2aPe2UMzpzgVloPKePy5KZ6Dzvn06W7LPHfpnucs0OW3x2ITI7XXfRWf/532V/bNfLS27Z6ovDjjiqi5Ct779ZrYznXWP2+2jipP+9tdY6622w0WabjLXafbd95IzKLw80aK5GHbta9f6JABDUdxYBZA1A7Q1kWbDYB4Cl/oPhRdCuBTAAUAgIhk4UXyABh0onP+p3Q7g8kRlbiiugPC3qhkOeLYtWLmiJcy6a6uZMqdRuhrOiZVq2Yq7TIALpnBWaeHWUVt0ZG1h0CI8als5ajbV7iTRBPijhQZU4yfloyGenJKikHacTdoad3mmAuKhc8bpVaBxHJkpEPVFrjCQNkKLaLnJk7K6QL+AaGltSWeLkbjLti3VgV19c0RyrsUWquvyfdGyJD66obonmj21KBqXYGtjuOKkMIVVenkiYKoxPVni43tGkn2j5BDpiXqyjdIQk6VSLOm4urouLAbHiqbWxDpZyQlk5VTqtjqwsdUoaRcIZK5qlEB1CiJiqMh+p3EpJiRQlzUWOWgEbVNSuAAzxOY2mtKuoUChAKQvhY21snR1CEKVqawXPqRbRKL+gApfdRUwVE6X5/jxocmKxbKjQCjTbkYShIChnRxzNgJEMCVSB6hAwQBy1MGs8DPx0zf7DGACFDSC8wADc3pugEFxIVK7ZALiPe8gj1+cMMbJJaP9Kf8/rniRg7yOeT7xhLhxhxOBJhA9EgiI4BrVFUShGRZYtGpE3OCHhhGWmmqijsGWDhJMruKyRDVVep4meTdtJaBuEtMF5wBYbtsmCTGmIEFtYUX7KfwGuY0CGYIIi9vmttylDU78NId7DfV/lW9RNvSTeEYiBEw+Opu7N5LI1ixqMBjEyTE85YRUnT3aFrELnGjKkzUyAsxu8LC0YiDwnElZrw6NxqT+4kGQ2kEfZd5i5D8cmRf0diSK2CONAImWzyQbeEaz1Yql33/CE2EI5Lz/DijV3dlGGOhnHhi72FweM76JEG94CG1RYrJvlJd3obeczDcgophAQaY3zgFAYhxcwa7Pd6UEExOohm+vHPJocKzh5Mj7pNneTN2PA7Kcc8Ra141Qanr5cVLFwLzTSARjDgdwpU23coDaQNxnexigk0pZhDHhF/T0hbOikNesYWRQISbQjAnzNA86r/sjCZnVGX49DoKhJ4U82y9fsKvLoZWmCTQbejDl6DOXDOCEBc3fnCax0Tgb0y7LJr6wNpsMRcJyO6zWWDJ8KSZM2VN6VjzoQt+p3Vrxs7caGAAHlWsvTW9uH49cYVONS99Qr2c2MdLddOZlVjk3elS/pLmzGRI3ph2J3SVkHShCbIlzkGsRvPGCSNVR7rOgFE6c33WCEwLmRZMzLHu2vuEG1ti1yyWfBxI7T+jw+HVJNrLwhCxacKY4AG5pVEQbeIyLUBUVdiCvslw/ks8FAkGOTOjPIZc89OVBJpg0SeH19f28UYgTm1xTLw0L1bR8NwfMNYcAi+T3cL3xQ54aVHExr9zyN++CURASDK5q3nGycgK8MbqYlqoo1SdalMtHt9vSYm4cqZFisHOrAV5/Ca7JvBXp9OIWxQByKnn9IkSdL9arQrAgkW6gMPIQgggJmnhVHPC7CYLxGRNIQCtBQAcC5JCqiRqtt90f+TpVyiW+y0W3p7A/8PXrgEFJwRspQ8KY/v1oUBvqTKjdcKrXeh0YAbO6ZyenL14UdCc9WD4c4mcaExJ4NIDVuMTIzPr1/M9+lS+DCFW0LrdDt+lfVG+g3O5/DPIMLCjRq9JCz0K/RhhOJ89xcxQlV837MF+dUJYLQopkv8CxQHtRScaMw/4RJNwzSwDh9Pb8zQ6Z5szLGxM/H4z2d7QYzEbnIDVf1RFMngRn1kVXNslWrV86s8ZDBrZr941ixpEo7yKtc6lg1q1I5UFfPGLV6ebVr22WpoUDs7vSJTjMCdKmoOlQkqtGimVB3ZfotFmSX6OyeWyk5YMpZEaLgwqwOeXa5qwP1x+A1zRu/dQ9n31DJP//+e8gBT1tD1kCq8fQ8y/RS1byAoXzcYCj06/kNoyOqpecLIWG7mvXWliOEgXUpNe7cLQzQ4MOF9hTFoCKTuzMNngxYswZm4+TZ32/yWi82hZW34F4fW2J1M2oNVtZn1btuxoUOiBiamRAjWaso+B/MeepVzg/q9ADMo/LA94ZjWDO5D75dom/gMraiicnaregkMuuncdP7/qrXAC+1dy+bEqjaLlJIZOqNNFhn5dbgzXFcqrQvyMmRIGYn2+pddRDLTpwN4IId6K2OMhKwd54xPiB4TS0xWMzERzsSA0In3fDWgAyU+akHA/vWIMoP5j6tvdWHShs1eJVeeViO0qvVioPlZgasdFfpyVaDdIRvY7Dlp3rDFZmcJ7brvTFuMRdxNVzYc9HISjKAzZSVzEsYObThdHwdolauxUJ536qhVbdZpIgAbc5s+w44qtGI54KPNmjvQRRxhVcadaA5EyBY9Nvn/jSHeeiHrMY85jALsFhU2ve5y8DbaU/vrzkq6zauDfb/NVq5ewoKq/pN63ahn8qNlc9/RJJPwIm+VjnXTWW9XtqfKReO3li6T7N7apcKjym9N+XoH4M/Is2t0dMN4kGduSHOm/nD/MwUGEA7lGihzH3vZjWunfW0GppuNtloTA6nKirpCP9wDa5rc2XNayphrXlULMzx4p7WAB3ZTQSc7PQYelIW9ymvM+XZU+5zZ+ydkVZxyk6BDFrWV2B+20noE0olnCr3y6zgGWk8SrXrjWW7ployxDp36IKBqpd2FhucW9dE4WVL15FT+iqqOnk/NdZe+fDmzbZXDqU+Xm++TmGS8PafOLpchdmdmkBYN80u2gm04RRRln8rteRuE2n2bRExUVWTuhR3qlA167Uma/dBawpaTE5CJmKTXNJsuL6oQoYOvtkPzH2qq3mak0tWRSBEQUhLc/A+WKWPZYO7YQYealMc3vIqzZJuctdZCHHqW0kkU8r7UVngQ6U1yvUeToA/DbzVKr+8I9W4+4BZ96bPm71ZmzRUrd27CbumQc3Y0FC9bl+OUdm3avjhxiq/ybUHVx68csiBwF8KOQBb4ZA+LzFDilpvt9G0n3PGgAWAzZbUENe7KGq6vmGJJkO1ndTv7BW0Bl3vvZ1L5Yh2LXnMZmxf6+RPp/wf++nk2dj7kXpW49/tWbx91H71Xz/+R9WwoyPxl87JVA4bNnNZx4gRi2vzHGSmX72+P/NdiMeh/PzlP3H8ltz49/NhTsUV1y2HYV91v+n+6r0ZvYPGLBtPI6aAV65GLB1Fk8au6jWIMpV7RmNMUzmqvJoVi47RTRQUtYoxBrIwU0f277pjl7+nU5Ozs+NpUyiFtsagr2k032OqadIbtHY5NIUdn52FnEfee3Bu7/TwDihHYbupHpm1mursMHCsPBdV3F4SLblXG10sfjkqupMQJZQCIcYYUWljbdC3nxhOmUqn/PA6d/4tRqPaIkHdFqK5xzRQ91fvbRs+XZxSPB0SpSml4zuzAlAYX3x4AJ6GuSIuK5kXjkaRqD3sHw6HLSAP+jz3ztIWdu993xRChK+AVlV4aj3aAz23sr6yvR0abXvfD7W/6fbXLaHeqetI0AozfZxoOHum7wU7hs21jcYHjCTMprohIG2wI8NOUZUDxqol3fLpoToBovu482wUe567L/tyaKSQvybUbueRCFI3cKzw4B62uL4arZRaH4S2PMT4avr1gr3E5fTtp7gwA8UQ8E4BEaZ2vFo3iBCmCEqrQqOFxQxi8tdXnYYsN6+iRqWStQV4FktEADsR0hSJ9ukCTTZbjj/fvOg0ZwX48lqVStU9UgG+1K5FCdE1LWiBaRpTqCL2y9PXVEaTTmfZqmvTl+2qSKUArD74RGLejT0qiWQHxtqf2KFxQM2OL1EglB3L1JetfkhsgGKt+1rbwi1/QztlQWCRWphNgmSr4NdPP1Xn55mQMi81bgDOHa17cfaR92fP344R8Bgjri/j6YVCnrappCpBKF3hcd/vGaI+Ymuhqnq39HQ+TiLQPA2Um6QN2dJHnyS6xLCEj9pWOlFYeAAEMRoDOxOSxVbiqdDZmlW2zCWRb6nF1Y4gs+rxS6xmI8qImKUDIBsEY4wRqabpw9YCWpfR4OIrmha2bpY/zaRSnylRcVFcCp6hVt+1bSthtQqNawEMRurO7yuTsVcdB6DU+EpMBmXq2UToL3wTxhxSKMI2tE0eDirMpkGVNIwwvZBBKRITX3SL30OaGSuKbyXP84UPg8VE3BPvEK7xpzxNBJJ+yjOVAOx1nE0ecEvkWh33D0gWMwpXBEiATCBNQqd5j3Dk2lYgVSqxmjQoLWJMKaMWpSnuDEhdiWdA24qmWZImEbdDQYuTqvqFEiWi+/v3AnZA5x+98OUvP/63zl2FLn3d9xWgvx6rgK4u8cW/AyjrvSiOmcqyyfRxOX2RyvxaSBljrBlQQ4+rOZp8bfgY87BUs8WOs0+gVeaXAlNQYjHrUfo3bukIprZAypXlmAxCG1ia/5KBpuOpzkAbdpZLkY1XQstpHL2yAdpv5+pH4pZItXoWGpLFlpNjI5ov3iroXmaJLKTgvS7Gg2xMz3g92jpE7N0IiKxT+fnRx5aqG0vkfPOgraXeb8qMlA5nlZW15BWM5C5tbSMjIluoAZD8NWFBzBM7Fj+W8CSSSIRuD8Abcd9jp1yNU8VuWc0F9538ZSY8Dz2VmWQHArpfJpjHIOWxaygQysSyx2tKG4B/+I8H1w+GLkCiHBRYxA6Fbhu3ehsYvxLAEkgTF7DpMDt/FH1rIFrI+kya5tl//ZOiwAOSMLHDiT0P7Do8G5s4NLvrgT2HErEtFn0tctFqs2l0SK35Yo3RBnAX1PnRzJz0mxXAaDBxu9sU6mw4xwKdJacINBKpRK+QQttxiMYbqTQahyrgXg1KU9HRKXno5j3/luFTtoZBCKZma6XWY4S2Y6ussEqtl3NR5N/qSmZnPxvF9Yav3/V6EEfhtlCqbUq0Vu0cqQDhuZZDN45+vRIJR+Y6/3tBL7aCYEzdSLXSq0dNZQhgPQzr9dWoKr1aTHSMjh9PfBzpuhs6ke+gKFxCmdOMNisGhyWgEmMfliq9ul8ataFopc0WFip6tFOMk1qNUacwQsm6Uo3cLVT26tE6tWdUYt2iNKor0ympLwXSP0qlpFca1WACvvxRwfencJHw74u/Xbw8j88BTIx9jKttU6B5pFI31P/Giwx0papumFNTY3CaVyWa8eLzo9BINomHVmjbumrXbNGZRax0llFk0JvWUNTWSlU6NiOdYWArFIYhMBAwMVXb2L0arUEvX1dbqpX1N+jV/VV2TGxNg4yXUinpVUaVUmltVqVTUj+Cu9fZCTbJ5n6Xb7yQ9DapcNwHPNYD/a6IAMhPMnEFsXAoOlRIrEg6O6jk3lIchCu9twTKVA5gddfQDuxcDx6xIqdjebEJUkHQ5/fFdmJ3kucH3woDgwEwNOALLURDygUeV2R903GbD1CvE+IEoPYvx5cn+jQKcn/bHMbQnQyGk05rCMuoATQ/qC3ncMibaDUUmppGFzCHQiGQ89Xb299W3Exy5Jwrr29/XXHpRaP9HA6cXxUI+x/Etzauus3jqri0bFdWWd5Ujk7TNyQyGgJCZbtMxkRgDnlj/tt5kPwmbQrfMUin8n8rtAeXm42dzhGWq7867vkffVTvkFj2RgqNnjoLLEztuXP/c620Xd/1QEN2AU3qQ0sD5QHNpTAtfOn4DLk+78sBmopCVdNpZSo1hc5QlfkYg0HNr5syoDob/j4MhFdmr/n8V3YX7B68fGXwlrz4E57+JybM3sZIk4SbS06CIl/8n6Jsg3lBHU7PCTappZQbH51DsrHeTa9uSiEuVBodqsQOkwvrOmCxHfLj/PbDi4jv1fDXbH61BUbD1wSfX7kDnhfgjaKDJWyQMn9pzcCSlCa5XFzfwZD5PU3s+7nFL3xB6GmLt3V4Ojif97suu1gP8gWfAuaS2WZAI8v9wpE9q2iDrQAKV/eMCPuXEQOaCsE/KRhdWYzm3f5n9M97CdHk746P66Fwz86xe/hHwcxs3qfOPXj+mOr4g+fOhUKOgU6kUy8VAhd3+0enjZ5wnQJFu925P043xjBgkERNJknErdEY+9SigEbeSPpHJDRf6oAZagvpgkuskvE3TlDvKSx8luBqDtQiVp+1eYZYQuRxCvcHqW91NVMVcjNlgpD7SPoyYW6rsWi16l3sYa5gAQgwCBikVEcQlEXud8mfIWuKByDIFh/qLi53BssWZpGnQk71zojGFih/sETNTTGYLVKJxWJI0VuQ4vuPLb5+N2BgDGEpbOtggvQRGAw9ojXoQ4dIZvBtZE0MWNMn3gOttU9AaROD1pedgVfcJXAnRtnI4Km2bynb8gKtLEHKwUOjp56eLC5F/1rqKyKW0otVZLpF/VD8vjZNfBS2KXoYlRYe80PU2cjujdjFxCmY7uDzudZWFtBdmXaIKjSzRq/l8V9TX2moqhSbqiStOPz95KJ/NHb87eYqGK6FdTtys4uNMP6bHDStdT7LVDpJybTn3bYJegy8V9/g6m5pdTkaGmymrS2u7noLI6+iIo8xXw6AXzA9IV8r1odmpYqYp8mkkKke22U1FtyxX8VOE3B0doqoabDFmudD59zQkEr8ePKJ21uz7HZYkL1vOjfd4uxCwxtSU/BqY9LvDRRU0d27kg6Df9V4hUMkbpOgZZVtvQKlZMXXZGvaM0l+k8zs56Zxj4DOzI4Zg3HGEXU4SKftyHkr3OTAdfd7+mJ94u1+FHh1KovV2GWkLpUBRpTYrpwcQ35ec048pzkv33CbVxdWCSMA0WVdoopOudwgmmXBtR+3tLVZRvcP7eNGSn1BNsuAAl9skjBkubnc2lHmppsY7A1PJvjr4dROfwzlWuwfM5ZvAl7YL68sm6lPUc3L4NBF312EzHExfDFkfPNRQzI/UG5FkDVWNkylZGtYa7nhWTinSZPz7DYIORoKNQcmNDynyZ4nnP3cTi1t3UGjOdZp5SpKuuJyimq977Af3Hx7BT9fVs9e14XoBSAKm+/Ru/UDnrEhr9duj0cRh3kuLmeYF3C6nffYwqBBaPr0toVFOuSUBT2uKbPM677svnT8cnYCqztuG3O9G3oX1GXAFfhF2yiYR1tkmxcLhg4jjXb9RoNkI+Zmu2GjPuVYaonJRJzw5VnqNkQWgz9nLC6EFxZHLvbAWRY+FwZ7dtvtO6YegG96ipKAhxW9+kEZVFoKlY1PXTrxAi067j9775QF+JPn954YHVF6G9Qf9J68i+ibYvDn2umF8ML0yCWQeTbh8JTbD2SvXB2zbc9D3w8I/ajrGG1VrhKJ7mdf/08sQl6wSb4a3/gZWxc4cnaHKHxhHazu5phpTCOXwzRElRNQAzHmsR0EDYH4nwOFmKYCTGKn0dnzaIx6kDqueq4mrl6PX1dQSn4oK/uhpPSDcIIfdE/Uqx2H+7+83DQ/550H5eu6yYP9k+DYW+QXm7LNlDsLc05mYX14alpfk4RqopNbngPl5ZH5hadjW6UJkrpjWyZP4JjhqSE7kEop+Z5C+b6k9P1w6vdvBKcBTXPzhmEuyDqR/fzzE3ZuEKWjCbqjt+adnvp9fU2Nx5NI3fbF2BfbUhN7OMFrXeBiprVWwiHwHjyHfbNnGatWrNfbTWKV9byJPfcgj8CxSxBLURkElRXNbUhHiV9kZX2mJt7YPTE3YRQTO3Bg9kSLcltU1zgxkxgumIaUCkTNeY+oZz6gVzWaDFVWBTRdENm++9Vf3Da39bg7m5SCeU6P00lIEpZWgo+/vdwYZDVTJFY8QWza7r/ig3+E05kYy/kp68CrpnjuKy9D88L8Gh7J1Neq7Z1pAjy+EJ2f/01ebqDJ+1oZclmLXSQXE00QtarGCGoN11qmnzr/ogyRGZ4/6N6DbY6D/Dnzoc+PfrMSDofnav9j0NOtYG65d37ONA/2rfdPHtRNgp2plHsTzw1piaVuaHxC8NYMgqkPSQOFBSPStwuEiCk1VHwAizuVU3gnJdvcfI1c8nxLMQ2hUuu78Iep6q/Hr4NcbHkzgkD/WCRIvLIcJ4u8QonUAKfEB/5p8dR/sSkFeg7miMndy9D7gHselT9Zng+WMlU22UBXGmuYQMRtxmPd6iKRrbK6ulmr0zXrZD5li1HzAgmVm4siDZcNmMJhsdZGyvE7ugDXDonf39Yk/d9KV/T3KOjxErtPYy98q3cfnnmVyVxmsR5jcb6i6bDXxZjrEgwQBbzfZT8UvjyPy5+g5+OTePiK8oG1+OWO0AL2reyKgR0PPhfNA2fw5Qt1/5zALUbIxzKX396BzwErmQiT1rDaSlIDgYtfd5RXJLaeRmvBJXuso64497xxygZ+vY49abFpACm/raGt19084BlQL36ep8vT1RF/og5kwq1KU0cGLYAnYnLz0opguKEUe7dZZPPyscVzvLIZfRHwEbXM9O82bc4D/0yuwWSVDvxWNn27GP9jUWKzssdA/+/+92f+bkLBR5gjqiyc8JbUyc8E4FkypQbGPr47N2e9oKCK1JmGNCrV6gZVRYVZ/M/oF5teRcBPvWJq0zaF4MkMpNau1xgmgaQGg0afY7YUrRfZ+ZifnHqonRrpAnht34HRowVdp59k4QknaAvUikyW8umHxONaMVblO1ESEiheuMKWIKNbpWUAa09sqSpEc9RJDc7BZRqFLloWpuu4/4yH0qBbhtzcxDyQlz6ZDjyjxuXe0b2jnBH21Fa1RyWvDg07iym12h17hf80w+tnly6BwTqNfXE6bVeHWoiMTx8zahYG497DgNqEJ7/YZa6sFNboMtTGZXK+UumHXHVfrXzBDOmRrpIIq3Ql7seVaedq1LrqBJyDpubjWXh+4rQxWHt3MxhR7djqwXbJq8OHqS7XYCwQnXfmR+XLnPbZtGk7uzEP9u7SMR8/guFcDIy7j0DGg2cSjTnFDnctpTBat+BU3FK6vzKiOsrw4PDF8Vw7bKU53KpbFW7LDdsTXHtwI4C1k/zN1nbwDcDkXY5Yro5v1uL5id8pia9tUA1Q5RRrBduBP+/OFTUhDJCTo+4LRZORWOpFMTaOkP2kuHlyBjwtUmQkPOv1GXEvsXf+20aGcwnXnRhOLKszrjhSEd9Cse7ZSFER8+DpvhnRr7r/m4v8B9AAi/wy4/7pbvr7/8eGd9rb67lNWbz9w2ztjDMA2BL4vK51MsPduAd7dvtYmzXfP6TULvO4bpeJjS00oCH/tOf3AnXZQ+K0GxkFAnVuG2r1cD3vYgdY5662uiZYzMV1gkPm9+6Baj2vK+BjiVREs3BtzzNqTzdP9zyxDScYtFz2ROnhzOMuL4Z4pJfuXpX2VNI1CJVzsdSK1kv68qJfCJ67aPk3CT57gNaX+xb4qNwZBbIYsV5gLxplO7X6SQVq7VpKLbOzBzoHLhOZVcgxu7o9AJcx9Mq8l0knLxg1cgq8ubSAnhDUHYaU2VpaQ80iSgr9qOcXnTtkctJ0+XhXxnKRtKwr5KlLq/LCuUEjW7T3RN2SDj1iRFJVlKW07MUqjlgiS1cGh3q6NtlqU6T1FsxEZksishAO6dTCRnL3ZJdTmEguGA+M5egjQW3Polwa0qUuMZD+JggosMTfez84PGJ/m0sQLsA3D+uO2ovM7JvfHnGkXe6D6ggI+J6vmvZ7I/rpOh1iLpE12pzu7QCcH8L/oK4HdVFwp1l7LHoGRxXIotLs5wjteyE3LNM1HCerRDa0KjsU0Y/XTUkRBT0jvgOgm6LpNEVD0isBpzBq4/TNzBLXiHpLlrC4tIc+DNiCdpPaXFKi1y7WXNcnVfQkkdnYWgSBuYqtXw2ugfRwzLX7D0eBrQnWrBJVa4x2K2mM/i2oHSAow0HwtLjpzeDyOkMy3m6ONTMgd3QeDA5YPdXI3nK7SiOts4iHYXUaU45kU2Elahj5lG18cvZEmx69oY/tfZLMEVkf9X3jaAuEElik2B2iJw7JE8LU0G4VBXvcnc9Ks1tET2t1GBbFXcC7RfQGUpIpTxhTg3JvoxAVcxeqG3LtDrX3bnR7JD0srKzEnyXr6bKEy/s0dcP1VdamQGhpuMbQ6kPts5Y4UZ6lO21HkOzp/Sv2FKRXZflxOVS6cGC3w6md6GH2d2YaLjRm8CpLPMMi5O4gxlV6DusHWisNpPHBZ1DOusAlyo8Wz0Yf3QpHO0fuI0mJIGhWx8S3Ceyf2PsWvEQ6HgWANutJVaak7CVTxF9lE0+y3y0oCTV1/SBcKfMKgX0r1D+QyxWAdJw/Kkkm1nqO1COQ3ipnhMYOrZCfJCpZSdkjimMf18wNsYcF1hHQBjxL2oWK7UFFSqvWJiWGjBS07MsiIGvIkaqllG3qljUYmG+0ZGgQAPggBrc+YvRvfYz2bX1CvCPrk0JNWZ+HVbw+xcKxnoSdaHMIYEGgkXS12nPx6ucROUvjxkOGSIRAHNEnzLsSES84FvfyabxEuHvrXC3oIepFT1eui0FY0AsXgwYhlAtjcwjycWriEqaoFRRAZhUs9FT6xIqszOSxK7kka0SMVJYwxTjIdkoUTGoEv1PUHNZJq9DzKE4OT27FNFpLnw5ofZnJRMOt1oKNALU2tz3Znzc6YlgvzobiID+ufnxDsVePgEE9uVhCC0jlLC7YakCGDjMH11ewmm3WAClEAMFwiaRBZgGXSdKDR806JpuwX+yORo2JESvukknC4JduYmaBsLKpYVd7ESX8bt61W7RqO/8OnRdpEr7+v8x4Cbp0yyQi0923mmLwHHLYAQddcJEnD340tiOtp7POKadJ7bPfeZM5lBIQ2+mqy3bppc9+fXznur6uuqbKDTdV6ucNTrfs1t8Be9xWrUauH7yTz2uQn0/AGSW+VyYkbMiwiBGjosZsNW5CzFl7TTVG3HbjvHXMeyutMskU000zA+UkvgqLTHQC7asG30h88NERHH9a8yXqccEESfa6655Z7nvokTPOHkpIpemGadmO6/k2gWTLkStPvgKb4RUiICIpQlasRKkylDBZMSpHC20gBiYWNg4uHj4BIRGxCpWqVJOQkpFTUFIBiDChjAuptLGO6/mGqU+xNSJIkqYuo6dvOOLqC/p7Nw4HvDweXG07C3oKM4+tFvGEPD42Ef/EVPagWQBr+gsFlQpWOhqGf6DDN3Su6lq1ukDAF4+qRDuDkataIX0qoyccnvEPU2C/xjv+qBL5MV6QxJ2ORMSd8tMZjUh2O9yplnB4UWNggPPDTNhrEV/6oGZckYv9G3zGR9pGwBFWSlB5GGcOBML4R8yymr1YxbiPwniCwcG75sLXqyCP35jI8HJ+hEr/hjpLC3tUqHk7egsrO4s6i9hbPSROuzYaf9Wh5mUEOG82czAA4fTgm/EFexRMC953592BmN535TjG40po1A2FT/htc6Wr+XRUu9P+SjnsrthYEf6SS8CA/4XmIW8Un3AgAE4XFlZZvbKeiBbz11wZOejye51vrUx6xBH5P8Kb8I/4YHeNxsj4S35bCCbW4IjX5xSEz05AMzgazMAXnIMEgnVTYjiUcd04FmUzbyMDIN9yK3h5w38VQcpe"}];

return { CSS, FONTS };
})();
/* spotify.js */
(async () => {
// Animated lyrics inside Spotify, as an extension for Spicetify.
// build.py packs this file and the shared ones into animated-lyrics.js.
const { App, prefs } = $app;
const { icon } = $icons;
const { T } = $texts;
const { CSS, FONTS } = $assets;

const KEY = "animated-lyrics";
const CLIENT = "animated-lyrics 1.0.0";
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

while (!globalThis.Spicetify?.Player?.addEventListener || !Spicetify.Playbar?.Button || !Spicetify.LocalStorage) await sleep(200);

/* ---------- what is playing ---------- */

const coverOf = (m) => {
  const uri = m.image_xlarge_url || m.image_large_url || m.image_url || "";
  if (uri.startsWith("spotify:image:")) return `https://i.scdn.co/image/${uri.slice(14)}`;
  return uri.startsWith("https://") ? uri : "";
};

let song = null;
function current() {
  const item = Spicetify.Player.data?.item;
  if (!item) return (song = null);
  if (song?.id === item.uri) return song;
  const m = item.metadata || {};
  const artists = Object.keys(m).filter((k) => /^artist_name(:\d+)?$/.test(k)).sort().map((k) => m[k]);
  const image = coverOf(m);
  song = {
    id: item.uri, title: m.title || item.name || "", artist: artists.join(", "), lead: artists[0] || "", album: m.album_title || "",
    duration: (+m.duration || Spicetify.Player.getDuration() || 0) / 1000, image, art: !!image, cover: "",
  };
  return song;
}

/* ---------- lyrics from LRCLIB ---------- */

async function ask(path, query) {
  for (let turn = 0; turn < 2; turn++) {
    const r = await fetch(`https://lrclib.net/api/${path}?${new URLSearchParams(query)}`, { headers: { "Lrclib-Client": CLIENT } });
    if (r.status !== 429 && r.status !== 503) return { ok: r.ok, status: r.status, data: r.ok ? await r.json() : null };
    // busy: wait as long as it asks for, then try once more
    await sleep(Math.min(20, +r.headers.get("Retry-After") || 2) * 1000 + Math.random() * 500);
  }
  return { ok: false, status: 503, data: null };
}

// "Song - Remastered 2011" and "Song (feat. Someone)" are listed as "Song"
const short = (title) => title
  .replace(/\s+-\s+(remaster|radio|single|edit|version|live|acoustic|bonus|deluxe|mono|stereo|mix|\d{4}).*$/i, "")
  .replace(/\s*[([](feat|ft|with|mit|remaster|live|radio|deluxe|bonus|version|edit|explicit|clean|\d{4})[^)\]]*[)\]]/gi, "")
  .replace(/\s+-\s+.*$/, "")
  .trim() || title;
const leadOf = (a) => (a || "").split(/\s*(?:,|&|\bfeat\.?|\bft\.?|×|\/)\s*/i)[0].trim() || a;
const CREDIT_RE = /^(?:edition|published by|performed by|lyrics by|composed by|written by|producer|mixing|mastering|arranged by|vocals by|guitar|bass|drums|keyboards)\b|^(?:作词|作曲|编曲|制作人|混音|母带|录音|监制|出品|词\s*[:：]|曲\s*[:：])|musikverlag|gema|copyright/i;

const normText = (s) => (s || "")
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[’'`]/g, "")
  .replace(/\([^)]*\)|\[[^\]]*\]/g, " ")
  .replace(/[^\p{L}\p{N}\s]+/gu, " ")
  .replace(/\s+/g, " ")
  .trim();

const tokenSet = (s) => new Set(normText(s).split(" ").filter(Boolean));
function wordOverlap(a, b) {
  const sa = a instanceof Set ? a : tokenSet(a);
  const sb = b instanceof Set ? b : tokenSet(b);
  if (!sa.size || !sb.size) return 0;
  let hits = 0;
  for (const w of sa) if (sb.has(w)) hits++;
  return hits / Math.min(sa.size, sb.size);
}
function parseLrcSimple(lrc) {
  const out = [];
  for (const row of (lrc || "").split("\n")) {
    const m = row.match(/^\s*\[(\d+):(\d+(?:[.:]\d+)?)\]\s*(.*)$/);
    if (!m) continue;
    const text = m[3].replace(/<\d+:\d+(?:[.:]\d+)?>/g, "").replace(/[♪♫]/g, " ").replace(/\s+/g, " ").trim();
    if (!text) continue;
    const t = +m[1] * 60 + parseFloat(m[2].replace(":", "."));
    const norm = normText(text);
    if (norm) out.push({ t, text, norm, tokens: new Set(norm.split(" ").filter(Boolean)) });
  }
  out.sort((a, b) => a.t - b.t);
  return out;
}
function formatLrcTag(sec) {
  const clamped = Math.max(0, sec);
  return `[${String(Math.floor(clamped / 60)).padStart(2, "0")}:${(clamped % 60).toFixed(2).padStart(5, "0")}]`;
}
function median(values) {
  if (!values.length) return 0;
  const s = values.slice().sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}
function isCredit(text, timeMs, durMs, songTitle = "") {
  const trimmed = (text || "").trim();
  if (!trimmed) return true;
  if (timeMs < 1500 && durMs <= 50) return true;
  if (CREDIT_RE.test(trimmed)) return true;
  if (timeMs < 20000) {
    const slashCount = (trimmed.match(/\//g) || []).length;
    if (slashCount >= 2 && !/\b(ich|du|we|you|and|und|the|is|are|was|will|can|dont|don't|im|i'm)\b/i.test(trimmed)) return true;
    if (timeMs < 3000 && songTitle) {
      const nt = normText(trimmed);
      const st = normText(short(songTitle));
      if (st.length >= 3 && (nt === st || nt.startsWith(`${st} `) || nt.includes(st))) return true;
    }
  }
  return false;
}
function alignWordLinesToRef(bini, refLrc, songDuration = 0) {
  if (!bini?.wordLines?.length || !refLrc) return null;
  const refLines = parseLrcSimple(refLrc);
  const lpLines = bini.wordLines;
  if (refLines.length < 4 || lpLines.length < 4) return null;
  const diffs = [];
  for (const lp of lpLines) {
    const lpTokens = tokenSet(lp.text);
    if (!lpTokens.size) continue;
    let bestDiff = null, bestScore = 0;
    for (const ref of refLines) {
      const dt = ref.t - lp.t;
      if (Math.abs(dt) > 12) continue;
      const ov = wordOverlap(lpTokens, ref.tokens);
      if (ov >= 0.55) {
        const score = ov - Math.abs(dt) * 0.01;
        if (score > bestScore) { bestScore = score; bestDiff = dt; }
      }
    }
    if (bestDiff != null) diffs.push(bestDiff);
  }
  if (diffs.length < Math.max(4, Math.floor(Math.min(refLines.length, lpLines.length) * 0.35))) return null;
  const delta = median(diffs);
  const mad = median(diffs.map((d) => Math.abs(d - delta)));
  if (mad > 0.45 || Math.abs(delta) > 8.0) return null;
  if (songDuration > 30 && ((lpLines.at(-1).end || lpLines.at(-1).t) + delta) > songDuration + 10) return null;
  const shift = Math.abs(delta) > 0.08 ? delta : 0;
  const shiftedWordLines = lpLines.map((row) => {
    const t = Math.max(0, row.t + shift);
    const end = Math.max(t + 0.25, row.end + shift);
    let prevT = t;
    const words = (row.words || []).map((w) => {
      const wt = Math.max(prevT, w.t + shift);
      prevT = wt;
      return { text: w.text, t: wt, end: Math.max(wt + 0.06, w.end + shift) };
    });
    return { t, end, text: row.text, words };
  });
  return {
    ...bini,
    synced: shiftedWordLines.map((r) => `${formatLrcTag(r.t)}${r.text}`).join("\n"),
    wordLines: shiftedWordLines,
    songParts: bini.songParts ? bini.songParts.map((p) => ({ ...p, time: Math.max(0, p.time + shift) })) : null,
  };
}
function isDurationPlausible(bini, songDuration = 0) {
  if (!bini?.wordLines?.length && !bini?.synced) return false;
  if (!songDuration || songDuration <= 30) return true;
  if (bini.duration > 30 && Math.abs(bini.duration - songDuration) > 6) return false;
  const last = bini.wordLines?.at(-1);
  return !last || (last.end || last.t) <= songDuration + 8;
}

async function fetchJson(url, ms, headers = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(url, { signal: ctrl.signal, headers });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function parseBinimum(data, songObj = {}) {
  const rows = Array.isArray(data?.lyrics) ? data.lyrics : [];
  if (!rows.length) return null;
  const wordLines = [];
  const lrcRows = [];
  for (const l of rows) {
    const text = (l.text || "").trim();
    const time = Number(l.time || 0);
    const duration = Number(l.duration || 0);
    if (isCredit(text, time, duration, songObj?.title || "")) continue;
    const t = Math.max(0, time / 1000);
    const end = Math.max(t + 0.4, (time + Math.max(400, duration)) / 1000);
    if (Array.isArray(l.syllabus) && l.syllabus.length) {
      const words = [];
      let buf = "", wStart = 0, wEnd = 0, newWord = true, prevEnd = t;
      for (const s of l.syllabus) {
        const raw = s.text || "";
        const piece = raw.trim();
        const rawTime = s.time;
        let st = rawTime == null || (Number(rawTime) === 0 && time > 1000) ? prevEnd : Number(rawTime) / 1000;
        if (st < t - 0.5 || st > end + 1.5) st = prevEnd;
        st = Math.max(t, st);
        const en = Math.max(st + 0.06, st + Math.max(80, Number(s.duration || 120)) / 1000);
        const startsSpace = /^\s/.test(raw);
        const endsSpace = /\s$/.test(raw);
        if (startsSpace && buf) { words.push({ text: buf, t: wStart, end: wEnd }); buf = ""; newWord = true; }
        if (!piece) { if (buf) { words.push({ text: buf, t: wStart, end: wEnd }); buf = ""; } newWord = true; continue; }
        if (newWord) { if (buf) words.push({ text: buf, t: wStart, end: wEnd }); buf = piece; wStart = st; wEnd = en; }
        else { buf += piece; wEnd = Math.max(wEnd, en); }
        prevEnd = Math.max(prevEnd, en);
        newWord = endsSpace;
      }
      if (buf) words.push({ text: buf, t: wStart, end: wEnd });
      if (words.length) {
        let lastT = t;
        for (const w of words) { if (w.t < lastT) w.t = lastT; if (w.end < w.t + 0.06) w.end = w.t + 0.06; lastT = w.t; }
        wordLines.push({ t, end: Math.max(end, words.at(-1).end), text, words });
      }
    }
    lrcRows.push({ t, row: `${formatLrcTag(t)}${text}` });
  }
  lrcRows.sort((a, b) => a.t - b.t);
  wordLines.sort((a, b) => a.t - b.t);
  if (lrcRows.length < 4) return null;
  const songParts = (data.metadata?.songParts || [])
    .filter((p) => p?.name)
    .map((p) => ({ name: p.name, time: Math.max(0, (p.time || 0) / 1000), duration: (p.duration || 0) / 1000 }));
  const rawDur = Number(data.metadata?.duration || 0);
  return {
    plain: wordLines.length ? wordLines.map((l) => l.text).join("\n") : rows.map((l) => l.text).filter(Boolean).join("\n"),
    synced: lrcRows.map((x) => x.row).join("\n"),
    wordLines: wordLines.length >= 4 ? wordLines : null,
    songParts: songParts.length ? songParts : null,
    duration: rawDur > 1000 ? rawDur / 1000 : rawDur,
  };
}

async function fetchBinimum(s, ms) {
  const q = new URLSearchParams({ title: short(s.title), artist: leadOf(s.lead), ...(s.duration ? { duration: String(Math.round(s.duration)) } : {}) });
  return parseBinimum(await fetchJson(`https://lyricsplus.binimum.org/v2/lyrics/get?${q}`, ms), s);
}

async function fetchKaralyr(s, ms) {
  const q = new URLSearchParams({ q: `${short(s.title)} ${leadOf(s.lead)}`.trim() });
  const hits = await fetchJson(`https://www.karalyr.com/api/search?${q}`, ms);
  if (!Array.isArray(hits) || !hits.length) return null;
  const near = (x) => Math.abs((x.duration || 0) - s.duration);
  const ok = hits.filter((x) => !s.duration || !x.duration || near(x) <= 4).sort((a, b) => near(a) - near(b));
  const hit = ok.find((x) => x.syncedLyrics) || ok.find((x) => x.plainLyrics);
  return hit ? { plain: hit.plainLyrics || "", synced: hit.syncedLyrics || "", wordLines: null, songParts: null } : null;
}

async function fetchOvh(s, ms) {
  const url = `https://api.lyrics.ovh/v1/${encodeURIComponent(leadOf(s.lead))}/${encodeURIComponent(short(s.title))}`;
  const d = await fetchJson(url, ms);
  return d?.lyrics ? { plain: d.lyrics.trim(), synced: "", wordLines: null, songParts: null } : null;
}

async function find(s) {
  const exactRes = await ask("get", { track_name: s.title, artist_name: leadOf(s.lead), ...(s.album && { album_name: s.album }), duration: Math.round(s.duration) });
  const exact = exactRes.data;
  if (exact?.syncedLyrics || exact?.instrumental) return { plain: exact.plainLyrics || "", synced: exact.syncedLyrics || "", wordLines: null, songParts: null };
  const near = (x) => Math.abs((x.duration || 0) - s.duration);
  const searchRes = await ask("search", { track_name: short(s.title), artist_name: leadOf(s.lead) });
  const hits = (Array.isArray(searchRes.data) ? searchRes.data : []).filter((x) => near(x) <= 4).sort((a, b) => near(a) - near(b));
  const lrclibHit = hits.find((x) => x.syncedLyrics) || exact || hits.find((x) => x.plainLyrics);
  if (lrclibHit?.syncedLyrics) return { plain: lrclibHit.plainLyrics || "", synced: lrclibHit.syncedLyrics, wordLines: null, songParts: null };

  // Fallback to extra CORS-enabled lyrics sources (word-synced LyricsPlus, Karalyr, lyrics.ovh)
  const hasPlain = !!lrclibHit?.plainLyrics;
  const down = exactRes.status >= 500 || searchRes.status >= 500;
  const ms = hasPlain || down ? 450 : 3500;
  const [bini, kara, ovh] = await Promise.all([
    fetchBinimum(s, ms),
    fetchKaralyr(s, ms),
    hasPlain || down ? Promise.resolve(null) : fetchOvh(s, ms),
  ]);
  if (bini?.synced && kara?.synced) {
    const aligned = alignWordLinesToRef(bini, kara.synced, s.duration);
    if (aligned) return aligned;
    return kara;
  }
  if (bini?.synced && isDurationPlausible(bini, s.duration)) return bini;
  if (kara?.synced) return kara;
  if (hasPlain) return { plain: lrclibHit.plainLyrics, synced: "", wordLines: null, songParts: null };
  if (kara?.plain) return kara;
  return ovh || {};
}

const kept = new Map(); // the last songs, so that going back does not ask again
async function lyrics(s) {
  if (!s.title || !/^spotify:(track|local):/.test(s.id)) return {}; // podcasts and ads
  if (!kept.has(s.id)) {
    const hit = await find(s);
    kept.set(s.id, { plain: hit?.plain || "", synced: hit?.synced || "", wordLines: hit?.wordLines || null, songParts: hit?.songParts || null });
    if (kept.size > 30) kept.delete(kept.keys().next().value);
  }
  return kept.get(s.id);
}

/* ---------- colors of the cover ---------- */

async function palette(url) {
  if (!url) return null;
  const img = Object.assign(new Image(), { crossOrigin: "anonymous", src: url });
  await img.decode();
  const c = Object.assign(document.createElement("canvas"), { width: 32, height: 32 });
  const g = c.getContext("2d");
  g.drawImage(img, 0, 0, 32, 32);
  const px = g.getImageData(0, 0, 32, 32).data;
  // the hues that fill the cover the most, strong colors count more
  const bins = Array.from({ length: 12 }, () => ({ n: 0, r: 0, g: 0, b: 0 }));
  for (let i = 0; i < px.length; i += 4) {
    const [r, gr, b] = px.subarray(i, i + 3);
    const mx = Math.max(r, gr, b), d = mx - Math.min(r, gr, b);
    if (d < 24) continue;
    const h = mx === r ? ((gr - b) / d + 6) % 6 : mx === gr ? (b - r) / d + 2 : (r - gr) / d + 4;
    const bin = bins[Math.round(h * 2) % 12], w = (d / mx) * (d / 255);
    bin.n += w; bin.r += r * w; bin.g += gr * w; bin.b += b * w;
  }
  const [one, two] = bins.filter((x) => x.n > 1).sort((a, b) => b.n - a.n).map((x) => [x.r / x.n, x.g / x.n, x.b / x.n]);
  return { primary: one || [128, 128, 128], accent: two };
}

/* ---------- the page over Spotify ---------- */

const player = {
  now: () => ({ song: current(), position: Spicetify.Player.getProgress() / 1000 }),
  async lyrics(s) {
    const [text, colors] = await Promise.all([lyrics(s).catch(() => ({})), palette(s.image).catch(() => null)]);
    return { ...text, palette: colors };
  },
  cover: async (s) => s.image,
  async audio() {
    try { return (await Spicetify.getAudioData?.()) || null; } catch { return null; }
  },
};

try { Object.assign(prefs, JSON.parse(Spicetify.LocalStorage.get(KEY) || "{}")); } catch {}
const save = () => Spicetify.LocalStorage.set(KEY, JSON.stringify(prefs));

// handed over as data, so that no rule of Spotify about fonts gets in the way
for (const { family, data, ...rest } of FONTS) {
  const face = new FontFace(family, Uint8Array.from(atob(data), (c) => c.charCodeAt(0)), rest);
  document.fonts.add(face);
  face.load().catch(() => {});
}

let app = null;
const sign = icon("format-text").querySelector("path").getAttribute("d");
const button = new Spicetify.Playbar.Button(T.title, `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="${sign}"/></svg>`, () => {
  if (app) return app.close();
  // in a shadow tree the styles of Spotify and its themes stay out, and these stay in
  const holder = document.createElement("div");
  const root = holder.attachShadow({ mode: "open" });
  root.append(Object.assign(document.createElement("style"), { textContent: CSS }));
  document.body.append(holder);
  app = new App({ player, save, mount: root, onClose: () => { app = null; holder.remove(); button.active = false; } });
  button.active = true;
  app.open();
});
})();
})();
