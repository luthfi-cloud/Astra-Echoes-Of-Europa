// ASTRA: ECHOES OF EUROPA
// Standalone ES Module 3D Exploration Game using Three.js r160 CDN (no build step required)

const THREE_CDN_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const SAVE_KEY = 'astra_europa_save_v1';
const PLAY_RADIUS = 82;
const SCAN_DURATION = 1.65;
const SCAN_CIRCUMFERENCE = 2 * Math.PI * 50;

const IS_MOBILE = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
  (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

// ---------------------------------------------------------------------------
// DOM References
// ---------------------------------------------------------------------------
const ui = {
  container: document.getElementById('game-container'),
  loadingScreen: document.getElementById('loading-screen'),
  loadingBar: document.getElementById('loading-bar'),
  loadingStatus: document.getElementById('loading-status'),
  errorBox: document.getElementById('error-box'),
  errorMessage: document.getElementById('error-message'),
  btnRetryLoad: document.getElementById('btn-retry-load'),

  mainMenu: document.getElementById('main-menu'),
  btnNewGame: document.getElementById('btn-new-game'),
  btnContinue: document.getElementById('btn-continue'),
  btnOpenSettings: document.getElementById('btn-open-settings'),
  btnOpenCredits: document.getElementById('btn-open-credits'),

  hud: document.getElementById('hud'),
  missionText: document.getElementById('mission-text'),
  anomalyBar: document.getElementById('anomaly-bar'),
  anomalyCount: document.getElementById('anomaly-count'),
  locationName: document.getElementById('location-name'),
  coordReadout: document.getElementById('coord-readout'),
  btnHudMute: document.getElementById('btn-hud-mute'),
  btnHudPause: document.getElementById('btn-hud-pause'),
  crosshair: document.getElementById('crosshair'),
  scannerUi: document.getElementById('scanner-ui'),
  scannerArc: document.getElementById('scanner-arc'),
  scannerPercent: document.getElementById('scanner-percent'),
  interactPrompt: document.getElementById('interact-prompt'),
  interactKey: document.getElementById('interact-key'),
  interactTitle: document.getElementById('interact-title'),
  interactAction: document.getElementById('interact-action'),
  messageBox: document.getElementById('message-box'),
  messageTag: document.getElementById('message-tag'),
  messageTitle: document.getElementById('message-title'),
  messageBody: document.getElementById('message-body'),
  btnCloseMessage: document.getElementById('btn-close-message'),
  pointerHint: document.getElementById('pointer-hint'),

  mobileControls: document.getElementById('mobile-controls'),
  ctrlJoystick: document.getElementById('ctrl-joystick'),
  joystickBase: document.getElementById('joystick-base'),
  joystickStick: document.getElementById('joystick-stick'),
  touchLookZone: document.getElementById('touch-look-zone'),
  btnMobileInteract: document.getElementById('btn-mobile-interact'),
  btnMobileSprint: document.getElementById('btn-mobile-sprint'),
  btnMobileJump: document.getElementById('btn-mobile-jump'),

  customizeOverlay: document.getElementById('customize-overlay'),
  customizeTopbar: document.getElementById('customize-topbar'),
  customizeModeLabel: document.getElementById('customize-mode-label'),
  customizeDragIndicator: document.getElementById('customize-drag-indicator'),
  dragCtrlName: document.getElementById('drag-ctrl-name'),
  dragCtrlCoords: document.getElementById('drag-ctrl-coords'),
  customizePanel: document.getElementById('customize-panel'),
  btnCustomizeTogglePanel: document.getElementById('btn-customize-toggle-panel'),
  btnCustomizeCancel: document.getElementById('btn-customize-cancel'),
  btnCustomizeApply: document.getElementById('btn-customize-apply'),
  czActivePreset: document.getElementById('cz-active-preset'),
  presetConfirm: document.getElementById('preset-confirm'),
  btnPresetYes: document.getElementById('btn-preset-yes'),
  btnPresetNo: document.getElementById('btn-preset-no'),
  czBtnSizeVal: document.getElementById('cz-btn-size-val'),
  sliderBtnSize: document.getElementById('slider-btn-size'),
  czJoySizeVal: document.getElementById('cz-joy-size-val'),
  sliderJoySize: document.getElementById('slider-joy-size'),
  czOpacityVal: document.getElementById('cz-opacity-val'),
  sliderOpacity: document.getElementById('slider-opacity'),
  czSpacingVal: document.getElementById('cz-spacing-val'),
  sliderSpacing: document.getElementById('slider-spacing'),
  czJoySensVal: document.getElementById('cz-joy-sens-val'),
  sliderJoySens: document.getElementById('slider-joy-sens'),
  czCamSensVal: document.getElementById('cz-cam-sens-val'),
  sliderCamSens: document.getElementById('slider-cam-sens'),
  btnCzEditPos: document.getElementById('btn-cz-edit-pos'),
  btnCzPreview: document.getElementById('btn-cz-preview'),
  btnCzReset: document.getElementById('btn-cz-reset'),
  btnCzSave: document.getElementById('btn-cz-save'),
  btnOpenCustomize: document.getElementById('btn-open-customize'),

  pauseMenu: document.getElementById('pause-menu'),
  btnResume: document.getElementById('btn-resume'),
  btnPauseCustomize: document.getElementById('btn-pause-customize'),
  btnPauseSettings: document.getElementById('btn-pause-settings'),
  btnReturnMenu: document.getElementById('btn-return-menu'),

  settingsMenu: document.getElementById('settings-menu'),
  btnQualityLow: document.getElementById('btn-quality-low'),
  btnQualityHigh: document.getElementById('btn-quality-high'),
  volumeSlider: document.getElementById('volume-slider'),
  volumeValue: document.getElementById('volume-value'),
  muteToggle: document.getElementById('mute-toggle'),
  btnResetSave: document.getElementById('btn-reset-save'),
  resetConfirm: document.getElementById('reset-confirm'),
  btnResetYes: document.getElementById('btn-reset-yes'),
  btnResetNo: document.getElementById('btn-reset-no'),
  btnCloseSettings: document.getElementById('btn-close-settings'),

  creditsMenu: document.getElementById('credits-menu'),
  btnCloseCredits: document.getElementById('btn-close-credits'),

  completeScreen: document.getElementById('complete-screen'),
  statAnomalies: document.getElementById('stat-anomalies'),
  statTime: document.getElementById('stat-time'),
  btnCompleteNew: document.getElementById('btn-complete-new'),
  btnCompleteMenu: document.getElementById('btn-complete-menu'),
};

// ---------------------------------------------------------------------------
// Utility Helpers
// ---------------------------------------------------------------------------
function setLoading(percent, status) {
  ui.loadingBar.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  if (status) ui.loadingStatus.textContent = status;
}

function showLoadError(msg) {
  ui.errorBox.classList.remove('hidden');
  ui.errorMessage.textContent = msg;
  ui.loadingStatus.textContent = 'Koneksi ke CDN gagal.';
}

ui.btnRetryLoad.addEventListener('click', () => window.location.reload());

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothAngleLerp(a, b, t) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function seededRand(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// ---------------------------------------------------------------------------
// Terrain Heightmap (Shared by Mesh, Player, Camera & Objects)
// ---------------------------------------------------------------------------
function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function getTerrainHeight(x, z) {
  // Base gentle icy dunes
  let h =
    Math.sin(x * 0.045) * Math.cos(z * 0.04) * 1.35 +
    Math.sin(x * 0.11 + z * 0.07) * 0.48 +
    Math.cos(x * 0.025 - z * 0.055) * 0.9;

  // Flatten Landing Pad area around (0, 6)
  const dLand = Math.hypot(x, z - 6);
  const landFlat = 1 - smoothstep(7, 18, dLand);
  h = lerp(h, 0.0, landFlat);

  // Flatten Research Facility pad around (0, -46)
  const dFac = Math.hypot(x, z + 46);
  const facFlat = 1 - smoothstep(10, 22, dFac);
  h = lerp(h, 0.4, facFlat);

  // Raise subtle ridge for Signal Tower at (44, -58)
  const dTower = Math.hypot(x - 44, z + 58);
  const towerPlateau = 1 - smoothstep(6, 19, dTower);
  h = lerp(h, 4.2, towerPlateau);

  // Crater depression around (-34, -18)
  const dCrater = Math.hypot(x + 34, z + 18);
  if (dCrater < 18) {
    const rim = Math.exp(-Math.pow((dCrater - 12.5) / 3.2, 2)) * 1.9;
    const bowl = -Math.exp(-Math.pow(dCrater / 8.5, 2)) * 2.2;
    h += rim + bowl;
  }

  // Secondary smaller crater at (30, 12)
  const dCrater2 = Math.hypot(x - 30, z - 12);
  if (dCrater2 < 14) {
    const rim2 = Math.exp(-Math.pow((dCrater2 - 9.5) / 2.5, 2)) * 1.35;
    const bowl2 = -Math.exp(-Math.pow(dCrater2 / 6.2, 2)) * 1.5;
    h += rim2 + bowl2;
  }

  // Distant encircling icy mountains beyond playable radius
  const dist = Math.hypot(x, z);
  if (dist > 78) {
    const ridgeFactor = smoothstep(78, 122, dist);
    const angle = Math.atan2(z, x);
    const peak =
      Math.abs(Math.sin(angle * 7 + 0.5)) * 16 +
      Math.abs(Math.cos(angle * 13 - 1.1)) * 10 +
      6;
    h += ridgeFactor * peak;
  }

  return h;
}

// ---------------------------------------------------------------------------
// Procedural Web Audio Engine
// ---------------------------------------------------------------------------
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.ambientGain = null;
    this.volume = 0.7;
    this.muted = false;
    this.initialized = false;
  }

  unlock() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      this.master.connect(this.ctx.destination);
      this.startAmbient();
      this.initialized = true;
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  setVolume(v) {
    this.volume = clamp(v, 0, 1);
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  setMuted(m) {
    this.muted = Boolean(m);
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
    }
  }

  startAmbient() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.value = 0.14;
    this.ambientGain.connect(this.master);

    // Filtered noise for eerie Europa icy wind
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 2.2;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 320;
    filter.Q.value = 1.6;

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start(now);

    noise.connect(filter);
    filter.connect(this.ambientGain);
    noise.start(now);

    // Deep atmospheric harmonic drone
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 58;
    oscGain.gain.value = 0.22;
    osc.connect(oscGain);
    oscGain.connect(this.ambientGain);
    osc.start(now);
  }

  playFootstep(running = false) {
    if (!this.initialized || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const len = Math.floor(this.ctx.sampleRate * 0.07);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, 2.2);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const filt = this.ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = running ? 1150 + Math.random() * 250 : 880 + Math.random() * 200;
    filt.Q.value = 1.4;

    const gain = this.ctx.createGain();
    gain.gain.value = running ? 0.14 : 0.08;

    src.connect(filt);
    filt.connect(gain);
    gain.connect(this.master);
    src.start(now);
  }

  playInteract() {
    if (!this.initialized || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  playScanTick(progress) {
    if (!this.initialized || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340 + progress * 560, now);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playScanComplete() {
    if (!this.initialized || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.08;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(t);
      osc.stop(t + 0.46);
    });
  }

  playGateOpen() {
    if (!this.initialized || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.linearRampToValueAtTime(72, now + 1.1);
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 260;
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.25);
    osc.connect(filt);
    filt.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + 1.3);
  }

  playTerminal() {
    if (!this.initialized || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    [440, 660, 587.33, 880].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      const t = now + idx * 0.09;
      osc.frequency.setValueAtTime(f, t);
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = 1400;
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(filt);
      filt.connect(gain);
      gain.connect(this.master);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  }

  playMissionComplete() {
    if (!this.initialized || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99];
    notes.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      const t = now + i * 0.16;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 1.8);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(t);
      osc.stop(t + 1.9);
    });
  }
}

// ---------------------------------------------------------------------------
// Save System (localStorage)
// ---------------------------------------------------------------------------
const CONTROL_LABELS = {
  joystick: 'Joystick',
  interact: 'Aksi (E)',
  jump: 'Lompat',
  sprint: 'Lari',
};

const CONTROL_PRESETS = {
  default: {
    joystickSize: 108,
    sizes: { interact: 58, jump: 50, sprint: 50 },
    opacity: 85,
    spacing: 14,
    joystickSensitivity: 1.0,
    cameraSensitivity: 1.0,
    positions: {
      portrait: {
        joystick: { x: 0.19, y: 0.84 },
        interact: { x: 0.86, y: 0.72 },
        jump: { x: 0.86, y: 0.86 },
        sprint: { x: 0.68, y: 0.86 },
      },
      landscape: {
        joystick: { x: 0.13, y: 0.74 },
        interact: { x: 0.89, y: 0.56 },
        jump: { x: 0.89, y: 0.80 },
        sprint: { x: 0.78, y: 0.80 },
      },
    },
  },
  compact: {
    joystickSize: 96,
    sizes: { interact: 54, jump: 46, sprint: 46 },
    opacity: 75,
    spacing: 10,
    joystickSensitivity: 1.1,
    cameraSensitivity: 1.05,
    positions: {
      portrait: {
        joystick: { x: 0.17, y: 0.87 },
        interact: { x: 0.88, y: 0.76 },
        jump: { x: 0.88, y: 0.88 },
        sprint: { x: 0.72, y: 0.88 },
      },
      landscape: {
        joystick: { x: 0.11, y: 0.78 },
        interact: { x: 0.91, y: 0.60 },
        jump: { x: 0.91, y: 0.82 },
        sprint: { x: 0.82, y: 0.82 },
      },
    },
  },
  comfortable: {
    joystickSize: 115,
    sizes: { interact: 62, jump: 54, sprint: 54 },
    opacity: 92,
    spacing: 20,
    joystickSensitivity: 0.95,
    cameraSensitivity: 0.95,
    positions: {
      portrait: {
        joystick: { x: 0.21, y: 0.82 },
        interact: { x: 0.84, y: 0.68 },
        jump: { x: 0.84, y: 0.84 },
        sprint: { x: 0.64, y: 0.84 },
      },
      landscape: {
        joystick: { x: 0.14, y: 0.72 },
        interact: { x: 0.88, y: 0.52 },
        jump: { x: 0.88, y: 0.79 },
        sprint: { x: 0.75, y: 0.79 },
      },
    },
  },
};

