/* ════════════════════════════════════════════════════════════════════════════
   STATE — All mutable runtime state
   ════════════════════════════════════════════════════════════════════════════ */

let hist       = [];
let hidx       = -1;
let cwd        = '/root';
let iMode      = false;   // interactive cat mode
let iFile      = null;
let iAppend    = false;
let iBuf       = [];
let captureMode = false;
let captureBuf  = [];
let isDragging  = false;
let isResizing  = false;

// Chapter 7 runtime vars
let userVars    = {};
let histsizeVal = 1000;
let ps1Val      = 'root@kali:~#';

// Exercise completion tracking (135 exercises)
let completed = new Array(135).fill(false);

// Matrix animation
let matrixAnimationId = null;

// Chapter 12 service/mode vars
let mysqlMode       = false;
let msfMode         = false;
let postgresMode    = false;
let apacheRunning   = false;
let sshRunning      = false;
let mysqlRunning    = false;
let postgresRunning = false;
let mysqlDb         = 'none';