function cloneObj(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function defaultControlsConfig() {
  return {
    preset: 'default',
    hasCustom: false,
    customSnapshot: null,
    ...cloneObj(CONTROL_PRESETS.default),
  };
}

const DEFAULT_SAVE = () => ({
  hasStarted: false,
  scannedAnomalies: [],
  beaconChecked: false,
  crateChecked: false,
  facilityUnlocked: false,
  terminalRead: false,
  hologramViewed: false,
  towerActivated: false,
  completed: false,
  elapsedSeconds: 0,
  playerPos: { x: 0, z: 12 },
  settings: {
    quality: IS_MOBILE ? 'low' : 'high',
    volume: 70,
    muted: false,
  },
  controls: defaultControlsConfig(),
});

function mergeControls(saved) {
  const def = defaultControlsConfig();
  if (!saved || typeof saved !== 'object') return def;
  return {
    ...def,
    ...saved,
    sizes: { ...def.sizes, ...(saved.sizes || {}) },
    positions: {
      portrait: {
        ...def.positions.portrait,
        ...((saved.positions && saved.positions.portrait) || {}),
      },
      landscape: {
        ...def.positions.landscape,
        ...((saved.positions && saved.positions.landscape) || {}),
      },
    },
  };
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return DEFAULT_SAVE();
    const parsed = JSON.parse(raw);
    const def = DEFAULT_SAVE();
    return {
      ...def,
      ...parsed,
      scannedAnomalies: Array.isArray(parsed.scannedAnomalies) ? parsed.scannedAnomalies : [],
      playerPos: parsed.playerPos && typeof parsed.playerPos.x === 'number' ? parsed.playerPos : def.playerPos,
      settings: {
        ...def.settings,
        ...(parsed.settings || {}),
      },
      controls: mergeControls(parsed.controls),
    };
  } catch {
    return DEFAULT_SAVE();
  }
}

function persistSave(data) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // Storage quota or private mode
  }
}

function hasPlayableProgress(data) {
  return Boolean(data && data.hasStarted && !data.completed);
}

// ---------------------------------------------------------------------------
// Main Game Bootstrap
// ---------------------------------------------------------------------------
async function initGame() {
  setLoading(20, 'Memuat engine Three.js...');

  let THREE;
  try {
    THREE = await import(THREE_CDN_URL);
  } catch (err) {
    console.error('Three.js load error:', err);
    showLoadError('Gagal memuat Three.js dari CDN jsDelivr. Pastikan perangkat terhubung ke internet lalu muat ulang halaman.');
    return;
  }

  setLoading(42, 'Membentuk atmosfer dan lanskap es...');

  // -------------------------------------------------------------------------
  // State & Sound
  // -------------------------------------------------------------------------
  const sound = new SoundEngine();
  let saveData = loadSave();
  sound.setVolume(saveData.settings.volume / 100);
  sound.setMuted(saveData.settings.muted);

  let mode = 'menu'; // 'menu' | 'playing' | 'paused' | 'ending' | 'complete'
  let previousOverlayOrigin = 'menu';
  let endingTimer = 0;
  let lastFootstepPhase = 0;
  let messageTimer = null;
  let saveThrottle = 0;

  // Input state
  const keys = {};
  let pointerDragging = false;
  let pointerLockActive = false;
  let camYaw = 0;
  let camPitch = 0.28;
  let touchLookId = null;
  let touchLookLast = { x: 0, y: 0 };
  let joystickId = null;
  let joystickOrigin = { x: 0, y: 0 };
  const joystickVec = { x: 0, y: 0 };
  let mobileSprint = false;

  // Player physics
  const playerPos = new THREE.Vector3(0, getTerrainHeight(0, 12), 12);
  const playerVel = new THREE.Vector3();
  let playerFacing = Math.PI;
  let isGrounded = true;
  let animTime = 0;

  // Scanning state
  let activeInteractable = null;
  let scanningTarget = null;
  let scanProgress = 0;
  let scanTickTimer = 0;

  // -------------------------------------------------------------------------
  // Renderer, Scene, Camera
  // -------------------------------------------------------------------------
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !IS_MOBILE,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    console.error('WebGL error:', err);
    showLoadError('Browser atau perangkat ini tidak mendukung WebGL yang diperlukan untuk menampilkan dunia 3D.');
    return;
  }

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.setSize(window.innerWidth, window.innerHeight);
  ui.container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x040b18);
  scene.fog = new THREE.FogExp2(0x091a30, 0.0085);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.15, 480);

  // -------------------------------------------------------------------------
  // Procedural Textures
  // -------------------------------------------------------------------------
  function createIceTextures() {
    const size = 512;
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = size;
    colorCanvas.height = size;
    const ctx = colorCanvas.getContext('2d');

    ctx.fillStyle = '#c4dff2';
    ctx.fillRect(0, 0, size, size);

    const rand = seededRand(42);
    // Soft frosty patches
    for (let i = 0; i < 120; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 18 + rand() * 75;
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      const bright = rand() > 0.45;
      g.addColorStop(0, bright ? 'rgba(235, 248, 255, 0.35)' : 'rgba(110, 165, 205, 0.25)');
      g.addColorStop(1, 'rgba(180, 215, 238, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Surface cracks (Europa lineae)
    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bctx = bumpCanvas.getContext('2d');
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 38; i++) {
      let cx = rand() * size;
      let cy = rand() * size;
      let ang = rand() * Math.PI * 2;
      ctx.beginPath();
      bctx.beginPath();
      ctx.moveTo(cx, cy);
      bctx.moveTo(cx, cy);
      const steps = 6 + Math.floor(rand() * 8);
      for (let s = 0; s < steps; s++) {
        cx += Math.cos(ang) * (16 + rand() * 24);
        cy += Math.sin(ang) * (16 + rand() * 24);
        ang += (rand() - 0.5) * 0.65;
        ctx.lineTo(cx, cy);
        bctx.lineTo(cx, cy);
      }
      ctx.strokeStyle = rand() > 0.35 ? 'rgba(72, 118, 158, 0.38)' : 'rgba(155, 92, 68, 0.2)';
      ctx.lineWidth = 1 + rand() * 2.4;
      ctx.stroke();

      bctx.strokeStyle = 'rgba(30, 30, 30, 0.65)';
      bctx.lineWidth = 2 + rand() * 2;
      bctx.stroke();
    }

    const map = new THREE.CanvasTexture(colorCanvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(16, 16);
    map.colorSpace = THREE.SRGBColorSpace;

    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(16, 16);

    return { map, bumpMap };
  }

  function createMetalTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#bccad6';
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = '#6f8294';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, 248, 120);
    ctx.strokeRect(4, 132, 120, 120);
    ctx.strokeRect(132, 132, 120, 120);

    // Subtle rivets
    ctx.fillStyle = '#5b6c7d';
    for (let x = 14; x < 250; x += 28) {
      ctx.beginPath(); ctx.arc(x, 14, 2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x, 114, 2, 0, Math.PI * 2); ctx.fill();
    }

    // Subtle hazard stripe band
    ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
    ctx.fillRect(8, 224, 240, 16);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createJupiterTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');

    const bands = [
      '#c8b39a', '#a87d5b', '#e3d1b7', '#9b6745', '#d5be9e',
      '#7d5439', '#e6d7c1', '#c18e65', '#926043', '#d7c3a8',
      '#b28562', '#cbb79f',
    ];
    const bh = c.height / bands.length;
    bands.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(0, i * bh, c.width, bh + 1);
    });

    const rand = seededRand(99);
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 244, 224, 0.22)' : 'rgba(110, 62, 34, 0.22)';
      ctx.beginPath();
      ctx.ellipse(rand() * c.width, rand() * c.height, 26 + rand() * 70, 2 + rand() * 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Great Red Spot
    const grs = ctx.createRadialGradient(310, 156, 4, 310, 156, 36);
    grs.addColorStop(0, '#a8442a');
    grs.addColorStop(0.55, '#c9653f');
    grs.addColorStop(1, 'rgba(201, 101, 63, 0)');
    ctx.fillStyle = grs;
    ctx.beginPath();
    ctx.ellipse(310, 156, 40, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createGlowTexture(colorHex) {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const col = new THREE.Color(colorHex);
    const r = Math.round(col.r * 255);
    const g = Math.round(col.g * 255);
    const b = Math.round(col.b * 255);
    const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    grad.addColorStop(0, `rgba(${r},${g},${b},1)`);
    grad.addColorStop(0.28, `rgba(${r},${g},${b},0.65)`);
    grad.addColorStop(0.65, `rgba(${r},${g},${b},0.16)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const iceTex = createIceTextures();
  const metalTex = createMetalTexture();
  const jupiterTex = createJupiterTexture();
  const glowCyanTex = createGlowTexture(0x38bdf8);
  const glowAmberTex = createGlowTexture(0xf59e0b);
  const glowGreenTex = createGlowTexture(0x34d399);

  // -------------------------------------------------------------------------
  // Lighting
  // -------------------------------------------------------------------------
  const ambientLight = new THREE.AmbientLight(0x4b6e94, 0.58);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0x8ec5f0, 0x0b1f33, 0.65);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff0dd, 1.85);
  sunLight.position.set(55, 72, 42);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 220;
  const d = 88;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.bias = -0.0006;
  scene.add(sunLight);

  // Cool rim fill reflecting off Jupiter
  const jupiterFill = new THREE.DirectionalLight(0x9bd1ff, 0.45);
  jupiterFill.position.set(-60, 45, -80);
  scene.add(jupiterFill);

  // -------------------------------------------------------------------------
  // Sky, Stars & Jupiter
  // -------------------------------------------------------------------------
  function buildSky() {
    // Starfield
    const starCount = IS_MOBILE ? 900 : 1800;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const rand = seededRand(777);
    for (let i = 0; i < starCount; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      const rad = 240 + rand() * 140;
      starPositions[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = Math.abs(rad * Math.cos(phi)) + 12;
      starPositions[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta);

      const tint = rand();
      const col = tint > 0.78 ? new THREE.Color(0x9bd6ff) : tint > 0.15 ? new THREE.Color(0xffffff) : new THREE.Color(0xffe1b8);
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const starMat = new THREE.PointsMaterial({
      size: 1.4,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      fog: false,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Massive Jupiter in the sky behind the facility & tower
    const jupGeo = new THREE.SphereGeometry(52, 48, 36);
    const jupMat = new THREE.MeshStandardMaterial({
      map: jupiterTex,
      roughness: 0.92,
      metalness: 0.0,
      emissive: new THREE.Color(0x3a2414),
      emissiveIntensity: 0.28,
      fog: false,
    });
    const jupiter = new THREE.Mesh(jupGeo, jupMat);
    jupiter.position.set(-18, 72, -195);
    jupiter.rotation.z = 0.08;
    scene.add(jupiter);

    // Subtle atmospheric halo around Jupiter
    const jupHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createGlowTexture(0xffcfa0),
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
      })
    );
    jupHalo.position.copy(jupiter.position);
    jupHalo.scale.set(168, 168, 1);
    scene.add(jupHalo);

    // Neighboring moon (Io silhouette)
    const io = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 18, 14),
      new THREE.MeshStandardMaterial({
        color: 0xe8c766,
        emissive: 0x3b2c0a,
        roughness: 0.95,
        fog: false,
      })
    );
    io.position.set(58, 92, -185);
    scene.add(io);

    return { jupiter, io };
  }

  const skyRefs = buildSky();

  // -------------------------------------------------------------------------
  // Terrain Mesh & Glowing Subsurface Fissures
  // -------------------------------------------------------------------------
  const terrainSegs = IS_MOBILE ? 72 : 116;
  const terrainGeo = new THREE.PlaneGeometry(260, 260, terrainSegs, terrainSegs);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  const colLow = new THREE.Color(0x35587a);
  const colMid = new THREE.Color(0x9fc9e6);
  const colHigh = new THREE.Color(0xdcf1ff);
  const tmpColor = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = getTerrainHeight(x, z);
    posAttr.setY(i, y);

    const t = clamp((y + 2.5) / 14, 0, 1);
    if (t < 0.35) {
      tmpColor.copy(colLow).lerp(colMid, t / 0.35);
    } else {
      tmpColor.copy(colMid).lerp(colHigh, (t - 0.35) / 0.65);
    }
    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    map: iceTex.map,
    bumpMap: iceTex.bumpMap,
    bumpScale: 0.42,
    vertexColors: true,
    roughness: 0.28,
    metalness: 0.16,
  });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.receiveShadow = true;
  scene.add(terrain);

  // Subtle glowing ice fissures leading player toward landmarks
  function addFissurePath(points, color = 0x22d3ee) {
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.34,
    });
    for (let i = 0; i < points.length - 1; i++) {
      const [x1, z1] = points[i];
      const [x2, z2] = points[i + 1];
      const dx = x2 - x1;
      const dz = z2 - z1;
      const len = Math.hypot(dx, dz);
      const midX = (x1 + x2) / 2;
      const midZ = (z1 + z2) / 2;
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.55, len), mat);
      strip.rotation.x = -Math.PI / 2;
      strip.rotation.z = -Math.atan2(dx, dz);
      strip.position.set(midX, getTerrainHeight(midX, midZ) + 0.09, midZ);
      scene.add(strip);
    }
  }
  addFissurePath([[0, 0], [-4, -14], [0, -28], [0, -40]]);
  addFissurePath([[0, -40], [18, -48], [38, -55]]);

  // -------------------------------------------------------------------------
  // Collision Boxes (Static Obstacles)
  // -------------------------------------------------------------------------
  const obstacleBoxes = [];
  function registerObstacle(cx, cz, halfW, halfD, maxH = 12) {
    obstacleBoxes.push({
      minX: cx - halfW,
      maxX: cx + halfW,
      minZ: cz - halfD,
      maxZ: cz + halfD,
      maxH,
    });
  }

  // -------------------------------------------------------------------------
  // Instanced Rocks & Ice Crystals (Optimized Draw Calls)
  // -------------------------------------------------------------------------
  function buildNaturalFormations() {
    const rand = seededRand(2026);
    const rockCount = IS_MOBILE ? 55 : 95;
    const rockGeo = new THREE.DodecahedronGeometry(1, 0);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x5c758f,
      roughness: 0.78,
      metalness: 0.12,
    });
    const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
    rocks.castShadow = true;
    rocks.receiveShadow = true;

    const dummy = new THREE.Object3D();
    let placed = 0;
    for (let i = 0; i < rockCount * 2 && placed < rockCount; i++) {
      const ang = rand() * Math.PI * 2;
      const rad = 16 + rand() * 68;
      const x = Math.cos(ang) * rad;
      const z = Math.sin(ang) * rad;
      // Keep clear of landing pad, facility interior, and tower base
      if (Math.hypot(x, z - 6) < 13) continue;
      if (Math.hypot(x, z + 46) < 15) continue;
      if (Math.hypot(x - 44, z + 58) < 11) continue;

      const s = 0.75 + rand() * 2.1;
      const y = getTerrainHeight(x, z);
      dummy.position.set(x, y + s * 0.35, z);
      dummy.rotation.set(rand() * 1.4, rand() * Math.PI, rand() * 0.8);
      dummy.scale.set(s * (0.9 + rand() * 0.4), s * (0.65 + rand() * 0.55), s * (0.9 + rand() * 0.4));
      dummy.updateMatrix();
      rocks.setMatrixAt(placed, dummy.matrix);
      placed++;
    }
    rocks.count = placed;
    rocks.instanceMatrix.needsUpdate = true;
    scene.add(rocks);

    // Ice Crystals (Glowing geometric clusters)
    const crystalCount = IS_MOBILE ? 36 : 64;
    const crystalGeo = new THREE.OctahedronGeometry(0.9, 0);
    crystalGeo.scale(0.65, 2.35, 0.65);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.72,
      roughness: 0.12,
      metalness: 0.25,
      transparent: true,
      opacity: 0.88,
    });
    const crystals = new THREE.InstancedMesh(crystalGeo, crystalMat, crystalCount);
    crystals.castShadow = !IS_MOBILE;
    let cPlaced = 0;
    for (let i = 0; i < crystalCount * 2 && cPlaced < crystalCount; i++) {
      const ang = rand() * Math.PI * 2;
      const rad = 18 + rand() * 64;
      const x = Math.cos(ang) * rad;
      const z = Math.sin(ang) * rad;
      if (Math.hypot(x, z - 6) < 12) continue;
      if (Math.hypot(x, z + 46) < 14) continue;
      if (Math.hypot(x - 44, z + 58) < 9) continue;

      const s = 0.65 + rand() * 1.35;
      const y = getTerrainHeight(x, z);
      dummy.position.set(x, y + s * 0.95, z);
      dummy.rotation.set((rand() - 0.5) * 0.55, rand() * Math.PI * 2, (rand() - 0.5) * 0.55);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      crystals.setMatrixAt(cPlaced, dummy.matrix);
      cPlaced++;
    }
    crystals.count = cPlaced;
    crystals.instanceMatrix.needsUpdate = true;
    scene.add(crystals);

    return { crystals, crystalMat };
  }

  const natureRefs = buildNaturalFormations();

  setLoading(62, 'Membangun pesawat pendarat, fasilitas, dan menara sinyal...');

  // -------------------------------------------------------------------------
  // Landmark 1: Spacecraft Lander at (0, y, 6)
  // -------------------------------------------------------------------------
  const metalMat = new THREE.MeshStandardMaterial({
    map: metalTex,
    roughness: 0.42,
    metalness: 0.65,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x223041,
    roughness: 0.55,
    metalness: 0.72,
  });
  const accentOrangeMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.4,
    metalness: 0.3,
  });

  const landerGroup = new THREE.Group();
  const landerY = getTerrainHeight(0, 6);
  landerGroup.position.set(0, landerY, 6);

  // Landing ring pad
  const pad = new THREE.Mesh(
    new THREE.CylinderGeometry(5.6, 6.2, 0.25, 24),
    new THREE.MeshStandardMaterial({ color: 0x1e2c3d, roughness: 0.6, metalness: 0.5 })
  );
  pad.position.y = 0.08;
  pad.receiveShadow = true;
  landerGroup.add(pad);

  // Main descent chassis
  const chassis = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.1, 1.5, 8), metalMat);
  chassis.position.y = 2.05;
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  landerGroup.add(chassis);

  // Upper cockpit cabin
  const cabin = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.35, 1.85, 8), new THREE.MeshStandardMaterial({
    color: 0xe6eff7,
    roughness: 0.38,
    metalness: 0.4,
  }));
  cabin.position.y = 3.7;
  cabin.castShadow = true;
  landerGroup.add(cabin);

  // Glowing cockpit visor
  const cockpitWindow = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.7, 0.18),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.85,
      roughness: 0.1,
    })
  );
  cockpitWindow.position.set(0, 3.85, 1.98);
  landerGroup.add(cockpitWindow);

  // Thruster nozzle
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.95, 1.1, 14), darkMetalMat);
  nozzle.position.y = 0.85;
  landerGroup.add(nozzle);

  // 4 Hydraulic Landing Legs
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 3.0, 8), darkMetalMat);
    leg.position.set(Math.cos(ang) * 2.85, 1.15, Math.sin(ang) * 2.85);
    leg.rotation.z = Math.cos(ang) * 0.45;
    leg.rotation.x = -Math.sin(ang) * 0.45;
    leg.castShadow = true;
    landerGroup.add(leg);

    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.2, 10), accentOrangeMat);
    foot.position.set(Math.cos(ang) * 3.55, 0.18, Math.sin(ang) * 3.55);
    landerGroup.add(foot);
  }

  // Solar Wings
  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.16, 0.16), darkMetalMat);
    arm.position.set(side * 3.1, 2.55, 0);
    landerGroup.add(arm);

    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.08, 1.35),
      new THREE.MeshStandardMaterial({ color: 0x0f2f57, metalness: 0.8, roughness: 0.18 })
    );
    panel.position.set(side * 4.5, 2.55, 0);
    panel.rotation.x = 0.25;
    panel.castShadow = true;
    landerGroup.add(panel);
  });

  // Top Beacon Dish & Light
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.1, 8), darkMetalMat);
  mast.position.set(0.5, 5.5, -0.4);
  landerGroup.add(mast);

  const landerBeacon = new THREE.PointLight(0x38bdf8, 2.6, 22);
  landerBeacon.position.set(0.5, 6.7, -0.4);
  landerGroup.add(landerBeacon);

  const beaconSprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowCyanTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  beaconSprite.position.copy(landerBeacon.position);
  beaconSprite.scale.set(2.4, 2.4, 1);
  landerGroup.add(beaconSprite);

  // Boarding ramp
  const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.14, 3.2), darkMetalMat);
  ramp.position.set(0, 0.72, 3.6);
  ramp.rotation.x = 0.42;
  ramp.receiveShadow = true;
  landerGroup.add(ramp);

  scene.add(landerGroup);
  registerObstacle(0, 6, 3.2, 3.2, 6);

  // -------------------------------------------------------------------------
  // Landmark 2: Abandoned Research Facility at (0, y, -46)
  // -------------------------------------------------------------------------
  const facX = 0;
  const facZ = -46;
  const facY = getTerrainHeight(facX, facZ);
  const facGroup = new THREE.Group();
  facGroup.position.set(facX, facY, facZ);

  // Concrete / metal foundation floor
  const facFloor = new THREE.Mesh(new THREE.BoxGeometry(18, 0.5, 16), darkMetalMat);
  facFloor.position.y = 0.15;
  facFloor.receiveShadow = true;
  facGroup.add(facFloor);

  // Left, Right & Back Walls (hollow interior so player walks inside!)
  const wallMat = new THREE.MeshStandardMaterial({ map: metalTex, roughness: 0.48, metalness: 0.55 });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(18, 6.2, 0.9), wallMat);
  backWall.position.set(0, 3.2, -7.5);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  facGroup.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.9, 6.2, 16), wallMat);
  leftWall.position.set(-8.5, 3.2, 0);
  leftWall.castShadow = true;
  facGroup.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.9, 6.2, 16), wallMat);
  rightWall.position.set(8.5, 3.2, 0);
  rightWall.castShadow = true;
  facGroup.add(rightWall);

  // Front Wall flanking the gate
  const frontLeft = new THREE.Mesh(new THREE.BoxGeometry(6.3, 6.2, 0.9), wallMat);
  frontLeft.position.set(-5.85, 3.2, 7.5);
  frontLeft.castShadow = true;
  facGroup.add(frontLeft);

  const frontRight = new THREE.Mesh(new THREE.BoxGeometry(6.3, 6.2, 0.9), wallMat);
  frontRight.position.set(5.85, 3.2, 7.5);
  frontRight.castShadow = true;
  facGroup.add(frontRight);

  const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.8, 1.2), darkMetalMat);
  lintel.position.set(0, 5.4, 7.5);
  facGroup.add(lintel);

  // Geodesic roof dome over the facility
  const roof = new THREE.Mesh(
    new THREE.SphereGeometry(9.6, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.48),
    new THREE.MeshStandardMaterial({
      color: 0x3b5875,
      roughness: 0.35,
      metalness: 0.6,
      transparent: true,
      opacity: 0.85,
    })
  );
  roof.position.set(0, 5.6, 0);
  roof.scale.set(1.05, 0.48, 0.95);
  facGroup.add(roof);

  // Animated sliding blast doors
  const doorMat = new THREE.MeshStandardMaterial({
    color: 0x26384d,
    roughness: 0.45,
    metalness: 0.72,
  });
  const doorLeft = new THREE.Mesh(new THREE.BoxGeometry(2.75, 4.4, 0.55), doorMat);
  doorLeft.position.set(-1.38, 2.4, 7.5);
  doorLeft.castShadow = true;
  facGroup.add(doorLeft);

  const doorRight = new THREE.Mesh(new THREE.BoxGeometry(2.75, 4.4, 0.55), doorMat);
  doorRight.position.set(1.38, 2.4, 7.5);
  doorRight.castShadow = true;
  facGroup.add(doorRight);

  // Gate Status Light Bar
  const gateStatusMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const gateStatusBar = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 0.2), gateStatusMat);
  gateStatusBar.position.set(0, 4.9, 8.15);
  facGroup.add(gateStatusBar);

  // Exterior Control Panel
  const panelPost = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.55, 0.5), darkMetalMat);
  panelPost.position.set(4.1, 0.95, 9.2);
  facGroup.add(panelPost);
  const panelScreenMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const panelScreen = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.36, 0.08), panelScreenMat);
  panelScreen.position.set(4.1, 1.38, 9.48);
  facGroup.add(panelScreen);

  // Interior Research Terminal
  const termBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.35, 1.2), darkMetalMat);
  termBase.position.set(0, 1.0, -3.2);
  facGroup.add(termBase);
  const termScreenMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.9,
  });
  const termScreen = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.95, 0.14), termScreenMat);
  termScreen.position.set(0, 1.95, -3.4);
  termScreen.rotation.x = -0.22;
  facGroup.add(termScreen);

  const facInnerLight = new THREE.PointLight(0x38bdf8, 2.2, 20);
  facInnerLight.position.set(0, 4.5, -1);
  facGroup.add(facInnerLight);

  // Holographic Message Projector inside facility
  const holoGroup = new THREE.Group();
  holoGroup.position.set(-4.2, 1.6, -1.8);
  const holoPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 0.7, 12), darkMetalMat);
  holoPedestal.position.y = -0.95;
  holoGroup.add(holoPedestal);

  const holoCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.55, 0),
    new THREE.MeshBasicMaterial({ color: 0x7dd3fc, wireframe: true, transparent: true, opacity: 0.85 })
  );
  holoGroup.add(holoCore);
  const holoRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.04, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 })
  );
  holoRing.rotation.x = Math.PI / 2;
  holoGroup.add(holoRing);
  facGroup.add(holoGroup);

  // Research Sample Crate outside facility
  const crateGroup = new THREE.Group();
  crateGroup.position.set(-6.5, getTerrainHeight(-6.5, -33.5) - facY + 0.5, 12.5);
  const crateBox = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.9, 1.0), accentOrangeMat);
  crateBox.castShadow = true;
  crateGroup.add(crateBox);
  const crateBand = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.16, 1.06), darkMetalMat);
  crateGroup.add(crateBand);
  facGroup.add(crateGroup);

  scene.add(facGroup);

  // Wall collision boxes for facility (gate box is dynamic!)
  registerObstacle(facX, facZ - 7.5, 9.2, 0.8, 7); // Back wall
  registerObstacle(facX - 8.5, facZ, 0.8, 8.2, 7); // Left wall
  registerObstacle(facX + 8.5, facZ, 0.8, 8.2, 7); // Right wall
  registerObstacle(facX - 5.85, facZ + 7.5, 3.2, 0.8, 7); // Front left
  registerObstacle(facX + 5.85, facZ + 7.5, 3.2, 0.8, 7); // Front right

  const gateObstacle = {
    minX: facX - 2.9,
    maxX: facX + 2.9,
    minZ: facZ + 6.9,
    maxZ: facZ + 8.1,
    maxH: 5,
    active: true,
  };
  obstacleBoxes.push(gateObstacle);

  // -------------------------------------------------------------------------
  // Landmark 3: Mysterious Signal Tower at (44, y, -58)
  // -------------------------------------------------------------------------
  const towerX = 44;
  const towerZ = -58;
  const towerY = getTerrainHeight(towerX, towerZ);
  const towerGroup = new THREE.Group();
  towerGroup.position.set(towerX, towerY, towerZ);

  const towerBase = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 4.2, 1.1, 8), darkMetalMat);
  towerBase.position.y = 0.55;
  towerBase.castShadow = true;
  towerBase.receiveShadow = true;
  towerGroup.add(towerBase);

  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.65, 16, 6), metalMat);
  spire.position.y = 8.8;
  spire.castShadow = true;
  towerGroup.add(spire);

  const towerRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(3.0, 0.16, 10, 32),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.7 })
  );
  towerRing1.position.y = 12.2;
  towerGroup.add(towerRing1);

  const towerRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.1, 0.12, 10, 28),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.6 })
  );
  towerRing2.position.y = 14.5;
  towerGroup.add(towerRing2);

  const towerCoreMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.9,
  });
  const towerCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), towerCoreMat);
  towerCore.position.y = 17.5;
  towerGroup.add(towerCore);

  const towerLight = new THREE.PointLight(0x38bdf8, 3.2, 34);
  towerLight.position.y = 17.5;
  towerGroup.add(towerLight);

  // Skyward beam (subtle before activation, blazing bright after!)
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.12,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const towerBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.35, 190, 12, 1, true), beamMat);
  towerBeam.position.y = 112;
  towerGroup.add(towerBeam);

  // Base activation console
  const towerConsole = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.5, 0.65), darkMetalMat);
  towerConsole.position.set(-3.8, 0.85, 3.6);
  towerGroup.add(towerConsole);
  const towerConsoleGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.4, 0.08),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  towerConsoleGlow.position.set(-3.8, 1.25, 3.96);
  towerGroup.add(towerConsoleGlow);

  scene.add(towerGroup);
  registerObstacle(towerX, towerZ, 2.2, 2.2, 18);

  // -------------------------------------------------------------------------
  // 5 Anomaly Nodes (Mission Targets)
  // -------------------------------------------------------------------------
  const ANOMALY_DEFS = [
    {
      id: 'anom_1',
      name: 'Anomali #1 — Punggung Kristal',
      x: -18,
      z: -6,
      lore: 'Resonansi akustik 14 Hz terdeteksi menembus lapisan es setebal 18 kilometer.',
    },
    {
      id: 'anom_2',
      name: 'Anomali #2 — Kawah Beku Barat',
      x: -34,
      z: -18,
      lore: 'Jejak komposisi garam laut Europa menunjukkan aktivitas hidrotermal yang tidak biasa.',
    },
    {
      id: 'anom_3',
      name: 'Anomali #3 — Ladang Es Selatan',
      x: 22,
      z: 10,
      lore: 'Fragmen sinyal Astra-01 terpantul dari struktur kristal organik.',
    },
    {
      id: 'anom_4',
      name: 'Anomali #4 — Retakan Utara',
      x: 24,
      z: -24,
      lore: 'Pola pulsa teratur mengarah langsung ke menara komunikasi di bukit timur laut.',
    },
    {
      id: 'anom_5',
      name: 'Anomali #5 — Ambang Fasilitas',
      x: -16,
      z: -42,
      lore: 'Kode otorisasi pintu fasilitas berhasil diekstrak dari gelombang anomali terakhir.',
    },
  ];

  const anomalyMeshes = [];
  const interactables = [];

  ANOMALY_DEFS.forEach((def, idx) => {
    const g = new THREE.Group();
    const y = getTerrainHeight(def.x, def.z);
    g.position.set(def.x, y, def.z);

    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.35,
      roughness: 0.1,
      metalness: 0.2,
    });
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), coreMat);
    core.position.y = 1.9;
    g.add(core);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.25, 0.06, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
    );
    ring.position.y = 1.9;
    g.add(ring);

    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowCyanTex,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    halo.position.y = 1.9;
    halo.scale.set(4.5, 4.5, 1);
    g.add(halo);

    // Tall subtle guide beacon pillar so players can spot anomalies across the snow
    const pillarMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.28, 16, 8, 1, true), pillarMat);
    pillar.position.y = 9.2;
    g.add(pillar);

    scene.add(g);
    anomalyMeshes.push({ id: def.id, group: g, core, ring, halo, pillar, coreMat, pillarMat, offset: idx * 1.3 });

    interactables.push({
      id: def.id,
      type: 'anomaly',
      title: def.name,
      actionLabel: 'Tahan / Tekan E untuk Pindai',
      pos: new THREE.Vector3(def.x, y + 1.5, def.z),
      radius: 4.8,
      lore: def.lore,
      enabled: () => !saveData.scannedAnomalies.includes(def.id),
    });
  });

  // Register other interactive objects
  interactables.push({
    id: 'lander_beacon',
    type: 'beacon',
    title: 'Beacon Pesawat Astra-02',
    actionLabel: 'Periksa Log Pendaratan',
    pos: new THREE.Vector3(0, landerY + 1.5, 10.6),
    radius: 4.5,
    enabled: () => true,
  });

  interactables.push({
    id: 'research_crate',
    type: 'crate',
    title: 'Peti Sampel Ekspedisi',
    actionLabel: 'Periksa Objek Penelitian',
    pos: new THREE.Vector3(-6.5, getTerrainHeight(-6.5, -33.5) + 1, -33.5),
    radius: 3.8,
    enabled: () => true,
  });

  interactables.push({
    id: 'facility_panel',
    type: 'panel',
    title: 'Panel Kontrol Fasilitas',
    actionLabel: 'Buka Gerbang Fasilitas',
    pos: new THREE.Vector3(facX + 4.1, facY + 1.4, facZ + 9.6),
    radius: 4.0,
    enabled: () => !saveData.facilityUnlocked,
  });

  interactables.push({
    id: 'research_terminal',
    type: 'terminal',
    title: 'Terminal Penelitian Astra-01',
    actionLabel: 'Akses Data Ekspedisi',
    pos: new THREE.Vector3(facX, facY + 1.6, facZ - 2.4),
    radius: 4.2,
    enabled: () => saveData.facilityUnlocked,
  });

  interactables.push({
    id: 'hologram_log',
    type: 'hologram',
    title: 'Pesan Holografik',
    actionLabel: 'Putar Rekaman Hologram',
    pos: new THREE.Vector3(facX - 4.2, facY + 1.6, facZ - 1.8),
    radius: 3.8,
    enabled: () => saveData.facilityUnlocked,
  });

  interactables.push({
    id: 'signal_tower',
    type: 'tower',
    title: 'Menara Komunikasi',
    actionLabel: 'Aktifkan Menara Sinyal',
    pos: new THREE.Vector3(towerX - 3.8, towerY + 1.5, towerZ + 3.8),
    radius: 5.0,
    enabled: () => !saveData.towerActivated,
  });

  // -------------------------------------------------------------------------
  // Snow Particle System
  // -------------------------------------------------------------------------
  const snowCount = IS_MOBILE ? 360 : 850;
  const snowGeo = new THREE.BufferGeometry();
  const snowPos = new Float32Array(snowCount * 3);
  const snowVel = new Float32Array(snowCount);
  const sRand = seededRand(555);
  for (let i = 0; i < snowCount; i++) {
    snowPos[i * 3] = (sRand() - 0.5) * 140;
    snowPos[i * 3 + 1] = sRand() * 34;
    snowPos[i * 3 + 2] = (sRand() - 0.5) * 140;
    snowVel[i] = 1.2 + sRand() * 1.8;
  }
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMat = new THREE.PointsMaterial({
    color: 0xdcf2ff,
    size: 0.24,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const snowParticles = new THREE.Points(snowGeo, snowMat);
  scene.add(snowParticles);

  // -------------------------------------------------------------------------
  // Articulated Astronaut Character Model
  // -------------------------------------------------------------------------
  function buildAstronaut() {
    const root = new THREE.Group();
    const suitWhite = new THREE.MeshStandardMaterial({ color: 0xecf4fa, roughness: 0.42, metalness: 0.14 });
    const suitDark = new THREE.MeshStandardMaterial({ color: 0x1d2b3a, roughness: 0.58, metalness: 0.3 });
    const suitOrange = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.36, metalness: 0.22 });
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x1b3b5c,
      emissive: 0x0a2540,
      roughness: 0.08,
      metalness: 0.92,
    });

    const bodyPivot = new THREE.Group();
    root.add(bodyPivot);

    // Torso
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.82, 0.42), suitWhite);
    torso.position.y = 1.28;
    torso.castShadow = true;
    bodyPivot.add(torso);

    // Chest life-support pack
    const chestPack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.16), suitDark);
    chestPack.position.set(0, 1.36, 0.24);
    bodyPivot.add(chestPack);
    const chestLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.05, 0.04),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    chestLed.position.set(0, 1.42, 0.33);
    bodyPivot.add(chestLed);

    // Belt & waist ring
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.14, 0.45), suitOrange);
    belt.position.y = 0.88;
    bodyPivot.add(belt);

    // Dual Oxygen Tanks Backpack
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.68, 0.24), suitDark);
    pack.position.set(0, 1.34, -0.3);
    pack.castShadow = true;
    bodyPivot.add(pack);
    [-0.14, 0.14].forEach((ox) => {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.64, 12), suitWhite);
      tank.position.set(ox, 1.36, -0.38);
      tank.castShadow = true;
      bodyPivot.add(tank);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), suitOrange);
      cap.position.set(ox, 1.68, -0.38);
      bodyPivot.add(cap);
    });

    // Neck collar
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.14, 14), suitDark);
    collar.position.y = 1.72;
    bodyPivot.add(collar);

    // Helmet & Visor
    const headPivot = new THREE.Group();
    headPivot.position.y = 1.98;
    bodyPivot.add(headPivot);

    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 16), suitWhite);
    helmet.castShadow = true;
    headPivot.add(helmet);

    const visor = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 16, 12, -Math.PI * 0.38, Math.PI * 0.76, Math.PI * 0.22, Math.PI * 0.56),
      visorMat
    );
    visor.position.set(0, 0.01, 0.07);
    visor.rotation.y = Math.PI / 2;
    headPivot.add(visor);

    // Helmet comms antenna & headlamp
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 6), suitDark);
    ant.position.set(0.29, 0.16, -0.05);
    headPivot.add(ant);

    const lampMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xe0f7ff })
    );
    lampMesh.position.set(-0.22, 0.12, 0.21);
    headPivot.add(lampMesh);

    const headLight = new THREE.PointLight(0x9bdfff, 1.35, 10);
    headLight.position.set(0, 0.1, 0.5);
    headPivot.add(headLight);

    // Limbs helper
    function createArm(side) {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.45, 1.56, 0);
      const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), suitOrange);
      shoulder.add(pauldron);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.38, 10), suitWhite);
      upper.position.y = -0.2;
      upper.castShadow = true;
      shoulder.add(upper);
      const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 8), suitDark);
      elbow.position.y = -0.4;
      shoulder.add(elbow);
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.34, 10), suitWhite);
      fore.position.y = -0.58;
      fore.castShadow = true;
      shoulder.add(fore);
      const glove = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), suitDark);
      glove.position.y = -0.78;
      shoulder.add(glove);
      bodyPivot.add(shoulder);
      return shoulder;
    }

    function createLeg(side) {
      const hip = new THREE.Group();
      hip.position.set(side * 0.2, 0.82, 0);
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.4, 10), suitWhite);
      thigh.position.y = -0.2;
      thigh.castShadow = true;
      hip.add(thigh);
      const knee = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), suitOrange);
      knee.position.y = -0.41;
      hip.add(knee);
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.34, 10), suitWhite);
      shin.position.y = -0.58;
      shin.castShadow = true;
      hip.add(shin);
      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.34), suitDark);
      boot.position.set(0, -0.78, 0.05);
      boot.castShadow = true;
      hip.add(boot);
      root.add(hip);
      return hip;
    }

    const leftArm = createArm(-1);
    const rightArm = createArm(1);
    const leftLeg = createLeg(-1);
    const rightLeg = createLeg(1);

    return { root, bodyPivot, headPivot, leftArm, rightArm, leftLeg, rightLeg };
  }

  const player = buildAstronaut();
  player.root.position.copy(playerPos);
  scene.add(player.root);

  // -------------------------------------------------------------------------
  // Apply Quality Settings
  // -------------------------------------------------------------------------
  function applyQuality(quality) {
    const isHigh = quality === 'high';
    const dpr = isHigh ? (IS_MOBILE ? 1.5 : Math.min(window.devicePixelRatio || 1, 2)) : 1.0;
    renderer.setPixelRatio(dpr);
    renderer.shadowMap.enabled = isHigh;
    sunLight.castShadow = isHigh;
    if (isHigh) {
      const sz = IS_MOBILE ? 1024 : 2048;
      sunLight.shadow.mapSize.set(sz, sz);
    }
    snowParticles.visible = true;
    snowMat.size = isHigh ? 0.25 : 0.2;
    snowMat.opacity = isHigh ? 0.78 : 0.45;
    natureRefs.crystalMat.emissiveIntensity = isHigh ? 0.78 : 0.45;

    ui.btnQualityLow.classList.toggle('active', !isHigh);
    ui.btnQualityHigh.classList.toggle('active', isHigh);
  }

  // -------------------------------------------------------------------------
  // UI & Mission Helpers
  // -------------------------------------------------------------------------
  function showMessage(tag, title, body, duration = 6500) {
    ui.messageTag.textContent = tag;
    ui.messageTitle.textContent = title;
    ui.messageBody.textContent = body;
    ui.messageBox.classList.remove('hidden');
    if (messageTimer) clearTimeout(messageTimer);
    if (duration > 0) {
      messageTimer = setTimeout(() => {
        ui.messageBox.classList.add('hidden');
      }, duration);
    }
  }

  function updateMissionUI() {
    const count = saveData.scannedAnomalies.length;
    ui.anomalyCount.textContent = `${count}/5`;
    ui.anomalyBar.style.width = `${(count / 5) * 100}%`;

    let text = '';
    if (saveData.towerActivated) {
      text = 'Sinyal aktif! Misi selesai.';
    } else if (saveData.terminalRead) {
      text = 'Aktifkan Menara Sinyal di bukit timur laut.';
    } else if (saveData.facilityUnlocked) {
      text = 'Masuk ke fasilitas penelitian dan akses Terminal Komputer.';
    } else if (count >= 5) {
      text = 'Gunakan Panel Kontrol untuk membuka gerbang Fasilitas Penelitian.';
    } else if (!saveData.beaconChecked) {
      text = 'Periksa beacon pesawat dan mulai pindai 5 titik anomali (0/5).';
    } else {
      text = `Temukan dan pindai titik anomali di permukaan Europa (${count}/5).`;
    }
    ui.missionText.textContent = text;
  }

  function updateWorldVisualState() {
    // Sync scanned anomalies appearance
    anomalyMeshes.forEach((a) => {
      const done = saveData.scannedAnomalies.includes(a.id);
      if (done) {
        a.coreMat.color.setHex(0x34d399);
        a.coreMat.emissive.setHex(0x059669);
        a.coreMat.emissiveIntensity = 0.55;
        a.ring.material.color.setHex(0x34d399);
        a.halo.material.map = glowGreenTex;
        a.halo.material.opacity = 0.45;
        a.pillarMat.color.setHex(0x34d399);
        a.pillarMat.opacity = 0.05;
      } else {
        a.coreMat.color.setHex(0x7dd3fc);
        a.coreMat.emissive.setHex(0x0ea5e9);
        a.coreMat.emissiveIntensity = 1.35;
        a.ring.material.color.setHex(0x38bdf8);
        a.halo.material.map = glowCyanTex;
        a.halo.material.opacity = 0.85;
        a.pillarMat.color.setHex(0x38bdf8);
        a.pillarMat.opacity = 0.16;
      }
    });

    // Gate & Panel state
    if (saveData.facilityUnlocked) {
      gateStatusMat.color.setHex(0x34d399);
      panelScreenMat.color.setHex(0x34d399);
      gateObstacle.active = false;
    } else if (saveData.scannedAnomalies.length >= 5) {
      gateStatusMat.color.setHex(0xf59e0b);
      panelScreenMat.color.setHex(0x38bdf8);
      gateObstacle.active = true;
    } else {
      gateStatusMat.color.setHex(0xef4444);
      panelScreenMat.color.setHex(0xf59e0b);
      gateObstacle.active = true;
    }

    // Tower state
    if (saveData.towerActivated) {
      beamMat.opacity = 0.55;
      beamMat.color.setHex(0x7dd3fc);
      towerLight.intensity = 7.5;
      towerConsoleGlow.material.color.setHex(0x34d399);
    } else {
      beamMat.opacity = 0.12;
      towerLight.intensity = 3.2;
      towerConsoleGlow.material.color.setHex(0x38bdf8);
    }
  }

  function updateLocationName() {
    const x = playerPos.x;
    const z = playerPos.z;
    let loc = 'Dataran Es Europa';
    if (Math.hypot(x, z - 6) < 16) loc = 'Situs Pendaratan';
    else if (Math.hypot(x, z + 46) < 14) loc = 'Fasilitas Penelitian';
    else if (Math.hypot(x - 44, z + 58) < 18) loc = 'Bukit Menara Sinyal';
    else if (Math.hypot(x + 34, z + 18) < 18) loc = 'Kawah Beku Barat';
    else if (Math.hypot(x - 30, z - 12) < 15) loc = 'Ladang Es Selatan';
    else if (z < -25) loc = 'Celah Utara';

    ui.locationName.textContent = loc;
    ui.coordReadout.textContent = `${Math.round(x)}m · ${Math.round(z)}m`;
  }

  function syncMuteIcon() {
    ui.btnHudMute.textContent = saveData.settings.muted ? '🔇' : '🔊';
    ui.muteToggle.checked = saveData.settings.muted;
    ui.volumeSlider.value = String(saveData.settings.volume);
    ui.volumeValue.textContent = `${saveData.settings.volume}%`;
  }

  // -------------------------------------------------------------------------
  // Collision Helpers
  // -------------------------------------------------------------------------
  function resolvePlayerCollisions(nx, nz, y) {
    let x = nx;
    let z = nz;
    const r = 0.55;

    // Boundary circle
    const d = Math.hypot(x, z);
    if (d > PLAY_RADIUS) {
      x = (x / d) * PLAY_RADIUS;
      z = (z / d) * PLAY_RADIUS;
    }

    for (const box of obstacleBoxes) {
      if (box.active === false) continue;
      if (y > box.maxH) continue;
      const closestX = clamp(x, box.minX, box.maxX);
      const closestZ = clamp(z, box.minZ, box.maxZ);
      const dx = x - closestX;
      const dz = z - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < r * r) {
        const dist = Math.sqrt(distSq);
        if (dist > 0.0001) {
          x = closestX + (dx / dist) * r;
          z = closestZ + (dz / dist) * r;
        } else {
          // Push out along shallowest axis
          const dl = Math.abs(x - box.minX);
          const dr = Math.abs(box.maxX - x);
          const db = Math.abs(z - box.minZ);
          const df = Math.abs(box.maxZ - z);
          const m = Math.min(dl, dr, db, df);
          if (m === dl) x = box.minX - r;
          else if (m === dr) x = box.maxX + r;
          else if (m === db) z = box.minZ - r;
          else z = box.maxZ + r;
        }
      }
    }
    return { x, z };
  }

  // -------------------------------------------------------------------------
  // Interaction & Scanning Logic
  // -------------------------------------------------------------------------
  function triggerInteract() {
    if (mode !== 'playing' || !activeInteractable) return;
    sound.unlock();
    const obj = activeInteractable;

    if (obj.type === 'anomaly') {
      if (!scanningTarget && !saveData.scannedAnomalies.includes(obj.id)) {
        scanningTarget = obj;
        scanProgress = 0;
        scanTickTimer = 0;
        ui.scannerUi.classList.remove('hidden');
        sound.playInteract();
      }
      return;
    }

    if (obj.type === 'beacon') {
      saveData.beaconChecked = true;
      sound.playInteract();
      showMessage(
        'LOG PESAWAT',
        'Astra-02 · Status Situs Pendaratan',
        'Oksigen stabil. Terdeteksi 5 anomali energi di sekitar kawah dan retakan es. Pindai seluruhnya untuk membuka kode gerbang Fasilitas Penelitian.',
        7500
      );
      updateMissionUI();
      persistSave(saveData);
      return;
    }

    if (obj.type === 'crate') {
      saveData.crateChecked = true;
      sound.playInteract();
      showMessage(
        'OBJEK PENELITIAN',
        'Tabung Sampel Es — Astra-01',
        'Sampel inti es mengandung mikro-organisme bioluminesens yang bereaksi kuat terhadap gelombang radio 14 Hz.',
        7000
      );
      persistSave(saveData);
      return;
    }

    if (obj.type === 'panel') {
      if (saveData.scannedAnomalies.length < 5) {
        sound.playInteract();
        showMessage(
          'AKSES DITOLAK',
          'Gerbang Fasilitas Terkunci',
          `Kunci enkripsi memerlukan data dari 5 titik anomali. Progres saat ini: ${saveData.scannedAnomalies.length}/5.`,
          5500
        );
      } else if (!saveData.facilityUnlocked) {
        saveData.facilityUnlocked = true;
        sound.playGateOpen();
        updateWorldVisualState();
        updateMissionUI();
        persistSave(saveData);
        showMessage(
          'AKSES DITERIMA',
          'Gerbang Fasilitas Terbuka',
          'Segel tekanan berhasil dilepas. Masuk ke dalam fasilitas dan periksa Terminal Penelitian serta pesan holografik.',
          6500
        );
      }
      return;
    }

    if (obj.type === 'terminal') {
      saveData.terminalRead = true;
      sound.playTerminal();
      updateMissionUI();
      persistSave(saveData);
      showMessage(
        'TERMINAL PENELITIAN',
        'Catatan Akhir Ekspedisi Astra-01',
        '"Sinyal bukan berasal dari luar angkasa—melainkan dari samudra di bawah kita. Kami mengarahkan transmisi ke Menara Komunikasi di bukit timur laut. Aktifkan menara itu untuk menjawab mereka."',
        9500
      );
      return;
    }

    if (obj.type === 'hologram') {
      saveData.hologramViewed = true;
      sound.playTerminal();
      persistSave(saveData);
      showMessage(
        'REKAMAN HOLOGRAFIK',
        'Komandan Elara · Astra-01',
        '"Jika kau menemukan proyektor ini, jangan takut pada gema di bawah es. Sinyal mereka harmonis—mereka memanggil untuk terhubung."',
        8500
      );
      return;
    }

    if (obj.type === 'tower') {
      if (!saveData.terminalRead && saveData.scannedAnomalies.length < 5) {
        sound.playInteract();
        showMessage(
          'MENARA SIAGA',
          'Sinkronisasi Belum Siap',
          `Menara komunikasi membutuhkan data lengkap dari 5 anomali (${saveData.scannedAnomalies.length}/5) dan kode dari Terminal Penelitian.`,
          6000
        );
        return;
      }
      saveData.towerActivated = true;
      saveData.completed = true;
      updateWorldVisualState();
      updateMissionUI();
      persistSave(saveData);
      sound.playMissionComplete();
      ui.interactPrompt.classList.add('hidden');
      ui.btnMobileInteract.classList.add('hidden');
      mode = 'ending';
      endingTimer = 0;
      showMessage(
        'TRANSMISI PENUH',
        'Menara Sinyal Aktif!',
        'Gelombang harmonik melesat menembus langit Europa menuju Jupiter...',
        4800
      );
    }
  }

  // -------------------------------------------------------------------------
  // Menu & State Transitions
  // -------------------------------------------------------------------------
  function startSession(resetProgress = false) {
    sound.unlock();
    if (resetProgress) {
      const keepSettings = { ...saveData.settings };
      saveData = DEFAULT_SAVE();
      saveData.settings = keepSettings;
    }
    saveData.hasStarted = true;
    saveData.completed = false;
    playerPos.set(saveData.playerPos.x, getTerrainHeight(saveData.playerPos.x, saveData.playerPos.z), saveData.playerPos.z);
    playerVel.set(0, 0, 0);
    camYaw = 0;
    camPitch = 0.28;
    scanningTarget = null;
    ui.scannerUi.classList.add('hidden');

    updateWorldVisualState();
    updateMissionUI();
    updateLocationName();
    persistSave(saveData);

    mode = 'playing';
    ui.mainMenu.classList.add('hidden');
    ui.pauseMenu.classList.add('hidden');
    ui.settingsMenu.classList.add('hidden');
    ui.creditsMenu.classList.add('hidden');
    ui.completeScreen.classList.add('hidden');
    ui.hud.classList.remove('hidden');
    ui.mobileControls.classList.toggle('hidden', !IS_MOBILE);

    if (resetProgress) {
      showMessage(
        'MISI DIMULAI',
        'Astra-02 Telah Mendarat',
        'Selamat datang di Europa. Periksa beacon pesawat atau langsung jelajahi permukaan es untuk memindai 5 anomali.',
        6500
      );
    }
  }

  function openPause() {
    if (mode !== 'playing') return;
    mode = 'paused';
    if (document.pointerLockElement) document.exitPointerLock();
    ui.pauseMenu.classList.remove('hidden');
    persistSave(saveData);
  }

  function resumeGame() {
    if (mode !== 'paused') return;
    mode = 'playing';
    ui.pauseMenu.classList.add('hidden');
    ui.settingsMenu.classList.add('hidden');
  }

  function returnToMainMenu() {
    persistSave(saveData);
    mode = 'menu';
    if (document.pointerLockElement) document.exitPointerLock();
    ui.hud.classList.add('hidden');
    ui.pauseMenu.classList.add('hidden');
    ui.completeScreen.classList.add('hidden');
    ui.settingsMenu.classList.add('hidden');
    ui.creditsMenu.classList.add('hidden');
    ui.mainMenu.classList.remove('hidden');
    ui.btnContinue.disabled = !hasPlayableProgress(saveData);
  }

  // Bind UI Buttons
  ui.btnNewGame.addEventListener('click', () => startSession(true));
  ui.btnContinue.addEventListener('click', () => startSession(false));
  ui.btnCompleteNew.addEventListener('click', () => startSession(true));
  ui.btnCompleteMenu.addEventListener('click', returnToMainMenu);

  ui.btnHudPause.addEventListener('click', openPause);
  ui.btnResume.addEventListener('click', resumeGame);
  ui.btnReturnMenu.addEventListener('click', returnToMainMenu);

  // -------------------------------------------------------------------------
  // Customizable Mobile Controls Controller (Live Preview, Presets, Drag&Drop)
  // -------------------------------------------------------------------------
  let customizeMode = false;
  let customizeOrigin = 'settings'; // 'menu' | 'pause' | 'settings'
  let customizeSnapshot = null;
  let selectedTarget = 'interact';
  let pendingPreset = null;
  let draggingCtrl = null;
  let dragPointerId = null;
  let dragOffset = { x: 0, y: 0 };

  const ctrlElements = {
    joystick: ui.ctrlJoystick,
    interact: ui.btnMobileInteract,
    jump: ui.btnMobileJump,
    sprint: ui.btnMobileSprint,
  };

  function getOrientationKey() {
    return window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
  }

  function getControlRadius(key, cfg = saveData.controls) {
    if (key === 'joystick') return (cfg.joystickSize + 28) / 2;
    return (cfg.sizes[key] || 52) / 2;
  }

  function clampControlCenter(key, cx, cy, cfg = saveData.controls) {
    const pad = 12;
    const topSafe = 64;
    const r = getControlRadius(key, cfg);
    return {
      x: clamp(cx, r + pad, window.innerWidth - r - pad),
      y: clamp(cy, r + topSafe, window.innerHeight - r - pad),
    };
  }

  function separateFromOthers(key, cx, cy, cfg = saveData.controls) {
    const orient = getOrientationKey();
    const myR = getControlRadius(key, cfg);
    let x = cx;
    let y = cy;
    const gap = Math.max(8, cfg.spacing * 0.65);

    for (const otherKey of Object.keys(ctrlElements)) {
      if (otherKey === key) continue;
      const op = cfg.positions[orient][otherKey];
      const ox = op.x * window.innerWidth;
      const oy = op.y * window.innerHeight;
      const minDist = myR + getControlRadius(otherKey, cfg) + gap;
      const dx = x - ox;
      const dy = y - oy;
      const dist = Math.hypot(dx, dy);
      if (dist < minDist) {
        if (dist < 0.01) {
          x += minDist;
        } else {
          x = ox + (dx / dist) * minDist;
          y = oy + (dy / dist) * minDist;
        }
      }
    }
    return clampControlCenter(key, x, y, cfg);
  }

  function applyControlLayout() {
    const cfg = saveData.controls;
    const orient = getOrientationKey();
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--ctrl-joy-size', `${cfg.joystickSize}px`);
    rootStyle.setProperty('--ctrl-opacity', String(cfg.opacity / 100));

    // Apply individual button sizes & proportional icon sizing
    Object.entries(ctrlElements).forEach(([key, el]) => {
      if (!el) return;
      if (key !== 'joystick') {
        const sz = cfg.sizes[key] || 52;
        el.style.width = `${sz}px`;
        el.style.height = `${sz}px`;
        const iconEl = el.querySelector('.ctrl-icon');
        if (iconEl) iconEl.style.fontSize = `${Math.round(clamp(sz * 0.38, 18, 28))}px`;
      }
      const pos = cfg.positions[orient][key] || CONTROL_PRESETS.default.positions[orient][key];
      const clamped = clampControlCenter(key, pos.x * window.innerWidth, pos.y * window.innerHeight, cfg);
      el.style.left = `${clamped.x}px`;
      el.style.top = `${clamped.y}px`;
    });

    // Update Customize UI values
    const presetName = cfg.preset.charAt(0).toUpperCase() + cfg.preset.slice(1);
    ui.czActivePreset.textContent = presetName;
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === cfg.preset);
    });
    document.querySelectorAll('.target-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.target === selectedTarget);
    });
    Object.entries(ctrlElements).forEach(([k, el]) => {
      el.classList.toggle('selected-ctrl', customizeMode && k === selectedTarget);
    });

    const selSize = cfg.sizes[selectedTarget] || 56;
    ui.sliderBtnSize.value = String(selSize);
    ui.czBtnSizeVal.textContent = `${selSize}px`;
    ui.sliderJoySize.value = String(cfg.joystickSize);
    ui.czJoySizeVal.textContent = `${cfg.joystickSize}px`;
    ui.sliderOpacity.value = String(cfg.opacity);
    ui.czOpacityVal.textContent = `${cfg.opacity}%`;
    ui.sliderSpacing.value = String(cfg.spacing);
    ui.czSpacingVal.textContent = `${cfg.spacing}px`;
    ui.sliderJoySens.value = String(Math.round(cfg.joystickSensitivity * 100));
    ui.czJoySensVal.textContent = `${cfg.joystickSensitivity.toFixed(2)}x`;
    ui.sliderCamSens.value = String(Math.round(cfg.cameraSensitivity * 100));
    ui.czCamSensVal.textContent = `${cfg.cameraSensitivity.toFixed(2)}x`;
  }

  function applySpacingToButtons() {
    // Adjust Sprint/Interact relative spacing around Jump in current orientation
    const cfg = saveData.controls;
    const orient = getOrientationKey();
    const jumpPos = cfg.positions[orient].jump;
    const jumpPxX = jumpPos.x * window.innerWidth;
    const jumpPxY = jumpPos.y * window.innerHeight;
    const gap = cfg.spacing;

    const interactDistY = (cfg.sizes.jump + cfg.sizes.interact) / 2 + gap;
    const sprintDistX = (cfg.sizes.jump + cfg.sizes.sprint) / 2 + gap;

    const iClamped = clampControlCenter('interact', jumpPxX, jumpPxY - interactDistY, cfg);
    const sClamped = clampControlCenter('sprint', jumpPxX - sprintDistX, jumpPxY, cfg);

    cfg.positions[orient].interact = {
      x: iClamped.x / window.innerWidth,
      y: iClamped.y / window.innerHeight,
    };
    cfg.positions[orient].sprint = {
      x: sClamped.x / window.innerWidth,
      y: sClamped.y / window.innerHeight,
    };
  }

  function markAsCustom() {
    saveData.controls.preset = 'custom';
    saveData.controls.hasCustom = true;
    saveData.controls.customSnapshot = {
      joystickSize: saveData.controls.joystickSize,
      sizes: cloneObj(saveData.controls.sizes),
      opacity: saveData.controls.opacity,
      spacing: saveData.controls.spacing,
      joystickSensitivity: saveData.controls.joystickSensitivity,
      cameraSensitivity: saveData.controls.cameraSensitivity,
      positions: cloneObj(saveData.controls.positions),
    };
  }

  function applyPreset(presetKey) {
    if (presetKey === 'custom') {
      if (saveData.controls.customSnapshot) {
        const snap = cloneObj(saveData.controls.customSnapshot);
        saveData.controls = {
          ...saveData.controls,
          ...snap,
          preset: 'custom',
          hasCustom: true,
        };
      } else {
        markAsCustom();
      }
      applyControlLayout();
      return;
    }

    const p = CONTROL_PRESETS[presetKey];
    if (!p) return;
    saveData.controls.preset = presetKey;
    saveData.controls.joystickSize = p.joystickSize;
    saveData.controls.sizes = cloneObj(p.sizes);
    saveData.controls.opacity = p.opacity;
    saveData.controls.spacing = p.spacing;
    saveData.controls.joystickSensitivity = p.joystickSensitivity;
    saveData.controls.cameraSensitivity = p.cameraSensitivity;
    saveData.controls.positions = cloneObj(p.positions);
    applyControlLayout();
  }

  function clearActiveInputs() {
    joystickId = null;
    joystickVec.x = 0;
    joystickVec.y = 0;
    ui.joystickStick.style.transform = 'translate(0, 0)';
    touchLookId = null;
    pointerDragging = false;
    Object.keys(keys).forEach((k) => { keys[k] = false; });
  }

  function openCustomizeControls(origin) {
    customizeOrigin = origin;
    customizeSnapshot = cloneObj(saveData.controls);
    customizeMode = true;
    clearActiveInputs();

    ui.settingsMenu.classList.add('hidden');
    ui.pauseMenu.classList.add('hidden');
    ui.customizeOverlay.classList.remove('hidden');
    ui.customizePanel.classList.remove('hidden');
    ui.btnCustomizeTogglePanel.textContent = 'Sembunyikan Panel';
    ui.presetConfirm.classList.add('hidden');
    document.body.classList.add('customize-active');

    // Ensure mobile controls layer is visible during live preview even on desktop
    ui.hud.classList.remove('hidden');
    ui.mobileControls.classList.remove('hidden');
    applyControlLayout();
  }

  function closeCustomizeControls(applyChanges) {
    if (!applyChanges && customizeSnapshot) {
      saveData.controls = cloneObj(customizeSnapshot);
    } else if (applyChanges) {
      persistSave(saveData);
    }
    customizeMode = false;
    draggingCtrl = null;
    dragPointerId = null;
    ui.customizeDragIndicator.classList.add('hidden');
    ui.customizeOverlay.classList.add('hidden');
    ui.presetConfirm.classList.add('hidden');
    document.body.classList.remove('customize-active');

    // Restore visibility depending on device & active mode
    if (!IS_MOBILE) {
      ui.mobileControls.classList.add('hidden');
    }
    if (mode === 'playing' && !activeInteractable && !scanningTarget) {
      ui.btnMobileInteract.classList.add('hidden');
    }
    if (customizeOrigin === 'menu') {
      ui.hud.classList.add('hidden');
      ui.settingsMenu.classList.remove('hidden');
    } else if (customizeOrigin === 'pause') {
      ui.pauseMenu.classList.remove('hidden');
    } else if (customizeOrigin === 'settings') {
      ui.settingsMenu.classList.remove('hidden');
    }
    applyControlLayout();
  }

  // Settings & Pause Buttons
  ui.btnOpenSettings.addEventListener('click', () => {
    previousOverlayOrigin = 'menu';
    ui.settingsMenu.classList.remove('hidden');
  });
  ui.btnPauseSettings.addEventListener('click', () => {
    previousOverlayOrigin = 'pause';
    ui.pauseMenu.classList.add('hidden');
    ui.settingsMenu.classList.remove('hidden');
  });
  ui.btnPauseCustomize.addEventListener('click', () => openCustomizeControls('pause'));
  ui.btnOpenCustomize.addEventListener('click', () => openCustomizeControls('settings'));
  ui.btnCloseSettings.addEventListener('click', () => {
    ui.settingsMenu.classList.add('hidden');
    ui.resetConfirm.classList.add('hidden');
    persistSave(saveData);
    if (previousOverlayOrigin === 'pause') ui.pauseMenu.classList.remove('hidden');
  });

  // Customize Controls Overlay Buttons
  ui.btnCustomizeApply.addEventListener('click', () => closeCustomizeControls(true));
  ui.btnCzSave.addEventListener('click', () => {
    persistSave(saveData);
    showMessage('KONTROL DISIMPAN', 'Tata Letak Tersimpan', 'Seluruh posisi, ukuran, transparansi, dan sensitivitas kontrol telah disimpan.', 3500);
    closeCustomizeControls(true);
  });
  ui.btnCustomizeCancel.addEventListener('click', () => closeCustomizeControls(false));

  ui.btnCustomizeTogglePanel.addEventListener('click', () => {
    const hidden = ui.customizePanel.classList.toggle('hidden');
    ui.btnCustomizeTogglePanel.textContent = hidden ? 'Tampilkan Panel' : 'Sembunyikan Panel';
    ui.customizeModeLabel.textContent = hidden
      ? 'Mode Drag & Drop Aktif — Tahan & seret tombol'
      : 'Mode Edit Posisi — Tahan & seret kontrol';
  });

  ui.btnCzEditPos.addEventListener('click', () => {
    ui.customizePanel.classList.add('hidden');
    ui.btnCustomizeTogglePanel.textContent = 'Tampilkan Panel';
    ui.customizeModeLabel.textContent = 'Mode Drag & Drop Aktif — Tahan & seret tombol';
  });

  ui.btnCzPreview.addEventListener('click', () => {
    ui.customizePanel.classList.add('hidden');
    ui.btnCustomizeTogglePanel.textContent = 'Tampilkan Panel';
    ui.customizeModeLabel.textContent = 'Preview Kontrol — Ketuk Tampilkan Panel untuk ubah';
  });

  ui.btnCzReset.addEventListener('click', () => {
    saveData.controls = defaultControlsConfig();
    applyControlLayout();
    persistSave(saveData);
  });

  // Preset Buttons with Custom Overwrite Protection
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetPreset = btn.dataset.preset;
      if (targetPreset === saveData.controls.preset) return;
      if (saveData.controls.hasCustom && saveData.controls.preset === 'custom' && targetPreset !== 'custom') {
        pendingPreset = targetPreset;
        ui.presetConfirm.classList.remove('hidden');
        return;
      }
      applyPreset(targetPreset);
    });
  });

  ui.btnPresetYes.addEventListener('click', () => {
    ui.presetConfirm.classList.add('hidden');
    if (pendingPreset) {
      applyPreset(pendingPreset);
      pendingPreset = null;
    }
  });
  ui.btnPresetNo.addEventListener('click', () => {
    ui.presetConfirm.classList.add('hidden');
    pendingPreset = null;
  });

  // Individual Button Target Selector
  document.querySelectorAll('.target-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTarget = btn.dataset.target;
      applyControlLayout();
    });
  });

  // Sliders (Live Preview)
  ui.sliderBtnSize.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    saveData.controls.sizes[selectedTarget] = val;
    markAsCustom();
    applyControlLayout();
  });

  ui.sliderJoySize.addEventListener('input', (e) => {
    saveData.controls.joystickSize = Number(e.target.value);
    markAsCustom();
    applyControlLayout();
  });

  ui.sliderOpacity.addEventListener('input', (e) => {
    saveData.controls.opacity = Number(e.target.value);
    markAsCustom();
    applyControlLayout();
  });

  ui.sliderSpacing.addEventListener('input', (e) => {
    saveData.controls.spacing = Number(e.target.value);
    applySpacingToButtons();
    markAsCustom();
    applyControlLayout();
  });

  ui.sliderJoySens.addEventListener('input', (e) => {
    saveData.controls.joystickSensitivity = Number(e.target.value) / 100;
    markAsCustom();
    applyControlLayout();
  });

  ui.sliderCamSens.addEventListener('input', (e) => {
    saveData.controls.cameraSensitivity = Number(e.target.value) / 100;
    markAsCustom();
    applyControlLayout();
  });

  // Drag & Drop via Pointer Events (works for mouse & touch in Customize Mode only)
  Object.entries(ctrlElements).forEach(([key, el]) => {
    el.addEventListener('pointerdown', (e) => {
      if (!customizeMode) return;
      e.preventDefault();
      e.stopPropagation();
      draggingCtrl = key;
      dragPointerId = e.pointerId;
      try { el.setPointerCapture(e.pointerId); } catch {}
      el.classList.add('dragging');

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      dragOffset.x = centerX - e.clientX;
      dragOffset.y = centerY - e.clientY;

      if (key !== 'joystick') {
        selectedTarget = key;
      }
      ui.dragCtrlName.textContent = CONTROL_LABELS[key] || key;
      ui.customizeDragIndicator.classList.remove('hidden');
      applyControlLayout();
    });

    el.addEventListener('pointermove', (e) => {
      if (!customizeMode || draggingCtrl !== key || e.pointerId !== dragPointerId) return;
      e.preventDefault();
      const targetX = e.clientX + dragOffset.x;
      const targetY = e.clientY + dragOffset.y;
      const pos = separateFromOthers(key, targetX, targetY, saveData.controls);
      const orient = getOrientationKey();
      saveData.controls.positions[orient][key] = {
        x: pos.x / window.innerWidth,
        y: pos.y / window.innerHeight,
      };
      el.style.left = `${pos.x}px`;
      el.style.top = `${pos.y}px`;
      ui.dragCtrlCoords.textContent = `${Math.round((pos.x / window.innerWidth) * 100)}% · ${Math.round((pos.y / window.innerHeight) * 100)}%`;
      markAsCustom();
    });

    function finishDrag(e) {
      if (draggingCtrl !== key || e.pointerId !== dragPointerId) return;
      el.classList.remove('dragging');
      try { el.releasePointerCapture(e.pointerId); } catch {}
      draggingCtrl = null;
      dragPointerId = null;
      ui.customizeDragIndicator.classList.add('hidden');
      applyControlLayout();
    }
    el.addEventListener('pointerup', finishDrag);
    el.addEventListener('pointercancel', finishDrag);
  });

  ui.btnOpenCredits.addEventListener('click', () => ui.creditsMenu.classList.remove('hidden'));
  ui.btnCloseCredits.addEventListener('click', () => ui.creditsMenu.classList.add('hidden'));
  ui.btnCloseMessage.addEventListener('click', () => ui.messageBox.classList.add('hidden'));

  ui.btnHudMute.addEventListener('click', () => {
    sound.unlock();
    saveData.settings.muted = !saveData.settings.muted;
    sound.setMuted(saveData.settings.muted);
    syncMuteIcon();
    persistSave(saveData);
  });

  ui.btnQualityLow.addEventListener('click', () => {
    saveData.settings.quality = 'low';
    applyQuality('low');
    persistSave(saveData);
  });
  ui.btnQualityHigh.addEventListener('click', () => {
    saveData.settings.quality = 'high';
    applyQuality('high');
    persistSave(saveData);
  });

  ui.volumeSlider.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    saveData.settings.volume = val;
    ui.volumeValue.textContent = `${val}%`;
    sound.unlock();
    sound.setVolume(val / 100);
    persistSave(saveData);
  });

  ui.muteToggle.addEventListener('change', (e) => {
    sound.unlock();
    saveData.settings.muted = e.target.checked;
    sound.setMuted(saveData.settings.muted);
    syncMuteIcon();
    persistSave(saveData);
  });

  ui.btnResetSave.addEventListener('click', () => ui.resetConfirm.classList.remove('hidden'));
  ui.btnResetNo.addEventListener('click', () => ui.resetConfirm.classList.add('hidden'));
  ui.btnResetYes.addEventListener('click', () => {
    const keepSettings = { ...saveData.settings };
    const keepControls = cloneObj(saveData.controls);
    saveData = DEFAULT_SAVE();
    saveData.settings = keepSettings;
    saveData.controls = keepControls;
    persistSave(saveData);
    ui.resetConfirm.classList.add('hidden');
    ui.btnContinue.disabled = true;
    updateWorldVisualState();
    updateMissionUI();
  });

  // -------------------------------------------------------------------------
  // Desktop & Mobile Input Events (Hardened Multi-Touch Pointer Events)
  // -------------------------------------------------------------------------
  window.addEventListener('keydown', (e) => {
    if (customizeMode) {
      if (e.key === 'Escape') closeCustomizeControls(false);
      return;
    }
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (e.code === 'Space' && mode === 'playing') {
      e.preventDefault();
      if (isGrounded) {
        playerVel.y = 7.4;
        isGrounded = false;
      }
    }
    if (k === 'e' && mode === 'playing') {
      triggerInteract();
    }
    if (e.key === 'Escape') {
      if (!ui.settingsMenu.classList.contains('hidden')) {
        ui.btnCloseSettings.click();
      } else if (!ui.creditsMenu.classList.contains('hidden')) {
        ui.creditsMenu.classList.add('hidden');
      } else if (mode === 'playing') {
        openPause();
      } else if (mode === 'paused') {
        resumeGame();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
  });

  // Mouse camera drag (works reliably everywhere, including iframes)
  renderer.domElement.addEventListener('mousedown', () => {
    if (mode !== 'playing' || customizeMode) return;
    sound.unlock();
    pointerDragging = true;
  });
  window.addEventListener('mouseup', () => {
    pointerDragging = false;
  });
  window.addEventListener('mousemove', (e) => {
    if (mode !== 'playing' || customizeMode) return;
    if (pointerLockActive || pointerDragging) {
      const sens = saveData.controls.cameraSensitivity || 1.0;
      camYaw -= e.movementX * 0.0042 * sens;
      camPitch = clamp(camPitch + e.movementY * 0.0036 * sens, -0.18, 1.05);
    }
  });
  renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());
  document.addEventListener('pointerlockchange', () => {
    pointerLockActive = document.pointerLockElement === renderer.domElement;
  });

  // Mobile Virtual Joystick (Pointer Events for clean multi-touch & zero stuck inputs)
  ui.ctrlJoystick.addEventListener('pointerdown', (e) => {
    if (customizeMode || mode !== 'playing') return;
    e.preventDefault();
    e.stopPropagation();
    sound.unlock();
    if (joystickId !== null) return;
    joystickId = e.pointerId;
    try { ui.ctrlJoystick.setPointerCapture(e.pointerId); } catch {}
    const rect = ui.joystickBase.getBoundingClientRect();
    joystickOrigin.x = rect.left + rect.width / 2;
    joystickOrigin.y = rect.top + rect.height / 2;
  });

  ui.ctrlJoystick.addEventListener('pointermove', (e) => {
    if (customizeMode || e.pointerId !== joystickId) return;
    e.preventDefault();
    const dx = e.clientX - joystickOrigin.x;
    const dy = e.clientY - joystickOrigin.y;
    const maxR = Math.max(30, saveData.controls.joystickSize * 0.4);
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxR);
    const ang = Math.atan2(dy, dx);
    const ox = Math.cos(ang) * clamped;
    const oy = Math.sin(ang) * clamped;
    ui.joystickStick.style.transform = `translate(${ox}px, ${oy}px)`;
    const sens = saveData.controls.joystickSensitivity || 1.0;
    joystickVec.x = clamp((ox / maxR) * sens, -1, 1);
    joystickVec.y = clamp((oy / maxR) * sens, -1, 1);
  });

  function resetJoystick(e) {
    if (e.pointerId !== joystickId) return;
    try { ui.ctrlJoystick.releasePointerCapture(e.pointerId); } catch {}
    joystickId = null;
    joystickVec.x = 0;
    joystickVec.y = 0;
    ui.joystickStick.style.transform = 'translate(0, 0)';
  }
  ui.ctrlJoystick.addEventListener('pointerup', resetJoystick);
  ui.ctrlJoystick.addEventListener('pointercancel', resetJoystick);

  // Mobile Touch Look Area (Pointer Events, independent from joystick)
  ui.touchLookZone.addEventListener('pointerdown', (e) => {
    if (customizeMode || mode !== 'playing') return;
    sound.unlock();
    if (touchLookId !== null) return;
    touchLookId = e.pointerId;
    try { ui.touchLookZone.setPointerCapture(e.pointerId); } catch {}
    touchLookLast.x = e.clientX;
    touchLookLast.y = e.clientY;
  });
  ui.touchLookZone.addEventListener('pointermove', (e) => {
    if (customizeMode || mode !== 'playing' || e.pointerId !== touchLookId) return;
    e.preventDefault();
    const dx = e.clientX - touchLookLast.x;
    const dy = e.clientY - touchLookLast.y;
    touchLookLast.x = e.clientX;
    touchLookLast.y = e.clientY;
    const sens = saveData.controls.cameraSensitivity || 1.0;
    camYaw -= dx * 0.0065 * sens;
    camPitch = clamp(camPitch + dy * 0.0055 * sens, -0.18, 1.05);
  });
  function endTouchLook(e) {
    if (e.pointerId !== touchLookId) return;
    try { ui.touchLookZone.releasePointerCapture(e.pointerId); } catch {}
    touchLookId = null;
  }
  ui.touchLookZone.addEventListener('pointerup', endTouchLook);
  ui.touchLookZone.addEventListener('pointercancel', endTouchLook);

  // Mobile Action Buttons (Pointer Events, guarded against Customize Mode)
  ui.btnMobileInteract.addEventListener('pointerdown', (e) => {
    if (customizeMode || mode !== 'playing') return;
    e.preventDefault();
    e.stopPropagation();
    ui.btnMobileInteract.classList.add('active');
    triggerInteract();
  });
  ui.btnMobileInteract.addEventListener('pointerup', () => ui.btnMobileInteract.classList.remove('active'));
  ui.btnMobileInteract.addEventListener('pointercancel', () => ui.btnMobileInteract.classList.remove('active'));

  ui.btnMobileJump.addEventListener('pointerdown', (e) => {
    if (customizeMode || mode !== 'playing') return;
    e.preventDefault();
    e.stopPropagation();
    sound.unlock();
    ui.btnMobileJump.classList.add('active');
    if (isGrounded) {
      playerVel.y = 7.4;
      isGrounded = false;
    }
  });
  ui.btnMobileJump.addEventListener('pointerup', () => ui.btnMobileJump.classList.remove('active'));
  ui.btnMobileJump.addEventListener('pointercancel', () => ui.btnMobileJump.classList.remove('active'));

  ui.btnMobileSprint.addEventListener('pointerdown', (e) => {
    if (customizeMode || mode !== 'playing') return;
    e.preventDefault();
    e.stopPropagation();
    mobileSprint = !mobileSprint;
    ui.btnMobileSprint.classList.toggle('active', mobileSprint);
  });

  // Safety cleanup when tab loses focus
  window.addEventListener('blur', clearActiveInputs);

  // Window Resize & Orientation Change
  function handleViewportChange() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    applyControlLayout();
  }
  window.addEventListener('resize', handleViewportChange);
  window.addEventListener('orientationchange', () => setTimeout(handleViewportChange, 120));

  // -------------------------------------------------------------------------
  // Main Loop
  // -------------------------------------------------------------------------
  const clock = new THREE.Clock();
  const desiredCamPos = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();
  const currentCamPos = new THREE.Vector3(0, 8, 22);

  function updateAmbientAnimations(t, dt) {
    // Rotate Jupiter & moon gently
    skyRefs.jupiter.rotation.y += dt * 0.012;
    skyRefs.io.position.x = 58 + Math.sin(t * 0.05) * 14;

    // Snow drift
    const sAttr = snowGeo.attributes.position;
    for (let i = 0; i < snowCount; i++) {
      let sy = sAttr.getY(i) - snowVel[i] * dt;
      let sx = sAttr.getX(i) + Math.sin(t * 0.4 + i) * 0.35 * dt;
      if (sy < -1) sy = 33;
      if (sx > 70) sx = -70;
      sAttr.setY(i, sy);
      sAttr.setX(i, sx);
    }
    sAttr.needsUpdate = true;

    // Anomalies float & spin
    anomalyMeshes.forEach((a) => {
      a.core.position.y = 1.9 + Math.sin(t * 2.2 + a.offset) * 0.25;
      a.core.rotation.y += dt * 1.15;
      a.ring.position.y = a.core.position.y;
      a.ring.rotation.x = Math.sin(t * 1.2 + a.offset) * 0.6;
      a.ring.rotation.y += dt * 0.85;
      a.halo.position.y = a.core.position.y;
    });

    // Hologram inside facility
    holoCore.rotation.y += dt * 0.9;
    holoCore.rotation.x += dt * 0.45;
    holoRing.rotation.z -= dt * 0.6;

    // Facility sliding doors
    const targetOpen = saveData.facilityUnlocked ? 2.55 : 0;
    doorLeft.position.x = lerp(doorLeft.position.x, -1.38 - targetOpen, Math.min(1, dt * 2.6));
    doorRight.position.x = lerp(doorRight.position.x, 1.38 + targetOpen, Math.min(1, dt * 2.6));

    // Signal Tower animation
    const ringSpeed = saveData.towerActivated ? 2.6 : 0.65;
    towerRing1.rotation.y += dt * ringSpeed;
    towerRing1.rotation.x = Math.sin(t * 0.7) * 0.22;
    towerRing2.rotation.y -= dt * ringSpeed * 1.3;
    towerCore.rotation.y += dt * ringSpeed * 1.1;
    towerCore.position.y = 17.5 + Math.sin(t * 2.0) * 0.35;

    // Lander beacon pulse
    landerBeacon.intensity = 1.8 + Math.sin(t * 3.0) * 0.85;
  }

  function updatePlayer(dt) {
    // Camera-relative movement input
    let ix = 0;
    let iz = 0;
    if (keys['w'] || keys['arrowup']) iz -= 1;
    if (keys['s'] || keys['arrowdown']) iz += 1;
    if (keys['a'] || keys['arrowleft']) ix -= 1;
    if (keys['d'] || keys['arrowright']) ix += 1;

    if (Math.hypot(joystickVec.x, joystickVec.y) > 0.08) {
      ix += joystickVec.x;
      iz += joystickVec.y;
    }

    const inputMag = Math.min(1, Math.hypot(ix, iz));
    const isRunning = inputMag > 0.1 && (keys['shift'] || mobileSprint);
    const maxSpeed = isRunning ? 10.6 : 6.0;

    if (inputMag > 0.05) {
      const sinY = Math.sin(camYaw);
      const cosY = Math.cos(camYaw);
      const moveX = (ix * cosY + iz * sinY) / Math.max(1, Math.hypot(ix, iz));
      const moveZ = (-ix * sinY + iz * cosY) / Math.max(1, Math.hypot(ix, iz));

      playerVel.x = lerp(playerVel.x, moveX * maxSpeed * inputMag, Math.min(1, dt * 10));
      playerVel.z = lerp(playerVel.z, moveZ * maxSpeed * inputMag, Math.min(1, dt * 10));

      const targetFacing = Math.atan2(playerVel.x, playerVel.z);
      playerFacing = smoothAngleLerp(playerFacing, targetFacing, Math.min(1, dt * 12));
    } else {
      playerVel.x = lerp(playerVel.x, 0, Math.min(1, dt * 12));
      playerVel.z = lerp(playerVel.z, 0, Math.min(1, dt * 12));
    }

    // Horizontal move & collision
    const nextPos = resolvePlayerCollisions(playerPos.x + playerVel.x * dt, playerPos.z + playerVel.z * dt, playerPos.y);
    playerPos.x = nextPos.x;
    playerPos.z = nextPos.z;

    // Gravity & Grounding
    const groundY = getTerrainHeight(playerPos.x, playerPos.z);
    if (!isGrounded) {
      playerVel.y -= 18.5 * dt;
      playerPos.y += playerVel.y * dt;
      if (playerPos.y <= groundY) {
        playerPos.y = groundY;
        playerVel.y = 0;
        isGrounded = true;
      }
    } else {
      playerPos.y = lerp(playerPos.y, groundY, Math.min(1, dt * 16));
    }

    // Apply transform
    player.root.position.copy(playerPos);
    player.root.rotation.y = playerFacing;

    // Procedural Astronaut Animation
    const hSpeed = Math.hypot(playerVel.x, playerVel.z);
    if (!isGrounded) {
      player.leftLeg.rotation.x = 0.35;
      player.rightLeg.rotation.x = -0.25;
      player.leftArm.rotation.x = -0.65;
      player.rightArm.rotation.x = -0.45;
      player.bodyPivot.rotation.x = 0.08;
    } else if (hSpeed > 0.35) {
      const freq = isRunning ? 11.5 : 7.6;
      animTime += dt * freq;
      const swing = Math.sin(animTime);
      const amp = isRunning ? 0.85 : 0.52;

      player.leftLeg.rotation.x = swing * amp;
      player.rightLeg.rotation.x = -swing * amp;
      player.leftArm.rotation.x = -swing * (amp * 0.8);
      player.rightArm.rotation.x = swing * (amp * 0.8);
      player.bodyPivot.position.y = Math.abs(Math.cos(animTime)) * (isRunning ? 0.09 : 0.045);
      player.bodyPivot.rotation.x = isRunning ? 0.14 : 0.05;

      // Synced footstep audio
      const phase = Math.sign(swing);
      if (phase !== lastFootstepPhase && Math.abs(swing) > 0.7) {
        lastFootstepPhase = phase;
        sound.playFootstep(isRunning);
      }
    } else {
      animTime += dt * 1.8;
      player.leftLeg.rotation.x = lerp(player.leftLeg.rotation.x, 0, Math.min(1, dt * 10));
      player.rightLeg.rotation.x = lerp(player.rightLeg.rotation.x, 0, Math.min(1, dt * 10));
      player.leftArm.rotation.x = Math.sin(animTime) * 0.04;
      player.rightArm.rotation.x = -Math.sin(animTime) * 0.04;
      player.bodyPivot.position.y = Math.sin(animTime) * 0.02;
      player.bodyPivot.rotation.x = lerp(player.bodyPivot.rotation.x, 0, Math.min(1, dt * 8));
    }
  }

  function updateInteractions(dt) {
    let best = null;
    let bestDist = Infinity;

    for (const item of interactables) {
      if (!item.enabled()) continue;
      const d = playerPos.distanceTo(item.pos);
      if (d < item.radius && d < bestDist) {
        best = item;
        bestDist = d;
      }
    }

    activeInteractable = best;
    if (best && !scanningTarget) {
      ui.interactTitle.textContent = best.title;
      ui.interactAction.textContent = best.actionLabel;
      ui.interactPrompt.classList.remove('hidden');
      ui.btnMobileInteract.classList.remove('hidden');
    } else if (!scanningTarget) {
      ui.interactPrompt.classList.add('hidden');
      ui.btnMobileInteract.classList.add('hidden');
    }

    // Active anomaly scanning progress
    if (scanningTarget) {
      if (playerPos.distanceTo(scanningTarget.pos) > scanningTarget.radius + 1.8) {
        // Moved too far away, cancel scan
        scanningTarget = null;
        scanProgress = 0;
        ui.scannerUi.classList.add('hidden');
        return;
      }
      scanProgress += dt / SCAN_DURATION;
      scanTickTimer += dt;
      if (scanTickTimer > 0.24) {
        scanTickTimer = 0;
        sound.playScanTick(Math.min(1, scanProgress));
      }
      const pct = Math.min(100, Math.round(scanProgress * 100));
      ui.scannerPercent.textContent = `${pct}%`;
      ui.scannerArc.style.strokeDashoffset = String(SCAN_CIRCUMFERENCE * (1 - Math.min(1, scanProgress)));

      if (scanProgress >= 1) {
        const finished = scanningTarget;
        scanningTarget = null;
        scanProgress = 0;
        ui.scannerUi.classList.add('hidden');

        if (!saveData.scannedAnomalies.includes(finished.id)) {
          saveData.scannedAnomalies.push(finished.id);
          sound.playScanComplete();
          updateWorldVisualState();
          updateMissionUI();
          persistSave(saveData);
          showMessage(
            `ANOMALI TERPINDAI (${saveData.scannedAnomalies.length}/5)`,
            finished.title,
            finished.lore,
            6800
          );
        }
      }
    }
  }

  function updateCamera(t, dt) {
    if (mode === 'menu') {
      const ang = t * 0.14;
      desiredCamPos.set(Math.sin(ang) * 28, 12.5, Math.cos(ang) * 24 - 10);
      currentCamPos.lerp(desiredCamPos, Math.min(1, dt * 1.5));
      camera.position.copy(currentCamPos);
      camera.lookAt(0, 5.5, -24);
      return;
    }

    if (mode === 'ending') {
      endingTimer += dt;
      const ang = endingTimer * 0.42;
      const rad = 28;
      camera.position.set(towerX + Math.sin(ang) * rad, towerY + 14 + endingTimer * 0.6, towerZ + Math.cos(ang) * rad);
      camera.lookAt(towerX, towerY + 14, towerZ);
      if (endingTimer > 5.2) {
        mode = 'complete';
        ui.hud.classList.add('hidden');
        ui.statAnomalies.textContent = `${saveData.scannedAnomalies.length}/5`;
        ui.statTime.textContent = formatTime(saveData.elapsedSeconds);
        ui.completeScreen.classList.remove('hidden');
      }
      return;
    }

    // Third-person smooth follow camera with ground collision clamp
    const camDist = IS_MOBILE ? 7.6 : 6.8;
    const horiz = Math.cos(camPitch) * camDist;
    const vert = Math.sin(camPitch) * camDist + 2.25;

    desiredCamPos.set(
      playerPos.x + Math.sin(camYaw) * horiz,
      playerPos.y + vert,
      playerPos.z + Math.cos(camYaw) * horiz
    );

    const minGroundY = getTerrainHeight(desiredCamPos.x, desiredCamPos.z) + 1.05;
    if (desiredCamPos.y < minGroundY) desiredCamPos.y = minGroundY;

    currentCamPos.lerp(desiredCamPos, Math.min(1, dt * 9));
    camera.position.copy(currentCamPos);

    lookTarget.set(playerPos.x, playerPos.y + 1.75, playerPos.z);
    camera.lookAt(lookTarget);
  }

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    updateAmbientAnimations(t, dt);

    if (mode === 'playing') {
      saveData.elapsedSeconds += dt;
      updatePlayer(dt);
      updateInteractions(dt);
      updateLocationName();

      saveThrottle += dt;
      if (saveThrottle > 4.0) {
        saveThrottle = 0;
        saveData.playerPos.x = Number(playerPos.x.toFixed(2));
        saveData.playerPos.z = Number(playerPos.z.toFixed(2));
        persistSave(saveData);
      }
    }

    updateCamera(t, dt);
    renderer.render(scene, camera);
  }

  // -------------------------------------------------------------------------
  // Initial Setup & Launch
  // -------------------------------------------------------------------------
  applyQuality(saveData.settings.quality);
  applyControlLayout();
  syncMuteIcon();
  updateWorldVisualState();
  updateMissionUI();
  ui.btnContinue.disabled = !hasPlayableProgress(saveData);

  setLoading(100, 'Siap diluncurkan.');
  setTimeout(() => {
    ui.loadingScreen.classList.add('hidden');
    ui.mainMenu.classList.remove('hidden');
  }, 350);

  animate();
}

initGame();
