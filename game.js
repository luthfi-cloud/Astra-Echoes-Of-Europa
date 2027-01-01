// ASTRA: ECHOES OF EUROPA — V3.0 (Expansion & Exploration)
// Standalone ES Module 3D Game using Three.js r160 CDN (GitHub Pages ready, zero build step)

const GAME_VERSION = 'ASTRA V3.5.1';
const SAVE_VERSION = 5;
const THREE_CDN_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const SAVE_KEY = 'astra_europa_save_v1';
const PLAY_RADIUS = 165;
const SCAN_DURATION = 1.45;
const SCAN_CIRCUMFERENCE = 2 * Math.PI * 50;

const IS_MOBILE = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
  (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

// ---------------------------------------------------------------------------
// DOM References
// ---------------------------------------------------------------------------
const ui = {
  container: document.getElementById('game-container'),
  versionBadge: document.getElementById('version-badge'),
  loadingVersionLabel: document.getElementById('loading-version-label'),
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
  missionEyebrow: document.getElementById('mission-eyebrow'),
  missionText: document.getElementById('mission-text'),
  anomalyBar: document.getElementById('anomaly-bar'),
  anomalyCount: document.getElementById('anomaly-count'),
  waypointHud: document.getElementById('waypoint-hud'),
  wpArrow: document.getElementById('wp-arrow'),
  wpName: document.getElementById('wp-name'),
  wpDist: document.getElementById('wp-dist'),
  weatherBadge: document.getElementById('weather-badge'),
  locationName: document.getElementById('location-name'),
  coordReadout: document.getElementById('coord-readout'),
  btnHudMap: document.getElementById('btn-hud-map'),
  btnHudDb: document.getElementById('btn-hud-db'),
  btnHudMissions: document.getElementById('btn-hud-missions'),
  btnHudMute: document.getElementById('btn-hud-mute'),
  btnHudPause: document.getElementById('btn-hud-pause'),
  scannerModeBar: document.getElementById('scanner-mode-bar'),
  btnQuickDrone: document.getElementById('btn-quick-drone'),

  flightHud: document.getElementById('flight-hud'),
  flightPhaseLabel: document.getElementById('flight-phase-label'),
  flightAlt: document.getElementById('flight-alt'),
  flightSpd: document.getElementById('flight-spd'),
  flightEng: document.getElementById('flight-eng'),
  btnFlightEngine: document.getElementById('btn-flight-engine'),
  btnFlightOrbit: document.getElementById('btn-flight-orbit'),
  btnFlightLand: document.getElementById('btn-flight-land'),
  btnFlightExit: document.getElementById('btn-flight-exit'),
  btnFlightUp: document.getElementById('btn-flight-up'),
  btnFlightDown: document.getElementById('btn-flight-down'),
  btnFlightBoost: document.getElementById('btn-flight-boost'),
  btnFlightSlow: document.getElementById('btn-flight-slow'),

  orbitHud: document.getElementById('orbit-hud'),
  orbitAlt: document.getElementById('orbit-alt'),
  btnOrbitScan: document.getElementById('btn-orbit-scan'),
  btnOrbitReturn: document.getElementById('btn-orbit-return'),

  roverHud: document.getElementById('rover-hud'),
  roverSpd: document.getElementById('rover-spd'),
  roverEnergy: document.getElementById('rover-energy'),
  roverDist: document.getElementById('rover-dist'),
  btnRoverLights: document.getElementById('btn-rover-lights'),
  btnRoverCam: document.getElementById('btn-rover-cam'),
  btnRoverScan: document.getElementById('btn-rover-scan'),
  btnRoverExit: document.getElementById('btn-rover-exit'),

  droneHud: document.getElementById('drone-hud'),
  droneBattery: document.getElementById('drone-battery'),
  droneDist: document.getElementById('drone-dist'),
  droneAlt: document.getElementById('drone-alt'),
  btnDroneScan: document.getElementById('btn-drone-scan'),
  btnDroneUp: document.getElementById('btn-drone-up'),
  btnDroneDown: document.getElementById('btn-drone-down'),
  btnDroneReturn: document.getElementById('btn-drone-return'),

  crosshair: document.getElementById('crosshair'),
  scannerUi: document.getElementById('scanner-ui'),
  scannerArc: document.getElementById('scanner-arc'),
  scannerPercent: document.getElementById('scanner-percent'),
  scannerModeLabel: document.getElementById('scanner-mode-label'),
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

  mapModal: document.getElementById('map-modal'),
  explorationMap: document.getElementById('exploration-map'),
  btnMapZoomIn: document.getElementById('btn-map-zoom-in'),
  btnMapZoomOut: document.getElementById('btn-map-zoom-out'),
  btnMapClearWp: document.getElementById('btn-map-clear-wp'),
  btnCloseMap: document.getElementById('btn-close-map'),
  mapRegionList: document.getElementById('map-region-list'),

  dbModal: document.getElementById('db-modal'),
  dbStats: document.getElementById('db-stats'),
  dbList: document.getElementById('db-list'),
  btnCloseDb: document.getElementById('btn-close-db'),

  missionsModal: document.getElementById('missions-modal'),
  missionsList: document.getElementById('missions-list'),
  btnCloseMissions: document.getElementById('btn-close-missions'),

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
  btnQualityMedium: document.getElementById('btn-quality-medium'),
  btnQualityHigh: document.getElementById('btn-quality-high'),
  toggleVolumetric: document.getElementById('toggle-volumetric'),
  toggleMotionBlur: document.getElementById('toggle-motion-blur'),
  toggleReflections: document.getElementById('toggle-reflections'),
  selectShadowQuality: document.getElementById('select-shadow-quality'),
  selectParticleQuality: document.getElementById('select-particle-quality'),
  toggleFpsCounter: document.getElementById('toggle-fps-counter'),
  fpsCounter: document.getElementById('fps-counter'),
  btnHudStory: document.getElementById('btn-hud-story'),
  storyTracker: document.getElementById('story-tracker'),
  storyEpBadge: document.getElementById('story-ep-badge'),
  storyEpTitle: document.getElementById('story-ep-title'),
  storyEpObj: document.getElementById('story-ep-obj'),
  btnStoryAdvance: document.getElementById('btn-story-advance'),
  btnStoryOpen: document.getElementById('btn-story-open'),
  storyDialogue: document.getElementById('story-dialogue'),
  storyDlgSpeaker: document.getElementById('story-dlg-speaker'),
  storyDlgRole: document.getElementById('story-dlg-role'),
  storyDlgText: document.getElementById('story-dlg-text'),
  storyDlgStep: document.getElementById('story-dlg-step'),
  btnDlgNext: document.getElementById('btn-dlg-next'),
  btnDlgSkip: document.getElementById('btn-dlg-skip'),
  cutsceneOverlay: document.getElementById('cutscene-overlay'),
  cutsceneEyebrow: document.getElementById('cutscene-eyebrow'),
  cutsceneTitle: document.getElementById('cutscene-title'),
  cutsceneText: document.getElementById('cutscene-text'),
  btnCutsceneContinue: document.getElementById('btn-cutscene-continue'),
  btnCutsceneSkip: document.getElementById('btn-cutscene-skip'),
  storyModal: document.getElementById('story-modal'),
  btnCloseStory: document.getElementById('btn-close-story'),
  storyTabs: document.getElementById('story-tabs'),
  storyTabContent: document.getElementById('story-tab-content'),
  endingModal: document.getElementById('ending-modal'),
  endingChoices: document.getElementById('ending-choices'),
  endingEpilogue: document.getElementById('ending-epilogue'),
  endingEpilogueTitle: document.getElementById('ending-epilogue-title'),
  endingEpilogueText: document.getElementById('ending-epilogue-text'),
  btnEndingPoststory: document.getElementById('btn-ending-poststory'),
  barO2: document.getElementById('bar-o2'),
  valO2: document.getElementById('val-o2'),
  barTemp: document.getElementById('bar-temp'),
  valTemp: document.getElementById('val-temp'),
  barPwr: document.getElementById('bar-pwr'),
  valPwr: document.getElementById('val-pwr'),
  barRad: document.getElementById('bar-rad'),
  valRad: document.getElementById('val-rad'),
  barSuit: document.getElementById('bar-suit'),
  valSuit: document.getElementById('val-suit'),
  underwaterHud: document.getElementById('underwater-hud'),
  uwDepth: document.getElementById('uw-depth'),
  btnUwUp: document.getElementById('btn-uw-up'),
  btnUwDown: document.getElementById('btn-uw-down'),
  btnUwExit: document.getElementById('btn-uw-exit'),
  btnHudLab: document.getElementById('btn-hud-lab'),
  btnHudBuild: document.getElementById('btn-hud-build'),
  btnHudUpgrade: document.getElementById('btn-hud-upgrade'),
  btnHudSubsurface: document.getElementById('btn-hud-subsurface'),
  labModal: document.getElementById('lab-modal'),
  btnCloseLab: document.getElementById('btn-close-lab'),
  labResources: document.getElementById('lab-resources'),
  labOutput: document.getElementById('lab-output'),
  btnLabRefill: document.getElementById('btn-lab-refill'),
  buildModal: document.getElementById('build-modal'),
  btnCloseBuild: document.getElementById('btn-close-build'),
  baseStats: document.getElementById('base-stats'),
  buildModulesGrid: document.getElementById('build-modules-grid'),
  builtList: document.getElementById('built-list'),
  upgradeModal: document.getElementById('upgrade-modal'),
  btnCloseUpgrade: document.getElementById('btn-close-upgrade'),
  upgradeResources: document.getElementById('upgrade-resources'),
  upgradeList: document.getElementById('upgrade-list'),
  npcModal: document.getElementById('npc-modal'),
  npcRole: document.getElementById('npc-role'),
  npcName: document.getElementById('npc-name'),
  npcDialogue: document.getElementById('npc-dialogue'),
  npcChoices: document.getElementById('npc-choices'),
  btnCloseNpc: document.getElementById('btn-close-npc'),
  subsurfaceModal: document.getElementById('subsurface-modal'),
  btnCloseSubsurface: document.getElementById('btn-close-subsurface'),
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
  statDiscoveries: document.getElementById('stat-discoveries'),
  btnCompleteContinue: document.getElementById('btn-complete-continue'),
  btnCompleteNew: document.getElementById('btn-complete-new'),
  btnCompleteMenu: document.getElementById('btn-complete-menu'),
};

ui.versionBadge.textContent = GAME_VERSION;
ui.loadingVersionLabel.textContent = `PROGRAM ${GAME_VERSION}`;
ui.btnRetryLoad.addEventListener('click', () => window.location.reload());

// ---------------------------------------------------------------------------
// World Regions Definition
// ---------------------------------------------------------------------------
const REGIONS = [
  { id: 'landing', name: 'Situs Pendaratan', x: 0, z: 6, r: 24, desc: 'Titik pendaratan Astra-02 dan hanggar terbuka Europa Rover.' },
  { id: 'outpost', name: 'Abandoned Research Outpost', x: 0, z: -46, r: 26, desc: 'Kompleks penelitian terbengkalai ekspedisi Astra-01.' },
  { id: 'canyon', name: 'Crystal Canyon', x: -82, z: 34, r: 34, desc: 'Lembah es luas dipenuhi formasi kristal raksasa bercahaya.' },
  { id: 'crater', name: 'Massive Ice Crater', x: -88, z: -68, r: 38, desc: 'Kawah es raksasa dengan retakan purba dan anomali tersembunyi.' },
  { id: 'mountain', name: 'Frozen Mountain Range', x: 95, z: 22, r: 38, desc: 'Pegunungan es tinggi dengan stasiun puncak menghadap Jupiter.' },
  { id: 'signal', name: 'Mysterious Signal Zone', x: 62, z: -96, r: 34, desc: 'Menara komunikasi, monolit asing, dan sumber sinyal misterius.' },
];

// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Real-Time FPS Counter (Updates every 500ms after renderer.render())
// ---------------------------------------------------------------------------
class FPSCounter {
  constructor(element, interval = 500) {
    this.element = element;
    this.interval = interval;
    this.frames = 0;
    this.lastTime = performance.now();
    this.fps = 0;
  }

  recordFrame(now = performance.now()) {
    if (!this.element) return;
    this.frames++;
    const elapsed = now - this.lastTime;
    if (elapsed >= this.interval) {
      this.fps = Math.round((this.frames * 1000) / elapsed);
      this.element.textContent = `FPS ${this.fps}`;
      this.element.dataset.performance =
        this.fps >= 50 ? 'good' :
        this.fps >= 30 ? 'medium' : 'low';
      this.frames = 0;
      this.lastTime = now;
    }
  }

  reset() {
    this.frames = 0;
    this.fps = 0;
    this.lastTime = performance.now();
    if (this.element) this.element.textContent = 'FPS --';
  }
}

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

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;
const cloneObj = (o) => JSON.parse(JSON.stringify(o));

function smoothAngleLerp(a, b, t) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function seededRand(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------------------
// Expanded Terrain Heightmap (6 Distinct Regions)
// ---------------------------------------------------------------------------
// Procedural 2D Value Noise & Fractal Brownian Motion (FBM) for jagged natural terrain
function hash2(ix, iz) {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}
function valueNoise2(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz), b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}
function fbm2(x, z, octaves = 4) {
  let val = 0, amp = 0.5, freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * valueNoise2(x * freq, z * freq);
    freq *= 2.04; amp *= 0.5;
  }
  return val;
}
function ridgedFbm2(x, z, octaves = 3) {
  let val = 0, amp = 0.5, freq = 1;
  for (let i = 0; i < octaves; i++) {
    const n = 1.0 - Math.abs(valueNoise2(x * freq, z * freq) * 2.0 - 1.0);
    val += amp * n * n;
    freq *= 2.1; amp *= 0.5;
  }
  return val;
}

function getTerrainHeight(x, z) {
  // Multi-layer fractal ice terrain + subtle erosion ridges
  const baseNoise = (fbm2(x * 0.018, z * 0.018, 4) - 0.5) * 4.8;
  const ridgeDetail = (ridgedFbm2(x * 0.042, z * 0.042, 3) - 0.45) * 2.1;
  const microErosion = (fbm2(x * 0.14, z * 0.14, 2) - 0.5) * 0.55;
  let h = baseNoise + ridgeDetail + microErosion;

  // Flatten Landing Pad (0, 6)
  h = lerp(h, 0.0, 1 - smoothstep(10, 24, Math.hypot(x, z - 6)));

  // Flatten Research Outpost (0, -46)
  h = lerp(h, 0.4, 1 - smoothstep(12, 26, Math.hypot(x, z + 46)));

  // Crystal Canyon depression valley around (-82, 34)
  const dCanyon = Math.hypot((x + 82) * 0.72, z - 34);
  if (dCanyon < 36) {
    const wall = Math.exp(-Math.pow((dCanyon - 23) / 6.5, 2)) * 6.5;
    const floor = -Math.exp(-Math.pow(dCanyon / 15, 2)) * 3.0;
    h += wall + floor;
  }

  // Massive Ice Crater around (-88, -68)
  const dBigCrater = Math.hypot(x + 88, z + 68);
  if (dBigCrater < 44) {
    const rim = Math.exp(-Math.pow((dBigCrater - 28) / 5.5, 2)) * 7.2;
    const bowl = -Math.exp(-Math.pow(dBigCrater / 18, 2)) * 5.8;
    h += rim + bowl;
  }

  // Frozen Mountain Range around (95, 22)
  const dMtn = Math.hypot(x - 95, z - 22);
  if (dMtn < 46) {
    const mount = Math.exp(-Math.pow(dMtn / 24, 2)) * 18.5;
    const ridge = Math.abs(Math.sin(x * 0.14) * Math.cos(z * 0.12)) * 3.2 * (1 - smoothstep(12, 40, dMtn));
    h += mount + ridge;
    // Flat summit overlook plateau
    h = lerp(h, 17.6, 1 - smoothstep(5, 11, dMtn));
  }

  // Mysterious Signal Zone plateau around (62, -96)
  const dSig = Math.hypot(x - 62, z + 96);
  h = lerp(h, 5.2, 1 - smoothstep(10, 26, dSig));

  // Encircling outer glacial mountain wall
  const dist = Math.hypot(x, z);
  if (dist > 160) {
    const rf = smoothstep(160, 205, dist);
    const ang = Math.atan2(z, x);
    h += rf * (Math.abs(Math.sin(ang * 9)) * 22 + Math.abs(Math.cos(ang * 15)) * 14 + 8);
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
    this.volume = 0.7;
    this.muted = false;
    this.initialized = false;
  }
  unlock() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      this.master.connect(this.ctx.destination);
      this.startAmbient();
      this.initialized = true;
    } catch {}
  }
  setVolume(v) {
    this.volume = clamp(v, 0, 1);
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
  }
  setMuted(m) {
    this.muted = Boolean(m);
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.04);
  }
  startAmbient() {
    const now = this.ctx.currentTime;
    const g = this.ctx.createGain();
    g.gain.value = 0.13;
    g.connect(this.master);
    const len = this.ctx.sampleRate * 3;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      data[i] = last * 2.1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 340;
    noise.connect(filt);
    filt.connect(g);
    noise.start(now);
    const osc = this.ctx.createOscillator();
    const og = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 54;
    og.gain.value = 0.2;
    osc.connect(og);
    og.connect(g);
    osc.start(now);
  }
  tone(freq, dur = 0.18, type = 'triangle', vol = 0.12, endFreq = null) {
    if (!this.initialized || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }
  playFootstep(running = false) {
    if (!this.initialized || this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const len = Math.floor(this.ctx.sampleRate * 0.06);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = running ? 1200 : 880;
    const gain = this.ctx.createGain();
    gain.gain.value = running ? 0.12 : 0.07;
    src.connect(filt);
    filt.connect(gain);
    gain.connect(this.master);
    src.start(now);
  }
  playInteract() { this.tone(520, 0.2, 'triangle', 0.12, 880); }
  playScanTick(p) { this.tone(340 + p * 520, 0.1, 'sine', 0.06); }
  playScanComplete() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, 0.35, 'triangle', 0.11), i * 75)); }
  playGateOpen() { this.tone(115, 1.0, 'sawtooth', 0.1, 68); }
  playTerminal() { [440, 660, 587, 880].forEach((f, i) => setTimeout(() => this.tone(f, 0.14, 'square', 0.06), i * 85)); }
  playDiscovery() { [587, 784, 987, 1174].forEach((f, i) => setTimeout(() => this.tone(f, 0.32, 'sine', 0.1), i * 90)); }
  playMissionComplete() { [261, 329, 392, 523, 659, 784].forEach((f, i) => setTimeout(() => this.tone(f, 1.2, 'sine', 0.1), i * 140)); }
}

// ---------------------------------------------------------------------------
// Customizable Controls Presets (V2.0 Preserved)
// ---------------------------------------------------------------------------
const CONTROL_LABELS = { joystick: 'Joystick', interact: 'Aksi (E)', jump: 'Lompat', sprint: 'Lari' };
const CONTROL_PRESETS = {
  default: {
    joystickSize: 108, sizes: { interact: 58, jump: 50, sprint: 50 }, opacity: 85, spacing: 14,
    joystickSensitivity: 1.0, cameraSensitivity: 1.0,
    positions: {
      portrait: { joystick: { x: 0.19, y: 0.84 }, interact: { x: 0.86, y: 0.72 }, jump: { x: 0.86, y: 0.86 }, sprint: { x: 0.68, y: 0.86 } },
      landscape: { joystick: { x: 0.13, y: 0.74 }, interact: { x: 0.89, y: 0.56 }, jump: { x: 0.89, y: 0.80 }, sprint: { x: 0.78, y: 0.80 } },
    },
  },
  compact: {
    joystickSize: 96, sizes: { interact: 54, jump: 46, sprint: 46 }, opacity: 75, spacing: 10,
    joystickSensitivity: 1.1, cameraSensitivity: 1.05,
    positions: {
      portrait: { joystick: { x: 0.17, y: 0.87 }, interact: { x: 0.88, y: 0.76 }, jump: { x: 0.88, y: 0.88 }, sprint: { x: 0.72, y: 0.88 } },
      landscape: { joystick: { x: 0.11, y: 0.78 }, interact: { x: 0.91, y: 0.60 }, jump: { x: 0.91, y: 0.82 }, sprint: { x: 0.82, y: 0.82 } },
    },
  },
  comfortable: {
    joystickSize: 115, sizes: { interact: 62, jump: 54, sprint: 54 }, opacity: 92, spacing: 20,
    joystickSensitivity: 0.95, cameraSensitivity: 0.95,
    positions: {
      portrait: { joystick: { x: 0.21, y: 0.82 }, interact: { x: 0.84, y: 0.68 }, jump: { x: 0.84, y: 0.84 }, sprint: { x: 0.64, y: 0.84 } },
      landscape: { joystick: { x: 0.14, y: 0.72 }, interact: { x: 0.88, y: 0.52 }, jump: { x: 0.88, y: 0.79 }, sprint: { x: 0.75, y: 0.79 } },
    },
  },
};

const defaultControlsConfig = () => ({ preset: 'default', hasCustom: false, customSnapshot: null, ...cloneObj(CONTROL_PRESETS.default) });

function mergeControls(saved) {
  const def = defaultControlsConfig();
  if (!saved || typeof saved !== 'object') return def;
  return {
    ...def, ...saved,
    sizes: { ...def.sizes, ...(saved.sizes || {}) },
    positions: {
      portrait: { ...def.positions.portrait, ...((saved.positions && saved.positions.portrait) || {}) },
      landscape: { ...def.positions.landscape, ...((saved.positions && saved.positions.landscape) || {}) },
    },
  };
}

// ---------------------------------------------------------------------------
// Save System V3.0 (With Seamless V2.0 -> V3.0 Migration)
// ---------------------------------------------------------------------------
const DEFAULT_SAVE = () => ({
  saveVersion: SAVE_VERSION,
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
  shipPos: { x: 0, y: 0, z: 6 },
  roverPos: { x: 11, z: 9, rot: -0.4 },
  roverEnergy: 100,
  roverDistance: 0,
  droneUsed: false,
  orbitalScanned: false,
  monolithScanned: false,
  summitReached: false,
  discoveredRegions: ['landing'],
  discoveries: [], // collectible IDs
  researchDb: [],  // { id, name, type, location, status, desc, data }
  waypoint: null,  // { name, x, z }
  settings: {
    quality: IS_MOBILE ? 'medium' : 'high',
    volume: 70,
    muted: false,
    volumetric: true,
    motionBlur: true,
    reflections: true,
    shadowQuality: IS_MOBILE ? 'low' : 'high',
    particleQuality: IS_MOBILE ? 'medium' : 'high',
    showFps: true,
  },
  survival: { oxygen: 100, temp: -162, energy: 100, radiation: 8, condition: 100 },
  resources: { samples: 6, components: 4, credits: 120 },
  upgrades: { helmet: 1, oxygenTank: 1, suit: 1, scanner: 1, flashlight: 1, comms: 1, research: 1, mobility: 1 },
  organismsFound: [],
  labAnalyzed: [],
  builtModules: [],
  npcTalked: [],
  subsurfaceVisited: [],
  currentZone: 'surface', // 'surface' | 'cavern' | 'ocean' | 'ancient' | 'deeplab'
  story: {
    episode: 1,
    completedEpisodes: [],
    audioLogs: [],
    dialoguesSeen: [],
    ending: null,
    postStory: false,
    eliasMet: false,
    subtitlesEnabled: true,
    textSize: 'md',
    dialogueSpeed: 1,
  },
  controls: defaultControlsConfig(),
});

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return DEFAULT_SAVE();
    const parsed = JSON.parse(raw);
    const def = DEFAULT_SAVE();
    // Preserve all V2.0 fields automatically during migration to V3.0
    const migrated = {
      ...def,
      ...parsed,
      saveVersion: SAVE_VERSION,
      scannedAnomalies: Array.isArray(parsed.scannedAnomalies) ? parsed.scannedAnomalies : [],
      discoveredRegions: Array.isArray(parsed.discoveredRegions) ? parsed.discoveredRegions : ['landing'],
      discoveries: Array.isArray(parsed.discoveries) ? parsed.discoveries : [],
      researchDb: Array.isArray(parsed.researchDb) ? parsed.researchDb : [],
      playerPos: parsed.playerPos && typeof parsed.playerPos.x === 'number' ? parsed.playerPos : def.playerPos,
      shipPos: parsed.shipPos && typeof parsed.shipPos.x === 'number' ? parsed.shipPos : def.shipPos,
      roverPos: parsed.roverPos && typeof parsed.roverPos.x === 'number' ? parsed.roverPos : def.roverPos,
      settings: { ...def.settings, ...(parsed.settings || {}) },
      survival: { ...def.survival, ...(parsed.survival || {}) },
      resources: { ...def.resources, ...(parsed.resources || {}) },
      upgrades: { ...def.upgrades, ...(parsed.upgrades || {}) },
      organismsFound: Array.isArray(parsed.organismsFound) ? parsed.organismsFound : [],
      labAnalyzed: Array.isArray(parsed.labAnalyzed) ? parsed.labAnalyzed : [],
      builtModules: Array.isArray(parsed.builtModules) ? parsed.builtModules : [],
      npcTalked: Array.isArray(parsed.npcTalked) ? parsed.npcTalked : [],
      subsurfaceVisited: Array.isArray(parsed.subsurfaceVisited) ? parsed.subsurfaceVisited : [],
      story: {
        ...def.story,
        ...(parsed.story || {}),
        completedEpisodes: Array.isArray(parsed.story?.completedEpisodes) ? parsed.story.completedEpisodes : [],
        audioLogs: Array.isArray(parsed.story?.audioLogs) ? parsed.story.audioLogs : [],
        dialoguesSeen: Array.isArray(parsed.story?.dialoguesSeen) ? parsed.story.dialoguesSeen : [],
      },
      controls: mergeControls(parsed.controls),
    };
    if (!migrated.discoveredRegions.includes('landing')) migrated.discoveredRegions.push('landing');
    return migrated;
  } catch {
    return DEFAULT_SAVE();
  }
}

function persistSave(data) {
  data.saveVersion = SAVE_VERSION;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch {}
}

// ---------------------------------------------------------------------------
// Main Game Bootstrap
// ---------------------------------------------------------------------------
async function initGame() {
  setLoading(16, 'Memuat Three.js r160...');
  let THREE;
  try {
    THREE = await import(THREE_CDN_URL);
  } catch (err) {
    console.error('Three.js load error:', err);
    showLoadError('Gagal memuat Three.js dari CDN jsDelivr. Periksa koneksi internet Anda lalu muat ulang halaman.');
    return;
  }

  setLoading(36, 'Membangun permukaan es & wilayah baru...');

  const sound = new SoundEngine();
  let saveData = loadSave();
  sound.setVolume(saveData.settings.volume / 100);
  sound.setMuted(saveData.settings.muted);

  // Top-level state
  let mode = 'menu'; // 'menu' | 'playing' | 'paused' | 'ending' | 'complete'
  let playMode = 'foot'; // 'foot' | 'cockpit' | 'flight' | 'orbit' | 'rover' | 'drone'
  let activeScanMode = 'ENVIRONMENT';
  let previousOverlayOrigin = 'menu';
  let endingTimer = 0;
  let lastFootstepPhase = 0;
  let messageTimer = null;
  let saveThrottle = 0;
  let weatherIdx = 0;
  let weatherTimer = 0;
  const WEATHERS = [
    { name: 'CERAH', fog: 0.0052, snowMul: 1.0, wind: 0.35 },
    { name: 'SALJU RINGAN', fog: 0.0078, snowMul: 1.9, wind: 1.1 },
    { name: 'BADAI ES', fog: 0.0115, snowMul: 3.1, wind: 2.5 },
  ];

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
  let flightUpHold = false;
  let flightDownHold = false;
  let flightBoostHold = false;
  let flightSlowHold = false;
  let droneUpHold = false;
  let droneDownHold = false;
  let roverHoodCam = false;
  let roverLightsOn = true;
  let shipEngineOn = false;
  let shipSpeed = 0;
  let shipAlt = 0;
  let shipHeading = Math.PI;
  let mapZoom = 1.0;

  // Player physics
  const playerPos = new THREE.Vector3(saveData.playerPos.x, getTerrainHeight(saveData.playerPos.x, saveData.playerPos.z), saveData.playerPos.z);
  const playerVel = new THREE.Vector3();
  let playerFacing = Math.PI;
  let isGrounded = true;
  let animTime = 0;

  // Rover & Drone positions
  const roverPos = new THREE.Vector3(saveData.roverPos.x, getTerrainHeight(saveData.roverPos.x, saveData.roverPos.z), saveData.roverPos.z);
  let roverRot = saveData.roverPos.rot || -0.4;
  let roverSpeed = 0;
  const dronePos = new THREE.Vector3(playerPos.x, playerPos.y + 3.5, playerPos.z);
  let droneBattery = 100;
  let droneReturning = false;

  // Scanner
  let activeInteractable = null;
  let scanningTarget = null;
  let scanProgress = 0;
  let scanTickTimer = 0;

  // -------------------------------------------------------------------------
  // Renderer & Two Scenes (Surface Scene + Orbital Scene)
  // -------------------------------------------------------------------------
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: !IS_MOBILE, powerPreference: 'high-performance' });
  } catch (err) {
    showLoadError('Perangkat ini tidak mendukung WebGL.');
    return;
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setSize(window.innerWidth, window.innerHeight);
  ui.container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x040b18);
  scene.fog = new THREE.FogExp2(0x091a30, 0.0052);

  const orbitScene = new THREE.Scene();
  orbitScene.background = new THREE.Color(0x02050d);

  // V3.5 Subsurface Scene (Ice Cavern, Underground Ocean, Ancient Structure, Deep Research Facility)
  const subScene = new THREE.Scene();
  subScene.background = new THREE.Color(0x031120);
  subScene.fog = new THREE.FogExp2(0x05223a, 0.018);

  const fpsCounter = new FPSCounter(ui.fpsCounter, 500);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) fpsCounter.reset();
    else fpsCounter.reset();
  });

  let activeSubZone = 'surface';
  let swimUpHold = false, swimDownHold = false;
  let activeCodexCat = 'ALL';
  const subPlayerPos = new THREE.Vector3(0, 2, 12);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.2, 680);

  // -------------------------------------------------------------------------
  // Procedural Textures
  // -------------------------------------------------------------------------
  function makeIceTex() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#c5e0f4'; ctx.fillRect(0, 0, 512, 512);
    const rand = seededRand(42);
    for (let i = 0; i < 120; i++) {
      const x = rand() * 512, y = rand() * 512, r = 20 + rand() * 75;
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, rand() > 0.45 ? 'rgba(240,250,255,0.34)' : 'rgba(105,160,200,0.24)');
      g.addColorStop(1, 'rgba(180,215,238,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    const bc = document.createElement('canvas'); bc.width = 512; bc.height = 512;
    const bctx = bc.getContext('2d');
    bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 42; i++) {
      let cx = rand() * 512, cy = rand() * 512, ang = rand() * Math.PI * 2;
      ctx.beginPath(); bctx.beginPath(); ctx.moveTo(cx, cy); bctx.moveTo(cx, cy);
      for (let s = 0; s < 8; s++) {
        cx += Math.cos(ang) * (16 + rand() * 24); cy += Math.sin(ang) * (16 + rand() * 24); ang += (rand() - 0.5) * 0.65;
        ctx.lineTo(cx, cy); bctx.lineTo(cx, cy);
      }
      ctx.strokeStyle = rand() > 0.35 ? 'rgba(72,118,158,0.35)' : 'rgba(155,92,68,0.22)'; ctx.lineWidth = 1.6; ctx.stroke();
      bctx.strokeStyle = 'rgba(30,30,30,0.6)'; bctx.lineWidth = 2.5; bctx.stroke();
    }
    const map = new THREE.CanvasTexture(c); map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(24, 24); map.colorSpace = THREE.SRGBColorSpace;
    const bumpMap = new THREE.CanvasTexture(bc); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(24, 24);
    return { map, bumpMap };
  }

  function makeMetalTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#bdd0de'; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = '#62798d'; ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, 248, 120); ctx.strokeRect(4, 132, 120, 120); ctx.strokeRect(132, 132, 120, 120);
    ctx.fillStyle = 'rgba(245,158,11,0.24)'; ctx.fillRect(8, 224, 240, 16);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  function makeJupiterTex() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const ctx = c.getContext('2d');
    const bands = ['#c8b39a','#a87d5b','#e3d1b7','#9b6745','#d5be9e','#7d5439','#e6d7c1','#c18e65','#926043','#d7c3a8','#b28562','#cbb79f'];
    const bh = 256 / bands.length;
    bands.forEach((col, i) => { ctx.fillStyle = col; ctx.fillRect(0, i * bh, 512, bh + 1); });
    const rand = seededRand(99);
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,244,224,0.22)' : 'rgba(110,62,34,0.22)';
      ctx.beginPath(); ctx.ellipse(rand() * 512, rand() * 256, 28 + rand() * 68, 2 + rand() * 6, 0, 0, Math.PI * 2); ctx.fill();
    }
    const grs = ctx.createRadialGradient(310, 156, 4, 310, 156, 36);
    grs.addColorStop(0, '#a8442a'); grs.addColorStop(0.55, '#c9653f'); grs.addColorStop(1, 'rgba(201,101,63,0)');
    ctx.fillStyle = grs; ctx.beginPath(); ctx.ellipse(310, 156, 40, 20, 0, 0, Math.PI * 2); ctx.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  function makeGlowTex(hex) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const col = new THREE.Color(hex);
    const r = Math.round(col.r * 255), g = Math.round(col.g * 255), b = Math.round(col.b * 255);
    const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    grad.addColorStop(0, `rgba(${r},${g},${b},1)`);
    grad.addColorStop(0.3, `rgba(${r},${g},${b},0.6)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }

  const iceTex = makeIceTex();
  const metalTex = makeMetalTex();

  // V3.1 PBR Roughness Map for Ice (wet glassy ice patches vs. matte frost vs. rough cracks)
  function makeIceRoughnessTex() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#5a5a5a'; // mid-gloss base ice
    ctx.fillRect(0, 0, 512, 512);
    const rand = seededRand(88);
    for (let i = 0; i < 95; i++) {
      const x = rand() * 512, y = rand() * 512, r = 18 + rand() * 72;
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      const smoothPatch = rand() > 0.45;
      g.addColorStop(0, smoothPatch ? 'rgba(24,24,24,0.75)' : 'rgba(195,195,195,0.65)');
      g.addColorStop(1, 'rgba(90,90,90,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(24, 24);
    return t;
  }
  const iceRoughnessMap = makeIceRoughnessTex();

  // V3.1 Procedural Scratched Metal Roughness Map (wear & tear)
  function makeMetalRoughnessTex() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#6e6e6e'; ctx.fillRect(0, 0, 256, 256);
    const rand = seededRand(303);
    for (let i = 0; i < 75; i++) {
      ctx.strokeStyle = rand() > 0.5 ? 'rgba(30,30,30,0.55)' : 'rgba(210,210,210,0.4)';
      ctx.lineWidth = 0.8 + rand() * 1.4;
      const x = rand() * 256, y = rand() * 256;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rand() - 0.5) * 44, y + (rand() - 0.5) * 44); ctx.stroke();
    }
    return new THREE.CanvasTexture(c);
  }
  const metalRoughnessMap = makeMetalRoughnessTex();

  // V3.1 Procedural Environment Reflection Map (PMREMGenerator) for PBR metals, visor & wet ice
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x061224);
  envScene.add(new THREE.Mesh(
    new THREE.SphereGeometry(20, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0x0b1f38, side: THREE.BackSide })
  ));
  const envSunDisc = new THREE.Mesh(new THREE.SphereGeometry(2.5, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff0d6 }));
  envSunDisc.position.set(12, 10, 8); envScene.add(envSunDisc);
  const envJupDisc = new THREE.Mesh(new THREE.SphereGeometry(6, 16, 12), new THREE.MeshBasicMaterial({ color: 0xc99368 }));
  envJupDisc.position.set(-8, 8, -12); envScene.add(envJupDisc);
  const envIceBounce = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ color: 0x7cb9e8, side: THREE.DoubleSide }));
  envIceBounce.rotation.x = Math.PI / 2; envIceBounce.position.y = -6; envScene.add(envIceBounce);
  const envMapTex = pmrem.fromScene(envScene, 0.04).texture;
  scene.environment = envMapTex;
  const jupiterTex = makeJupiterTex();
  const glowCyanTex = makeGlowTex(0x38bdf8);
  const glowGreenTex = makeGlowTex(0x34d399);
  const glowAmberTex = makeGlowTex(0xf59e0b);
  const glowVioletTex = makeGlowTex(0xa78bfa);

  const metalMat = new THREE.MeshStandardMaterial({ map: metalTex, roughnessMap: metalRoughnessMap, roughness: 0.48, metalness: 0.72, envMapIntensity: 1.15 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x223041, roughness: 0.55, metalness: 0.72 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.38, metalness: 0.3 });

  // -------------------------------------------------------------------------
  // Lights (Surface + Orbit Scenes)
  // -------------------------------------------------------------------------
  scene.add(new THREE.AmbientLight(0x4b6e94, 0.58));
  scene.add(new THREE.HemisphereLight(0x8ec5f0, 0x0b1f33, 0.65));
  const sunLight = new THREE.DirectionalLight(0xfff0dd, 1.85);
  sunLight.position.set(80, 95, 60);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  const shD = 120;
  sunLight.shadow.camera.left = -shD; sunLight.shadow.camera.right = shD;
  sunLight.shadow.camera.top = shD; sunLight.shadow.camera.bottom = -shD;
  sunLight.shadow.camera.near = 15; sunLight.shadow.camera.far = 300;
  scene.add(sunLight);
  const jupFill = new THREE.DirectionalLight(0x9bd1ff, 0.48);
  jupFill.position.set(-80, 50, -100);
  scene.add(jupFill);

  // Orbit Scene lighting & bodies
  orbitScene.add(new THREE.AmbientLight(0x284366, 0.45));
  const orbitSun = new THREE.DirectionalLight(0xfff4df, 2.3);
  orbitSun.position.set(140, 60, 120);
  orbitScene.add(orbitSun);

  const orbitEuropa = new THREE.Mesh(
    new THREE.SphereGeometry(26, 48, 36),
    new THREE.MeshStandardMaterial({ map: iceTex.map, bumpMap: iceTex.bumpMap, bumpScale: 0.35, roughness: 0.45, metalness: 0.1 })
  );
  orbitEuropa.position.set(0, -18, 0);
  orbitScene.add(orbitEuropa);

  const orbitAtmo = new THREE.Mesh(
    new THREE.SphereGeometry(27.2, 36, 28),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.14, side: THREE.BackSide })
  );
  orbitAtmo.position.copy(orbitEuropa.position);
  orbitScene.add(orbitAtmo);

  const orbitJupiter = new THREE.Mesh(
    new THREE.SphereGeometry(56, 48, 36),
    new THREE.MeshStandardMaterial({ map: jupiterTex, roughness: 0.9, emissive: 0x2e1b0f, emissiveIntensity: 0.25 })
  );
  orbitJupiter.position.set(-95, 36, -155);
  orbitScene.add(orbitJupiter);

  // Orbit Starfield
  function buildStarfield(targetScene, count = 1800, minR = 260) {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const rand = seededRand(777);
    for (let i = 0; i < count; i++) {
      const th = rand() * Math.PI * 2, ph = Math.acos(2 * rand() - 1), r = minR + rand() * 140;
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph);
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      const c = rand() > 0.7 ? new THREE.Color(0x9bd6ff) : rand() > 0.2 ? new THREE.Color(0xffffff) : new THREE.Color(0xffe1b8);
      cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    targetScene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 1.5, vertexColors: true, fog: false })));
  }
  buildStarfield(scene, IS_MOBILE ? 900 : 1800, 320);
  buildStarfield(orbitScene, IS_MOBILE ? 1000 : 2000, 220);

  // Surface Jupiter & Halo
  const skyJupiter = new THREE.Mesh(
    new THREE.SphereGeometry(72, 42, 30),
    new THREE.MeshStandardMaterial({ map: jupiterTex, roughness: 0.92, emissive: 0x3a2414, emissiveIntensity: 0.26, fog: false })
  );
  skyJupiter.position.set(-45, 92, -295);
  scene.add(skyJupiter);
  const skyJupHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTex(0xffcfa0), transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  skyJupHalo.position.copy(skyJupiter.position); skyJupHalo.scale.set(220, 220, 1);
  scene.add(skyJupHalo);

  // V3.1 Atmospheric Scattering Sky Dome (GLSL ShaderMaterial — authentic thin Europa sky!)
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(410, 32, 20),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uSunDir: { value: new THREE.Vector3(80, 95, 60).normalize() },
        uZenith: { value: new THREE.Color(0x02060f) },
        uHorizon: { value: new THREE.Color(0x112b4c) },
        uSunColor: { value: new THREE.Color(0xffe1b5) },
      },
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uSunDir;
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uSunColor;
        varying vec3 vDir;
        void main() {
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uZenith, pow(h, 0.42));
          float sunDot = max(dot(normalize(vDir), uSunDir), 0.0);
          col += uSunColor * pow(sunDot, 22.0) * 0.28;
          col += vec3(0.18, 0.42, 0.68) * pow(1.0 - h, 5.0) * 0.35;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  );
  scene.add(skyDome);

  // V3.1 Volumetric Ice Fog Banks & Cryovolcanic Vapor Plumes
  const volumetricGroup = new THREE.Group();
  const mistTex = makeGlowTex(0x93ccf2);
  const mistZones = [
    { x: -82, z: 34, s: 38, count: 6, h: 4.5 },  // Crystal Canyon mist
    { x: -88, z: -68, s: 44, count: 7, h: 3.5 }, // Massive Ice Crater vapor
    { x: 62, z: -96, s: 34, count: 5, h: 6.0 },  // Signal Zone haze
  ];
  const mistSprites = [];
  const mRand = seededRand(909);
  mistZones.forEach((mz) => {
    for (let i = 0; i < mz.count; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: mistTex, transparent: true, opacity: 0.14, depthWrite: false, blending: THREE.NormalBlending,
      }));
      const mx = mz.x + (mRand() - 0.5) * mz.s;
      const mzPos = mz.z + (mRand() - 0.5) * mz.s;
      sp.position.set(mx, getTerrainHeight(mx, mzPos) + mz.h + mRand() * 4, mzPos);
      const sz = 22 + mRand() * 18;
      sp.scale.set(sz, sz * 0.48, 1);
      volumetricGroup.add(sp);
      mistSprites.push({ sp, baseX: mx, phase: mRand() * 6.28, amp: 2.5 + mRand() * 3.0 });
    }
  });
  // Rising Cryovolcanic Vapor Plumes
  const plumeCoords = [[-78, -62], [-96, -74], [54, -92]];
  const plumes = [];
  plumeCoords.forEach(([px, pz], idx) => {
    const py = getTerrainHeight(px, pz);
    for (let k = 0; k < 5; k++) {
      const pSp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: mistTex, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending,
      }));
      pSp.position.set(px, py + k * 5.2, pz);
      volumetricGroup.add(pSp);
      plumes.push({ sp: pSp, baseY: py, px, pz, off: k * 0.2 + idx * 0.37 });
    }
  });
  scene.add(volumetricGroup);

  // -------------------------------------------------------------------------
  // Expanded Terrain Mesh (420x420)
  // -------------------------------------------------------------------------
  const terrainSegs = IS_MOBILE ? 84 : 128;
  const terrainGeo = new THREE.PlaneGeometry(420, 420, terrainSegs, terrainSegs);
  terrainGeo.rotateX(-Math.PI / 2);
  const pAttr = terrainGeo.attributes.position;
  const tCols = new Float32Array(pAttr.count * 3);
  const cLow = new THREE.Color(0x2d4e70), cMid = new THREE.Color(0x9ac6e4), cHigh = new THREE.Color(0xdff2ff), tmpC = new THREE.Color();
  for (let i = 0; i < pAttr.count; i++) {
    const x = pAttr.getX(i), z = pAttr.getZ(i), y = getTerrainHeight(x, z);
    pAttr.setY(i, y);
    const t = clamp((y + 5) / 22, 0, 1);
    tmpC.copy(t < 0.38 ? cLow.clone().lerp(cMid, t / 0.38) : cMid.clone().lerp(cHigh, (t - 0.38) / 0.62));
    tCols[i * 3] = tmpC.r; tCols[i * 3 + 1] = tmpC.g; tCols[i * 3 + 2] = tmpC.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(tCols, 3));
  terrainGeo.computeVertexNormals();
  const terrainMat = new THREE.MeshStandardMaterial({
    map: iceTex.map,
    bumpMap: iceTex.bumpMap,
    bumpScale: 0.55,
    roughnessMap: iceRoughnessMap,
    vertexColors: true,
    roughness: 0.44,
    metalness: 0.18,
    envMapIntensity: 0.95,
  });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.receiveShadow = true;
  scene.add(terrain);

  // Collision boxes
  const obstacleBoxes = [];
  const registerObstacle = (cx, cz, hw, hd, maxH = 12) => obstacleBoxes.push({ minX: cx - hw, maxX: cx + hw, minZ: cz - hd, maxZ: cz + hd, maxH, active: true });

  // Instanced rocks & crystals across expanded world
  function buildNaturalProps() {
    const rand = seededRand(2026);
    const rockCount = IS_MOBILE ? 90 : 160;
    const rockMesh = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0x5c758f, roughness: 0.8 }), rockCount);
    const dummy = new THREE.Object3D();
    let placed = 0;
    for (let i = 0; i < rockCount * 2 && placed < rockCount; i++) {
      const ang = rand() * Math.PI * 2, rad = 18 + rand() * 145;
      const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad;
      if (Math.hypot(x, z - 6) < 16 || Math.hypot(x, z + 46) < 18 || Math.hypot(x - 62, z + 96) < 15) continue;
      const s = 0.8 + rand() * 2.8;
      dummy.position.set(x, getTerrainHeight(x, z) + s * 0.35, z);
      dummy.rotation.set(rand() * 1.4, rand() * Math.PI, rand() * 0.8);
      dummy.scale.set(s, s * 0.72, s);
      dummy.updateMatrix();
      rockMesh.setMatrixAt(placed++, dummy.matrix);
    }
    rockMesh.count = placed; rockMesh.instanceMatrix.needsUpdate = true;
    scene.add(rockMesh);

    const crystalCount = IS_MOBILE ? 55 : 110;
    const cGeo = new THREE.OctahedronGeometry(0.9, 0); cGeo.scale(0.6, 2.5, 0.6);
    const cMat = new THREE.MeshPhysicalMaterial({ color: 0x9be2ff, emissive: 0x0ea5e9, emissiveIntensity: 0.65, roughness: 0.08, metalness: 0.1, clearcoat: 1.0, clearcoatRoughness: 0.08, transparent: true, opacity: 0.82, envMapIntensity: 1.5 });
    const cMesh = new THREE.InstancedMesh(cGeo, cMat, crystalCount);
    let cp = 0;
    for (let i = 0; i < crystalCount * 2 && cp < crystalCount; i++) {
      // Bias extra density inside Crystal Canyon!
      const inCanyon = rand() < 0.55;
      const x = inCanyon ? -82 + (rand() - 0.5) * 48 : (rand() - 0.5) * 280;
      const z = inCanyon ? 34 + (rand() - 0.5) * 48 : (rand() - 0.5) * 280;
      if (Math.hypot(x, z - 6) < 16 || Math.hypot(x, z + 46) < 18) continue;
      const s = inCanyon ? 1.1 + rand() * 2.8 : 0.7 + rand() * 1.5;
      dummy.position.set(x, getTerrainHeight(x, z) + s * 1.1, z);
      dummy.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI * 2, (rand() - 0.5) * 0.5);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      cMesh.setMatrixAt(cp++, dummy.matrix);
    }
    cMesh.count = cp; cMesh.instanceMatrix.needsUpdate = true;
    scene.add(cMesh);
    return { crystalMat: cMat };
  }
  const natureRefs = buildNaturalProps();

  setLoading(56, 'Membangun pesawat Astra-02, Rover, Drone & wilayah ekspansi...');

  // -------------------------------------------------------------------------
  // Region Structures: Crystal Canyon, Mountain Summit, Signal Zone Monoliths
  // -------------------------------------------------------------------------
  // Crystal Canyon Camp
  const canyonCamp = new THREE.Group();
  canyonCamp.position.set(-82, getTerrainHeight(-82, 34), 34);
  const giantCrystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(2.6, 0),
    new THREE.MeshStandardMaterial({ color: 0xc4b5fd, emissive: 0x7c3aed, emissiveIntensity: 0.9, roughness: 0.12 })
  );
  giantCrystal.scale.set(0.75, 2.8, 0.75); giantCrystal.position.set(5, 5.2, -4);
  canyonCamp.add(giantCrystal);
  const campPod = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.5, 2.0, 8), metalMat);
  campPod.position.set(-3, 1.0, 2); canyonCamp.add(campPod);
  scene.add(canyonCamp);

  // Frozen Mountain Range Summit Research Structure
  const summitX = 95, summitZ = 22, summitY = getTerrainHeight(summitX, summitZ);
  const summitGroup = new THREE.Group();
  summitGroup.position.set(summitX, summitY, summitZ);
  const sumBase = new THREE.Mesh(new THREE.BoxGeometry(7.2, 3.2, 5.6), metalMat);
  sumBase.position.y = 1.6; sumBase.castShadow = true; summitGroup.add(sumBase);
  const sumDome = new THREE.Mesh(new THREE.SphereGeometry(2.4, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, metalness: 0.6 }));
  sumDome.position.y = 3.2; summitGroup.add(sumDome);
  const sumBeacon = new THREE.PointLight(0xf59e0b, 2.8, 28);
  sumBeacon.position.y = 6.2; summitGroup.add(sumBeacon);
  scene.add(summitGroup);

  // Abandoned Research Outpost (Preserved V2.0 Facility + Hangar Bay)
  const facX = 0, facZ = -46, facY = getTerrainHeight(facX, facZ);
  const facGroup = new THREE.Group(); facGroup.position.set(facX, facY, facZ);
  const facFloor = new THREE.Mesh(new THREE.BoxGeometry(18, 0.5, 16), darkMetalMat); facFloor.position.y = 0.15; facFloor.receiveShadow = true; facGroup.add(facFloor);
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(18, 6.2, 0.9), metalMat); backWall.position.set(0, 3.2, -7.5); facGroup.add(backWall);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.9, 6.2, 16), metalMat); leftWall.position.set(-8.5, 3.2, 0); facGroup.add(leftWall);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.9, 6.2, 16), metalMat); rightWall.position.set(8.5, 3.2, 0); facGroup.add(rightWall);
  const frontLeft = new THREE.Mesh(new THREE.BoxGeometry(6.3, 6.2, 0.9), metalMat); frontLeft.position.set(-5.85, 3.2, 7.5); facGroup.add(frontLeft);
  const frontRight = new THREE.Mesh(new THREE.BoxGeometry(6.3, 6.2, 0.9), metalMat); frontRight.position.set(5.85, 3.2, 7.5); facGroup.add(frontRight);
  const roof = new THREE.Mesh(new THREE.SphereGeometry(9.6, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.48), new THREE.MeshStandardMaterial({ color: 0x3b5875, metalness: 0.6, roughness: 0.35, transparent: true, opacity: 0.85 }));
  roof.position.set(0, 5.6, 0); roof.scale.set(1.05, 0.48, 0.95); facGroup.add(roof);
  const doorMat = new THREE.MeshStandardMaterial({ color: 0x26384d, roughness: 0.45, metalness: 0.72 });
  const doorLeft = new THREE.Mesh(new THREE.BoxGeometry(2.75, 4.4, 0.55), doorMat); doorLeft.position.set(-1.38, 2.4, 7.5); facGroup.add(doorLeft);
  const doorRight = new THREE.Mesh(new THREE.BoxGeometry(2.75, 4.4, 0.55), doorMat); doorRight.position.set(1.38, 2.4, 7.5); facGroup.add(doorRight);
  const gateStatusMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const gateStatusBar = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.22, 0.2), gateStatusMat); gateStatusBar.position.set(0, 4.9, 8.15); facGroup.add(gateStatusBar);
  const panelPost = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.55, 0.5), darkMetalMat); panelPost.position.set(4.1, 0.95, 9.2); facGroup.add(panelPost);
  const panelScreenMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const panelScreen = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.36, 0.08), panelScreenMat); panelScreen.position.set(4.1, 1.38, 9.48); facGroup.add(panelScreen);
  const termBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.35, 1.2), darkMetalMat); termBase.position.set(0, 1.0, -3.2); facGroup.add(termBase);
  const termScreen = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.95, 0.14), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.9 })); termScreen.position.set(0, 1.95, -3.4); facGroup.add(termScreen);
  const holoGroup = new THREE.Group(); holoGroup.position.set(-4.2, 1.6, -1.8);
  const holoPed = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.8, 0.7, 12), darkMetalMat); holoPed.position.y = -0.95; holoGroup.add(holoPed);
  const holoCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 0), new THREE.MeshBasicMaterial({ color: 0x7dd3fc, wireframe: true })); holoGroup.add(holoCore);
  const holoRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.04, 8, 28), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); holoRing.rotation.x = Math.PI / 2; holoGroup.add(holoRing);
  facGroup.add(holoGroup);
  // Vehicle hangar annex
  const hangarRoof = new THREE.Mesh(new THREE.BoxGeometry(10, 0.5, 9), darkMetalMat); hangarRoof.position.set(14, 4.6, -2); facGroup.add(hangarRoof);
  const hangarP1 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 4.6, 0.7), darkMetalMat); hangarP1.position.set(18.5, 2.3, 2); facGroup.add(hangarP1);
  const hangarP2 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 4.6, 0.7), darkMetalMat); hangarP2.position.set(18.5, 2.3, -6); facGroup.add(hangarP2);
  scene.add(facGroup);
  registerObstacle(facX, facZ - 7.5, 9.2, 0.8, 7);
  registerObstacle(facX - 8.5, facZ, 0.8, 8.2, 7);
  registerObstacle(facX + 8.5, facZ, 0.8, 8.2, 7);
  registerObstacle(facX - 5.85, facZ + 7.5, 3.2, 0.8, 7);
  registerObstacle(facX + 5.85, facZ + 7.5, 3.2, 0.8, 7);
  const gateObstacle = { minX: facX - 2.9, maxX: facX + 2.9, minZ: facZ + 6.9, maxZ: facZ + 8.1, maxH: 5, active: true };
  obstacleBoxes.push(gateObstacle);

  // Mysterious Signal Zone: Signal Tower + Alien Monolith Arch
  const towerX = 62, towerZ = -96, towerY = getTerrainHeight(towerX, towerZ);
  const towerGroup = new THREE.Group(); towerGroup.position.set(towerX, towerY, towerZ);
  const towerBase = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 4.2, 1.1, 8), darkMetalMat); towerBase.position.y = 0.55; towerGroup.add(towerBase);
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.65, 18, 6), metalMat); spire.position.y = 9.5; towerGroup.add(spire);
  const towerRing1 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.16, 10, 32), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.75 })); towerRing1.position.y = 13; towerGroup.add(towerRing1);
  const towerRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.12, 10, 28), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.65 })); towerRing2.position.y = 15.6; towerGroup.add(towerRing2);
  const towerCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.2, 0), new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 0.95 })); towerCore.position.y = 18.8; towerGroup.add(towerCore);
  const towerLight = new THREE.PointLight(0x38bdf8, 3.5, 38); towerLight.position.y = 18.8; towerGroup.add(towerLight);
  const beamMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false });
  const towerBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.5, 220, 12, 1, true), beamMat); towerBeam.position.y = 128; towerGroup.add(towerBeam);
  // Alien Monolith Ring Arch
  const monolith = new THREE.Mesh(
    new THREE.TorusGeometry(6.5, 0.65, 8, 28, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0x1a2638, emissive: 0x3b82f6, emissiveIntensity: 0.4, metalness: 0.8, roughness: 0.25 })
  );
  monolith.position.set(-14, 0.5, 6); monolith.rotation.y = 0.5; towerGroup.add(monolith);
  const towerConsoleGlow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 0.08), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  towerConsoleGlow.position.set(-3.8, 1.25, 3.96); towerGroup.add(towerConsoleGlow);
  const tCon = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.5, 0.65), darkMetalMat); tCon.position.set(-3.8, 0.85, 3.6); towerGroup.add(tCon);
  scene.add(towerGroup);
  registerObstacle(towerX, towerZ, 2.2, 2.2, 20);

  // -------------------------------------------------------------------------
  // Interactive Spacecraft: ASTRA-02 (Interior + Flyable + Orbit Capable)
  // -------------------------------------------------------------------------
  const shipPos = new THREE.Vector3(saveData.shipPos.x, getTerrainHeight(saveData.shipPos.x, saveData.shipPos.z), saveData.shipPos.z);
  const shipGroup = new THREE.Group();
  shipGroup.position.copy(shipPos);

  const shipHull = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.2, 1.6, 8), metalMat); shipHull.position.y = 2.05; shipHull.castShadow = true; shipGroup.add(shipHull);
  const shipCabin = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 2.4, 1.9, 8), new THREE.MeshStandardMaterial({ color: 0xe6eff7, roughness: 0.36, metalness: 0.38 })); shipCabin.position.y = 3.7; shipCabin.castShadow = true; shipGroup.add(shipCabin);
  const shipVisor = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.72, 0.2), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.9, roughness: 0.1 })); shipVisor.position.set(0, 3.85, 2.02); shipGroup.add(shipVisor);
  const thrusterGlowMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.18 });
  const thrusterFlame = new THREE.Mesh(new THREE.ConeGeometry(0.95, 3.2, 12), thrusterGlowMat); thrusterFlame.rotation.x = Math.PI; thrusterFlame.position.y = -0.7; shipGroup.add(thrusterFlame);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 3.0, 8), darkMetalMat);
    leg.position.set(Math.cos(a) * 2.85, 1.15, Math.sin(a) * 2.85); leg.rotation.z = Math.cos(a) * 0.45; leg.rotation.x = -Math.sin(a) * 0.45; shipGroup.add(leg);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.2, 10), orangeMat); foot.position.set(Math.cos(a) * 3.55, 0.18, Math.sin(a) * 3.55); shipGroup.add(foot);
  }
  [-1, 1].forEach((side) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 1.5), new THREE.MeshStandardMaterial({ color: 0x0f2f57, metalness: 0.8, roughness: 0.18 }));
    wing.position.set(side * 4.4, 2.55, 0); wing.rotation.x = 0.22; shipGroup.add(wing);
    const navLight = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8), new THREE.MeshBasicMaterial({ color: side < 0 ? 0xef4444 : 0x22c55e }));
    navLight.position.set(side * 5.9, 2.6, 0); shipGroup.add(navLight);
  });
  const shipRamp = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.14, 3.3), darkMetalMat); shipRamp.position.set(0, 0.72, 3.6); shipRamp.rotation.x = 0.42; shipGroup.add(shipRamp);
  const shipBeacon = new THREE.PointLight(0x38bdf8, 2.6, 24); shipBeacon.position.set(0, 6.2, 0); shipGroup.add(shipBeacon);
  scene.add(shipGroup);

  // -------------------------------------------------------------------------
  // Interactive Europa Rover (6 Wheels, Suspension, Headlights, Scanner)
  // -------------------------------------------------------------------------
  const roverGroup = new THREE.Group();
  roverGroup.position.copy(roverPos);
  roverGroup.rotation.y = roverRot;
  const roverBody = new THREE.Group();
  roverGroup.add(roverBody);
  const rvChassis = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.65, 3.2), metalMat); rvChassis.position.y = 0.95; rvChassis.castShadow = true; roverBody.add(rvChassis);
  const rvCab = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.7, 1.5), new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.15, metalness: 0.85 })); rvCab.position.set(0, 1.52, 0.35); roverBody.add(rvCab);
  const rvSolar = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 1.15), new THREE.MeshStandardMaterial({ color: 0x0b2e59, metalness: 0.85 })); rvSolar.position.set(0, 1.35, -0.9); roverBody.add(rvSolar);
  const rvAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 1.3, 6), darkMetalMat); rvAnt.position.set(-0.7, 1.85, -1.2); roverBody.add(rvAnt);
  const rvHeadlight = new THREE.SpotLight(0xe6f6ff, 4.5, 42, 0.55, 0.5, 1.2);
  rvHeadlight.position.set(0, 1.25, 1.55); rvHeadlight.target.position.set(0, 0.4, 16);
  roverBody.add(rvHeadlight); roverBody.add(rvHeadlight.target);
  const roverWheels = [];
  [-1.12, 1.12].forEach((wx) => {
    [-1.15, 0, 1.15].forEach((wz) => {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.32, 12), new THREE.MeshStandardMaterial({ color: 0x1c2530, roughness: 0.85 }));
      wheel.rotation.z = Math.PI / 2; wheel.position.set(wx, 0.42, wz); wheel.castShadow = true;
      roverGroup.add(wheel); roverWheels.push(wheel);
    });
  });
  scene.add(roverGroup);

  // -------------------------------------------------------------------------
  // Interactive Research Drone
  // -------------------------------------------------------------------------
  const droneGroup = new THREE.Group();
  droneGroup.visible = false;
  const drCore = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), new THREE.MeshStandardMaterial({ color: 0xecf4fa, metalness: 0.5, roughness: 0.25 }));
  droneGroup.add(drCore);
  const drRing = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.05, 6, 20), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
  drRing.rotation.x = Math.PI / 2; droneGroup.add(drRing);
  const drLight = new THREE.PointLight(0x38bdf8, 2.2, 16); droneGroup.add(drLight);
  scene.add(droneGroup);

  // -------------------------------------------------------------------------
  // Anomalies (V2.0 Preserved) + Collectibles (V3.0 New)
  // -------------------------------------------------------------------------
  const ANOMALY_DEFS = [
    { id: 'anom_1', name: 'Anomali #1 — Punggung Kristal', x: -18, z: -6, type: 'ANOMALY', lore: 'Resonansi akustik 14 Hz terdeteksi menembus lapisan es.' },
    { id: 'anom_2', name: 'Anomali #2 — Kawah Beku Barat', x: -34, z: -18, type: 'ANOMALY', lore: 'Kadar garam laut Europa menunjukkan aktivitas hidrotermal.' },
    { id: 'anom_3', name: 'Anomali #3 — Ladang Es Selatan', x: 22, z: 10, type: 'ANOMALY', lore: 'Fragmen sinyal Astra-01 terpantul dari kristal organik.' },
    { id: 'anom_4', name: 'Anomali #4 — Retakan Utara', x: 24, z: -24, type: 'ANOMALY', lore: 'Pola pulsa teratur mengarah ke Mysterious Signal Zone.' },
    { id: 'anom_5', name: 'Anomali #5 — Ambang Fasilitas', x: -16, z: -42, type: 'ANOMALY', lore: 'Kode otorisasi pintu fasilitas berhasil diekstrak.' },
  ];

  const DISCOVERY_DEFS = [
    { id: 'disc_mineral_1', name: 'Kristal Ungu Langka', type: 'MINERAL', x: -78, z: 30, color: 0xa78bfa, tex: glowVioletTex, desc: 'Kristal berenergi tinggi ditemukan di dasar Crystal Canyon.' },
    { id: 'disc_log_1', name: 'Log Ekspedisi Astra-01 #A', type: 'STRUCTURE', x: -11, z: -50, color: 0xf59e0b, tex: glowAmberTex, desc: 'Catatan lapangan tentang persiapan keberangkatan menuju kawah barat.' },
    { id: 'disc_log_2', name: 'Komponen Satelit Rusak', type: 'STRUCTURE', x: -88, z: -68, color: 0xf59e0b, tex: glowAmberTex, desc: 'Pecahan modul relai dari misi terdahulu di dasar Massive Ice Crater.' },
    { id: 'disc_bio_1', name: 'Sampel Bioluminesens', type: 'LIFEFORM', x: -94, z: -56, color: 0x34d399, tex: glowGreenTex, desc: 'Jejak mikro-organisme bercahaya di rekahan es kawah besar.' },
    { id: 'disc_art_1', name: 'Artefak Resonansi Asing', type: 'ANOMALY', x: 48, z: -90, color: 0x38bdf8, tex: glowCyanTex, desc: 'Artefak metalik tak dikenal yang bergetar mengikuti frekuensi 14 Hz.' },
    { id: 'disc_summit_1', name: 'Rekam Puncak Gunung Es', type: 'ENVIRONMENT', x: 95, z: 22, color: 0xf59e0b, tex: glowAmberTex, desc: 'Data cuaca puncak Frozen Mountain Range dengan garis pandang jernih ke Jupiter.' },
  ];

  const anomalyMeshes = [];
  const discoveryMeshes = [];
  const interactables = [];

  ANOMALY_DEFS.forEach((def, i) => {
    const g = new THREE.Group(), y = getTerrainHeight(def.x, def.z);
    g.position.set(def.x, y, def.z);
    const coreMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0ea5e9, emissiveIntensity: 1.35 });
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 0), coreMat); core.position.y = 1.9; g.add(core);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.06, 8, 28), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); ring.position.y = 1.9; g.add(ring);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowCyanTex, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })); halo.position.y = 1.9; halo.scale.set(4.5, 4.5, 1); g.add(halo);
    const pillarMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false });
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.28, 16, 8, 1, true), pillarMat); pillar.position.y = 9.2; g.add(pillar);
    scene.add(g);
    anomalyMeshes.push({ id: def.id, core, ring, halo, coreMat, pillarMat, offset: i * 1.3 });
    interactables.push({
      id: def.id, type: 'anomaly', scanType: 'ANOMALY', title: def.name, actionLabel: 'Pindai Anomali',
      pos: new THREE.Vector3(def.x, y + 1.5, def.z), radius: 5.2, lore: def.lore,
      enabled: () => !saveData.scannedAnomalies.includes(def.id),
    });
  });

  DISCOVERY_DEFS.forEach((def, i) => {
    const g = new THREE.Group(), y = getTerrainHeight(def.x, def.z);
    g.position.set(def.x, y, def.z);
    const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 1), new THREE.MeshStandardMaterial({ color: def.color, emissive: def.color, emissiveIntensity: 0.9 }));
    mesh.position.y = 1.35; g.add(mesh);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: def.tex, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.position.y = 1.35; halo.scale.set(3.2, 3.2, 1); g.add(halo);
    scene.add(g);
    discoveryMeshes.push({ id: def.id, group: g, mesh, offset: i * 1.1 });
    interactables.push({
      id: def.id, type: 'discovery', scanType: def.type, title: def.name, actionLabel: 'Kumpulkan / Pindai',
      pos: new THREE.Vector3(def.x, y + 1.3, def.z), radius: 4.8, lore: def.desc,
      enabled: () => !saveData.discoveries.includes(def.id),
    });
  });

  // Core Interactive Landmarks
  interactables.push(
    { id: 'ship_cockpit', type: 'ship', title: 'Pesawat Astra-02', actionLabel: 'Masuk Kokpit / Terbang', pos: shipPos, radius: 5.8, enabled: () => playMode === 'foot' },
    { id: 'rover_enter', type: 'rover', title: 'Europa Rover', actionLabel: 'Kendarai Rover', pos: roverPos, radius: 4.8, enabled: () => playMode === 'foot' },
    { id: 'lander_beacon', type: 'beacon', title: 'Log Pendaratan Astra-02', actionLabel: 'Periksa Log', pos: new THREE.Vector3(shipPos.x, shipPos.y + 1.5, shipPos.z + 4.4), radius: 3.8, enabled: () => playMode === 'foot' },
    { id: 'facility_panel', type: 'panel', title: 'Panel Kontrol Outpost', actionLabel: 'Buka Gerbang Fasilitas', pos: new THREE.Vector3(facX + 4.1, facY + 1.4, facZ + 9.6), radius: 4.2, enabled: () => !saveData.facilityUnlocked && playMode === 'foot' },
    { id: 'research_terminal', type: 'terminal', title: 'Terminal Penelitian Astra-01', actionLabel: 'Akses Data Ekspedisi', pos: new THREE.Vector3(facX, facY + 1.6, facZ - 2.4), radius: 4.4, enabled: () => saveData.facilityUnlocked && playMode === 'foot' },
    { id: 'hologram_log', type: 'hologram', title: 'Pesan Holografik', actionLabel: 'Putar Rekaman', pos: new THREE.Vector3(facX - 4.2, facY + 1.6, facZ - 1.8), radius: 4.0, enabled: () => saveData.facilityUnlocked && playMode === 'foot' },
    { id: 'signal_tower', type: 'tower', title: 'Menara Komunikasi', actionLabel: 'Aktifkan Menara Sinyal', pos: new THREE.Vector3(towerX - 3.8, towerY + 1.5, towerZ + 3.8), radius: 5.4, enabled: () => !saveData.towerActivated && playMode === 'foot' }
  );

  // -------------------------------------------------------------------------
  // Snow Particle System (Dynamic Weather)
  // -------------------------------------------------------------------------
  // V3.1 GPU-Accelerated Shader Particle System (Snow, Ice Dust & Glittering Crystals)
  const snowCount = IS_MOBILE ? 520 : 1400;
  const snowGeo = new THREE.BufferGeometry();
  const snowPos = new Float32Array(snowCount * 3);
  const snowSeed = new Float32Array(snowCount);
  const sRand = seededRand(555);
  for (let i = 0; i < snowCount; i++) {
    snowPos[i * 3] = (sRand() - 0.5) * 200;
    snowPos[i * 3 + 1] = sRand() * 44;
    snowPos[i * 3 + 2] = (sRand() - 0.5) * 200;
    snowSeed[i] = sRand();
  }
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  snowGeo.setAttribute('aSeed', new THREE.BufferAttribute(snowSeed, 1));
  const gpuSnowUniforms = {
    uTime: { value: 0 },
    uWind: { value: 0.6 },
    uSpeed: { value: 1.0 },
    uOpacity: { value: 0.85 },
  };
  const snowMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: gpuSnowUniforms,
    vertexShader: `
      attribute float aSeed;
      uniform float uTime;
      uniform float uWind;
      uniform float uSpeed;
      varying float vTwinkle;
      void main() {
        vec3 p = position;
        float fall = (1.6 + aSeed * 2.8) * uSpeed;
        p.y = mod(p.y - uTime * fall, 44.0) - 2.0;
        p.x = mod(p.x + uTime * (uWind * (0.6 + aSeed)) + 100.0, 200.0) - 100.0;
        p.z += sin(uTime * (0.4 + aSeed) + aSeed * 6.28) * 1.4;
        vTwinkle = 0.45 + 0.55 * sin(uTime * (2.0 + aSeed * 3.0) + aSeed * 12.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp((16.0 + aSeed * 26.0) / -mv.z, 1.5, 6.5);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform float uOpacity;
      varying float vTwinkle;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float alpha = pow(1.0 - d * 2.0, 1.8) * vTwinkle * uOpacity;
        gl_FragColor = vec4(0.84, 0.95, 1.0, alpha);
      }
    `,
  });
  const snowParticles = new THREE.Points(snowGeo, snowMat);
  snowParticles.frustumCulled = false;
  scene.add(snowParticles);

  // -------------------------------------------------------------------------
  // Articulated Astronaut Character (V2.0 Preserved)
  // -------------------------------------------------------------------------
  // =========================================================================
  // V3.5.1 3D MODEL DETAIL OVERHAUL (Multi-Part Procedural PBR Geometry)
  // =========================================================================
  function buildAstronaut() {
    const root = new THREE.Group();
    const suitWhite = new THREE.MeshStandardMaterial({ color: 0xeaf2f8, roughness: 0.42, metalness: 0.14 });
    const suitTrim = new THREE.MeshStandardMaterial({ color: 0x1b2938, roughness: 0.56, metalness: 0.34 });
    const jointMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.65, metalness: 0.25 });
    const metalRing = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.28, metalness: 0.78 });
    const glowCyan = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const glowGreen = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const body = new THREE.Group(); root.add(body);

    // Contoured torso shell + chest control module + emblem + straps
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.29, 0.78, 14), suitWhite);
    torso.scale.set(1.04, 1, 0.68); torso.position.y = 1.28; torso.castShadow = true; body.add(torso);
    const chestPlate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.34, 0.16), suitTrim);
    chestPlate.position.set(0, 1.36, 0.21); body.add(chestPlate);
    const chestScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.13), glowCyan);
    chestScreen.position.set(-0.05, 1.38, 0.295); body.add(chestScreen);
    const ledA = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), glowGreen);
    ledA.position.set(0.13, 1.41, 0.295); body.add(ledA);
    const ledB = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), orangeMat);
    ledB.position.set(0.13, 1.33, 0.295); body.add(ledB);
    // Emblem & shoulder straps
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.32, 0.13, 14), orangeMat);
    belt.scale.set(1.05, 1, 0.72); belt.position.y = 0.89; body.add(belt);
    [-0.22, 0.22].forEach((px) => {
      const pouch = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, 0.12), suitTrim);
      pouch.position.set(px, 0.88, 0.18); body.add(pouch);
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.56, 0.05), suitTrim);
      strap.position.set(px * 0.85, 1.38, 0.19); body.add(strap);
    });
    // Shoulder pauldrons
    [-0.4, 0.4].forEach((sx) => {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), suitWhite);
      p.scale.set(1, 0.8, 1); p.position.set(sx, 1.58, 0); p.castShadow = true; body.add(p);
      const collarRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 8, 16), metalRing);
      collarRing.rotation.y = Math.PI / 2; collarRing.position.set(sx * 1.08, 1.54, 0); body.add(collarRing);
    });

    // Detailed Oxygen Backpack (shell + twin tanks + valves + hoses + radiator fins)
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.68, 0.24), suitTrim);
    pack.position.set(0, 1.34, -0.28); pack.castShadow = true; body.add(pack);
    const packCap = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.26), suitWhite);
    packCap.position.set(0, 1.66, -0.28); body.add(packCap);
    [-0.14, 0.14].forEach((ox) => {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.62, 14), suitWhite);
      tank.position.set(ox, 1.34, -0.39); body.add(tank);
      const capTop = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 8), orangeMat);
      capTop.position.set(ox, 1.65, -0.39); body.add(capTop);
      const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.08, 8), metalRing);
      valve.position.set(ox, 1.76, -0.39); body.add(valve);
      const hose = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 6), jointMat);
      hose.position.set(ox * 1.45, 1.58, -0.14); hose.rotation.x = 0.72; body.add(hose);
    });
    const o2Bar = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.03), glowCyan);
    o2Bar.position.set(0, 1.12, -0.49); body.add(o2Bar);
    const antStem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.56, 6), metalRing);
    antStem.position.set(0.24, 1.96, -0.3); body.add(antStem);
    const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), glowGreen);
    antTip.position.set(0.24, 2.25, -0.3); body.add(antTip);

    // Anatomical Helmet with collar locking ring, visor, side latches, lamp
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 10, 20), metalRing);
    collar.rotation.x = Math.PI / 2; collar.position.y = 1.72; body.add(collar);
    const head = new THREE.Group(); head.position.y = 1.98; body.add(head);
    const helm = new THREE.Mesh(new THREE.SphereGeometry(0.295, 22, 18), suitWhite);
    helm.scale.set(0.98, 1.04, 1.02); helm.castShadow = true; head.add(helm);
    const visor = new THREE.Mesh(
      new THREE.SphereGeometry(0.262, 20, 16, -1.18, 2.36, 0.68, 1.65),
      new THREE.MeshPhysicalMaterial({ color: 0x0f3b66, roughness: 0.04, metalness: 0.94, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.8 })
    );
    visor.position.set(0, 0.01, 0.065); visor.rotation.y = Math.PI / 2; head.add(visor);
    [-0.29, 0.29].forEach((lx) => {
      const latch = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.12), suitTrim);
      latch.position.set(lx, 0, 0.02); head.add(latch);
    });
    const lampHousing = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.07, 0.1), suitTrim);
    lampHousing.position.set(0, 0.24, 0.21); head.add(lampHousing);
    const lampLens = new THREE.Mesh(new THREE.CircleGeometry(0.032, 10), new THREE.MeshBasicMaterial({ color: 0xdff6ff }));
    lampLens.position.set(0, 0.24, 0.265); head.add(lampLens);
    head.add(new THREE.PointLight(0x9bdfff, 1.35, 11));

    // Articulated Arms (upper + elbow ring + forearm + glove + scanner tool on right)
    function mkArm(s) {
      const sh = new THREE.Group(); sh.position.set(s * 0.44, 1.54, 0);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.34, 10), suitWhite);
      upper.position.y = -0.17; upper.castShadow = true; sh.add(upper);
      const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.088, 10, 8), jointMat);
      elbow.position.y = -0.35; sh.add(elbow);
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.072, 0.32, 10), suitWhite);
      fore.position.y = -0.52; fore.castShadow = true; sh.add(fore);
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.018, 8, 12), metalRing);
      cuff.rotation.x = Math.PI / 2; cuff.position.y = -0.68; sh.add(cuff);
      const glove = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.12), suitTrim);
      glove.position.set(0, -0.76, 0.02); sh.add(glove);
      if (s === 1) {
        const scannerBody = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.22), suitTrim);
        scannerBody.position.set(0, -0.76, 0.16); sh.add(scannerBody);
        const scannerOptic = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.04, 8), glowCyan);
        scannerOptic.rotation.x = Math.PI / 2; scannerOptic.position.set(0, -0.76, 0.28); sh.add(scannerOptic);
      }
      body.add(sh); return sh;
    }
    // Articulated Legs (thigh + knee pad + shin + treaded space boot)
    function mkLeg(s) {
      const hip = new THREE.Group(); hip.position.set(s * 0.19, 0.84, 0);
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.10, 0.36, 10), suitWhite);
      thigh.position.y = -0.18; thigh.castShadow = true; hip.add(thigh);
      const knee = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.14), jointMat);
      knee.position.set(0, -0.37, 0.04); hip.add(knee);
      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.09, 0.32, 10), suitWhite);
      shin.position.y = -0.54; shin.castShadow = true; hip.add(shin);
      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.36), suitTrim);
      boot.position.set(0, -0.74, 0.06); boot.castShadow = true; hip.add(boot);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.38), metalRing);
      sole.position.set(0, -0.82, 0.06); hip.add(sole);
      root.add(hip); return hip;
    }
    return { root, bodyPivot: body, head, leftArm: mkArm(-1), rightArm: mkArm(1), leftLeg: mkLeg(-1), rightLeg: mkLeg(1) };
  }
  const player = buildAstronaut();
  const contactShadowTex = makeGlowTex(0x000000);
  const playerShadowDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(1.85, 1.85),
    new THREE.MeshBasicMaterial({ map: contactShadowTex, transparent: true, opacity: 0.55, depthWrite: false })
  );
  playerShadowDisc.rotation.x = -Math.PI / 2;
  playerShadowDisc.position.y = 0.04;
  player.root.add(playerShadowDisc);
  player.root.position.copy(playerPos);
  scene.add(player.root);

  // -------------------------------------------------------------------------
  // V3.5.1 Subsurface Europa World (Detailed Ice Cavern, Ocean, Ancient, Deep Lab)
  // -------------------------------------------------------------------------
  subScene.add(new THREE.AmbientLight(0x1f5f8b, 0.9));
  const subPoint1 = new THREE.PointLight(0x38bdf8, 4.2, 85); subPoint1.position.set(0, 14, 0); subScene.add(subPoint1);
  const subPoint2 = new THREE.PointLight(0x34d399, 3.6, 75); subPoint2.position.set(-22, 6, -24); subScene.add(subPoint2);

  const subFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(160, 160, 28, 28),
    new THREE.MeshStandardMaterial({ color: 0x133856, roughness: 0.32, metalness: 0.22 })
  );
  subFloor.rotation.x = -Math.PI / 2; subScene.add(subFloor);

  // Varied multi-layered ice stalactites & crystal pillars
  for (let i = 0; i < 20; i++) {
    const ang = (i / 20) * Math.PI * 2;
    const rad = 26 + (i % 3) * 11;
    const st = new THREE.Group();
    const h = 12 + (i % 4) * 3.5;
    const main = new THREE.Mesh(
      new THREE.ConeGeometry(2.1, h, 6 + (i % 3)),
      new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, roughness: 0.12, transparent: true, opacity: 0.84, clearcoat: 1 })
    );
    main.rotation.z = Math.PI; st.add(main);
    const shard = new THREE.Mesh(
      new THREE.ConeGeometry(0.9, h * 0.55, 5),
      new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, roughness: 0.1, transparent: true, opacity: 0.72 })
    );
    shard.position.set(1.2, 1.5, 0.6); shard.rotation.set(0.2, 0.4, Math.PI - 0.22); st.add(shard);
    st.position.set(Math.cos(ang) * rad, 18, Math.sin(ang) * rad);
    subScene.add(st);
  }

  const waterSurface = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 140),
    new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.28, roughness: 0.08, side: THREE.DoubleSide })
  );
  waterSurface.rotation.x = -Math.PI / 2; waterSurface.position.y = 14.5;
  subScene.add(waterSurface);

  // Detailed Ancient Structure (beveled rune monoliths + nexus crystal + double ring)
  const ancientGroup = new THREE.Group(); ancientGroup.position.set(22, 0, -24);
  const ancientBase = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 9.2, 0.9, 8), new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.55 }));
  ancientBase.position.y = 0.45; ancientGroup.add(ancientBase);
  for (let p = 0; p < 6; p++) {
    const a = (p / 6) * Math.PI * 2;
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.35, 12.5, 6), new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: 0x1d4ed8, emissiveIntensity: 0.35, roughness: 0.35, metalness: 0.5 }));
    pil.position.set(Math.cos(a) * 6.8, 6.4, Math.sin(a) * 6.8);
    ancientGroup.add(pil);
    const band = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.1, 6, 6), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    band.rotation.x = Math.PI / 2; band.position.set(Math.cos(a) * 6.8, 4.5 + (p % 2) * 3.2, Math.sin(a) * 6.8);
    ancientGroup.add(band);
  }
  const ancientRing = new THREE.Mesh(new THREE.TorusGeometry(5.5, 0.32, 12, 36), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  ancientRing.position.y = 6.8; ancientGroup.add(ancientRing);
  const ancientRing2 = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.18, 10, 28), new THREE.MeshBasicMaterial({ color: 0xf472b6 }));
  ancientRing2.position.y = 6.8; ancientRing2.rotation.x = Math.PI / 3; ancientGroup.add(ancientRing2);
  const nexusCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(1.6, 0), new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 1.1, roughness: 0.08, clearcoat: 1 }));
  nexusCrystal.position.y = 6.8; ancientGroup.add(nexusCrystal);
  subScene.add(ancientGroup);

  // Detailed Deep Research Facility + Dr. Elias Vale Shelter Pod
  const deepLab = new THREE.Group(); deepLab.position.set(-22, 0, 18);
  const dlBase = new THREE.Mesh(new THREE.BoxGeometry(12, 0.55, 10), darkMetalMat); dlBase.position.y = 0.275; deepLab.add(dlBase);
  // Angled multi-monitor computer console
  const desk = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.9, 1.3), new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.4 }));
  desk.position.set(0, 1.0, -2.5); deepLab.add(desk);
  [-1.05, 0, 1.05].forEach((mx) => {
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.65, 0.08), darkMetalMat);
    bezel.position.set(mx, 1.75, -2.65); bezel.rotation.x = -0.18; deepLab.add(bezel);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.52), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    scr.position.set(mx, 1.75, -2.6); scr.rotation.x = -0.18; deepLab.add(scr);
  });
  // Server racks
  [-4.4, 4.4].forEach((rx) => {
    const rack = new THREE.Mesh(new THREE.BoxGeometry(1.4, 3.2, 1.2), darkMetalMat);
    rack.position.set(rx, 2.1, -3.2); deepLab.add(rack);
    const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.6, 0.06), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
    ledStrip.position.set(rx - 0.35, 2.1, -2.58); deepLab.add(ledStrip);
  });
  // Shelter glass dome for Dr. Elias Vale
  const shelterRim = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.22, 10, 24), metalMat);
  shelterRim.rotation.x = Math.PI / 2; shelterRim.position.set(0, 0.56, 1.8); deepLab.add(shelterRim);
  const shelterGlass = new THREE.Mesh(new THREE.SphereGeometry(2.55, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), new THREE.MeshPhysicalMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.22, roughness: 0.05 }));
  shelterGlass.position.set(0, 0.56, 1.8); deepLab.add(shelterGlass);
  subScene.add(deepLab);

  // 5 Unique Detailed Alien Organisms
  const ORGANISM_DEFS = [
    { id: 'org_bio', name: 'Bioluminescent Organism', habitat: 'Underground Ocean', color: 0x34d399, x: -6, y: 5.5, z: -12, desc: 'Organisme mengapung semi-transparan dengan organ bercahaya & tentakel lembut yang merespons frekuensi sinyal.' },
    { id: 'org_aqua', name: 'Aquatic Organism', habitat: 'Underground Ocean', color: 0x38bdf8, x: 10, y: 7.5, z: -6, desc: 'Makhluk air hidrodinamis mirip pari es dengan sirip lebar & sensor bioluminesens.' },
    { id: 'org_crys', name: 'Crystal-Associated Organism', habitat: 'Ice Cavern', color: 0xa78bfa, x: -16, y: 2.4, z: -18, desc: 'Koloni mineral-biologis yang tumbuh bersama struktur kristal bercahaya.' },
    { id: 'org_micro', name: 'Microscopic Lifeform', habitat: 'Deep Hydrothermal Vent', color: 0xfacc15, x: 2, y: 2.5, z: -26, desc: 'Koloni spora mikroskopis bercahaya dengan pola orbit sinkron.' },
    { id: 'org_unk', name: 'Unknown Organism', habitat: 'Ancient Structure', color: 0xf472b6, x: 22, y: 6.8, z: -24, desc: 'Entitas geometris misterius yang beresonansi pada frekuensi 14 Hz.' },
  ];
  const orgMeshes = [];
  function buildDetailedOrganism(o, i) {
    const g = new THREE.Group(); g.position.set(o.x, o.y, o.z);
    const glowMat = new THREE.MeshStandardMaterial({ color: o.color, emissive: o.color, emissiveIntensity: 0.95, roughness: 0.2 });
    const shellMat = new THREE.MeshPhysicalMaterial({ color: o.color, transparent: true, opacity: 0.45, roughness: 0.1, clearcoat: 1 });
    let body = new THREE.Group();
    if (i === 0) {
      // Bioluminescent jellyfish bell + inner core + 6 tentacles
      const bell = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), shellMat);
      body.add(bell);
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), glowMat);
      core.position.y = 0.22; body.add(core);
      for (let t = 0; t < 6; t++) {
        const a = (t / 6) * Math.PI * 2;
        const tent = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.015, 1.5, 6), glowMat);
        tent.position.set(Math.cos(a) * 0.45, -0.75, Math.sin(a) * 0.45);
        body.add(tent);
      }
    } else if (i === 1) {
      // Hydrodynamic aquatic manta-like organism
      const hull = new THREE.Mesh(new THREE.ConeGeometry(0.85, 2.4, 8), glowMat);
      hull.rotation.x = Math.PI / 2; hull.scale.set(1.1, 1, 0.35); body.add(hull);
      [-1, 1].forEach((s) => {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.9), shellMat);
        fin.position.set(s * 1.1, 0, -0.2); fin.rotation.y = s * 0.35; body.add(fin);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        eye.position.set(s * 0.32, 0.14, 0.82); body.add(eye);
      });
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.02, 1.7, 6), glowMat);
      tail.rotation.x = Math.PI / 2; tail.position.z = -1.6; body.add(tail);
    } else if (i === 2) {
      // Crystal-associated mineral-bio cluster
      const sac = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 1), shellMat);
      body.add(sac);
      for (let c = 0; c < 6; c++) {
        const a = (c / 6) * Math.PI * 2;
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.45, 5), glowMat);
        spire.position.set(Math.cos(a) * 0.65, 0.35, Math.sin(a) * 0.65);
        spire.rotation.set(Math.sin(a) * 0.55, a, -Math.cos(a) * 0.55);
        body.add(spire);
      }
    } else if (i === 3) {
      // Microscopic colony ring + spores
      const hub = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), glowMat);
      body.add(hub);
      for (let s = 0; s < 10; s++) {
        const a = (s / 10) * Math.PI * 2;
        const spore = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), glowMat);
        spore.position.set(Math.cos(a) * 0.95, Math.sin(a * 2) * 0.25, Math.sin(a) * 0.95);
        body.add(spore);
      }
    } else {
      // Unknown resonant lattice entity
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 0), glowMat);
      body.add(core);
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.08, 8, 28), shellMat);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.06, 8, 28), glowMat);
      r2.rotation.x = Math.PI / 2;
      body.add(r1, r2);
    }
    g.add(body);
    g.add(new THREE.PointLight(o.color, 1.9, 13));
    subScene.add(g);
    orgMeshes.push({ def: o, group: g, body, offset: i * 1.4 });
  }
  ORGANISM_DEFS.forEach((o, i) => buildDetailedOrganism(o, i));

  // =========================================================================
  // V3.5.1 STORY CHARACTERS & UNIQUE DETAILED 3D NPC RIGS
  // =========================================================================
  const STORY_CHARACTERS = [
    { id: 'npc_mara', name: 'Dr. Mara Voss', role: 'Chief Scientist', color: 0x38bdf8, skin: 0xf1c27d, hair: 0x1e293b, tool: 'tablet', bio: 'Pemimpin penelitian Europa. Cerdas, tegas, tenang, dan berhati-hati antara keselamatan tim dan pencarian kebenaran.', x: -5, z: -38, text: 'Selamat datang di Europa, Specialist. Tetap waspada — sinyal 14 Hz baru saja memancar kembali dari menara komunikasi lama.' },
    { id: 'npc_tomas', name: 'Tomas Rhee', role: 'Chief Engineer', color: 0xf59e0b, skin: 0xe0ac69, hair: 0x111827, tool: 'wrench', bio: 'Ahli mesin, generator, kendaraan, dan energi. Praktis, sedikit humoris, dan selalu punya kunci inggris cadangan.', x: 7, z: -38, text: 'Generator menara tua itu rewel lagi. Kalau oksigen atau daya suit turun, mampir ke pesawat atau bangun generator baru.' },
    { id: 'npc_sanaa', name: 'Dr. Sanaa Okafor', role: 'Astrobiologist', color: 0x34d399, skin: 0x8d5524, hair: 0x0f172a, tool: 'sample', bio: 'Meneliti organisme asing. Sangat ingin tahu, teliti, dan peduli pada keberlangsungan ekosistem bawah es.', x: -11, z: -42, text: 'Aku yakin sinyal ini bukan gangguan mesin. Organisme di Underground Ocean saling berkomunikasi melalui jaringan kristal!' },
    { id: 'npc_ilya', name: 'Dr. Ilya Petrov', role: 'Geologist', color: 0xa78bfa, skin: 0xf3d5b5, hair: 0x64748b, tool: 'drill', bio: 'Ahli geologi es dan struktur bawah permukaan. Pendiam, logis, kritis, dan hanya percaya bukti lapangan.', x: 14, z: 3, text: 'Struktur kristal di Ice Cavern tidak mungkin terbentuk secara alami. Cek pola geometrisnya dengan scanner.' },
    { id: 'npc_jun', name: 'Jun Park', role: 'Communications Officer', color: 0xf472b6, skin: 0xf1c27d, hair: 0x0f172a, tool: 'radio', bio: 'Pengelola komunikasi dan analis sinyal. Cepat membaca anomali frekuensi dan menjadi penghubung antar wilayah.', x: -7, z: 4, text: 'Sinyal berasal dari bawah permukaan es — bukan luar angkasa. Aku menangkap rekaman terakhir dari Dr. Elias Vale!' },
    { id: 'npc_elias', name: 'Dr. Elias Vale', role: 'EUROPA-01 Leader', color: 0xfbbf24, skin: 0xe6be8a, hair: 0x475569, tool: 'beacon', bio: 'Pemimpin ekspedisi EUROPA-01 yang hilang. Bertahan hidup di shelter bawah laut demi menjaga penstabil jaringan kristal.', x: -22, z: 19.8, subZone: 'deeplab', text: 'Whatever is beneath the ice, it knows we\'re here... Ia tidak menyerang kita. Jaringan itu sedang meminta bantuan.' },
  ];
  const NPC_DEFS = STORY_CHARACTERS;
  const npcMeshes = [];

  function buildDetailedNpc(n, i, parentScene, posY) {
    const g = new THREE.Group();
    g.position.set(n.x, posY, n.z);
    const suitMat = new THREE.MeshStandardMaterial({ color: n.color, roughness: 0.42, metalness: 0.18 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.28 });
    const skinMat = new THREE.MeshStandardMaterial({ color: n.skin, roughness: 0.68 });
    const hairMat = new THREE.MeshStandardMaterial({ color: n.hair, roughness: 0.85 });
    const isElias = n.id === 'npc_elias';
    const scaleH = n.id === 'npc_ilya' ? 1.06 : n.id === 'npc_jun' ? 0.94 : n.id === 'npc_sanaa' ? 0.98 : 1.0;
    g.scale.setScalar(scaleH);

    // Legs & boots
    [-0.14, 0.14].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.72, 10), darkMat);
      leg.position.set(lx, 0.42, 0); g.add(leg);
      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.26), darkMat);
      boot.position.set(lx, 0.06, 0.04); g.add(boot);
    });
    // Torso jacket + trim + patch (Elias gets weathered pack & beacon)
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.76, 12), suitMat);
    torso.scale.set(1.08, 1, 0.7); torso.position.y = 1.12; torso.castShadow = true; g.add(torso);
    const vest = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.12), darkMat);
    vest.position.set(0, 1.18, 0.17); g.add(vest);
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.46, 0.18), isElias ? new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 }) : darkMat);
    pack.position.set(0, 1.16, -0.2); g.add(pack);

    // Head, face, eyes & distinct hairstyle/headset
    const head = new THREE.Group(); head.position.y = 1.74; g.add(head);
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 14), skinMat);
    head.add(face);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat);
    hair.position.y = 0.03; head.add(hair);
    [-0.07, 0.07].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), new THREE.MeshBasicMaterial({ color: 0x0f172a }));
      eye.position.set(ex, 0.02, 0.19); head.add(eye);
    });
    if (n.tool === 'radio') {
      const hs = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.02, 6, 16, Math.PI), darkMat);
      hs.position.y = 0.02; head.add(hs);
      const mic = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.24, 6), new THREE.MeshBasicMaterial({ color: 0xf472b6 }));
      mic.position.set(0.22, 0.14, 0.06); head.add(mic);
    }

    // Articulated Arms + Unique Role Tool
    const leftArm = new THREE.Group(); leftArm.position.set(-0.33, 1.4, 0);
    const lMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.065, 0.58, 8), suitMat); lMesh.position.y = -0.28; leftArm.add(lMesh);
    g.add(leftArm);

    const rightArm = new THREE.Group(); rightArm.position.set(0.33, 1.4, 0);
    const rMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.065, 0.58, 8), suitMat); rMesh.position.y = -0.28; rightArm.add(rMesh);
    if (n.tool === 'tablet') {
      const tab = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.03), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      tab.position.set(0, -0.52, 0.12); rightArm.add(tab);
    } else if (n.tool === 'wrench') {
      const wr = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.05), metalMat);
      wr.position.set(0, -0.55, 0.1); wr.rotation.x = 0.6; rightArm.add(wr);
    } else if (n.tool === 'sample') {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.28, 10), new THREE.MeshBasicMaterial({ color: 0x34d399 }));
      tube.position.set(0, -0.52, 0.1); rightArm.add(tube);
    } else if (n.tool === 'drill') {
      const dr = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.34, 8), metalMat);
      dr.position.set(0, -0.56, 0.12); dr.rotation.x = Math.PI / 2; rightArm.add(dr);
    } else if (n.tool === 'beacon') {
      const bc = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
      bc.position.set(0, -0.5, 0.14); rightArm.add(bc);
    }
    g.add(rightArm);

    parentScene.add(g);
    npcMeshes.push({ def: n, group: g, head, leftArm, rightArm, baseY: posY, offset: i * 1.15, isSub: !!n.subZone });
    interactables.push({
      id: n.id, type: 'npc', title: n.name, actionLabel: `Bicara (${n.role})`,
      pos: new THREE.Vector3(n.x, posY + 1.4, n.z), radius: 4.0, npcData: n,
      enabled: () => n.subZone ? (activeSubZone === n.subZone && playMode === 'foot') : (activeSubZone === 'surface' && playMode === 'foot'),
    });
  }
  NPC_DEFS.forEach((n, i) => {
    if (n.subZone) buildDetailedNpc(n, i, subScene, 0.56);
    else buildDetailedNpc(n, i, scene, getTerrainHeight(n.x, n.z));
  });

  // Base Building Modules Definition (9 Detailed Multi-Part Architectural Modules)
  const BASE_MODULES = [
    { id: 'habitat', name: 'Habitat', cost: 20, power: -10, o2: 15, storage: 10 },
    { id: 'lab', name: 'Research Laboratory', cost: 35, power: -20, o2: 0, storage: 15 },
    { id: 'o2gen', name: 'Oxygen Generator', cost: 25, power: -15, o2: 40, storage: 0 },
    { id: 'energy', name: 'Energy Generator', cost: 25, power: 50, o2: 0, storage: 0 },
    { id: 'storage', name: 'Storage', cost: 15, power: -5, o2: 0, storage: 40 },
    { id: 'comms', name: 'Communication Tower', cost: 30, power: -15, o2: 0, storage: 0 },
    { id: 'garage', name: 'Vehicle Garage', cost: 30, power: -10, o2: 0, storage: 20 },
    { id: 'dome', name: 'Observation Dome', cost: 40, power: -10, o2: 10, storage: 0 },
    { id: 'pad', name: 'Landing Pad', cost: 35, power: -5, o2: 0, storage: 0 },
  ];
  const builtMeshesGroup = new THREE.Group();
  scene.add(builtMeshesGroup);

  function rebuildBaseMeshes() {
    while (builtMeshesGroup.children.length) builtMeshesGroup.remove(builtMeshesGroup.children[0]);
    saveData.builtModules.forEach((m) => {
      const g = new THREE.Group();
      const y = getTerrainHeight(m.x, m.z);
      g.position.set(m.x, y, m.z);
      g.rotation.y = m.rot || 0;
      const winMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const glowMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
      if (m.id === 'dome') {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.3, 0.55, 16), darkMetalMat); base.position.y = 0.28; g.add(base);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.16, 8, 24), metalMat); rim.rotation.x = Math.PI / 2; rim.position.y = 0.58; g.add(rim);
        const glass = new THREE.Mesh(new THREE.SphereGeometry(2.85, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), new THREE.MeshPhysicalMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.34, roughness: 0.05, clearcoat: 1 }));
        glass.position.y = 0.58; g.add(glass);
      } else if (m.id === 'comms') {
        const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.6, 2.4), darkMetalMat); plinth.position.y = 0.3; g.add(plinth);
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.75, 8.2, 6), metalMat); mast.position.y = 4.4; g.add(mast);
        const dish = new THREE.Mesh(new THREE.SphereGeometry(1.4, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45), metalMat);
        dish.position.set(0, 7.6, 0.4); dish.rotation.x = -0.8; g.add(dish);
        const strobe = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), orangeMat); strobe.position.y = 8.7; g.add(strobe);
      } else if (m.id === 'pad') {
        const deck = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.7, 0.32, 8), darkMetalMat); deck.position.y = 0.16; g.add(deck);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.12, 6, 8), orangeMat); ring.rotation.x = Math.PI / 2; ring.position.y = 0.34; g.add(ring);
        for (let l = 0; l < 4; l++) {
          const a = (l / 4) * Math.PI * 2;
          const lt = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), winMat);
          lt.position.set(Math.cos(a) * 4.2, 0.42, Math.sin(a) * 4.2); g.add(lt);
        }
      } else if (m.id === 'o2gen' || m.id === 'energy') {
        const base = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.5, 3.2), darkMetalMat); base.position.y = 0.25; g.add(base);
        const matCol = m.id === 'o2gen' ? winMat : orangeMat;
        [-1.0, 1.0].forEach((tx) => {
          const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 2.4, 14), metalMat);
          cyl.position.set(tx, 1.7, 0); g.add(cyl);
          const band = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.08, 6, 14), matCol);
          band.rotation.x = Math.PI / 2; band.position.set(tx, 2.1, 0); g.add(band);
        });
      } else {
        // Habitat / Lab / Storage / Garage multi-part hull
        const w = m.id === 'garage' ? 5.6 : 4.4;
        const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.4, 4.4), darkMetalMat); base.position.y = 0.2; g.add(base);
        const hull = new THREE.Mesh(new THREE.BoxGeometry(w, 2.4, 3.8), metalMat); hull.position.y = 1.6; g.add(hull);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(w - 0.3, 0.35, 3.2), darkMetalMat); roof.position.y = 2.95; g.add(roof);
        const door = new THREE.Mesh(new THREE.BoxGeometry(m.id === 'garage' ? 3.2 : 1.1, m.id === 'garage' ? 2.0 : 1.8, 0.14), darkMetalMat);
        door.position.set(0, 1.35, 1.94); g.add(door);
        [-1.3, 1.3].forEach((wx) => {
          const win = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.42, 0.08), m.id === 'lab' ? glowMat : winMat);
          win.position.set(wx, 1.85, 1.94); g.add(win);
        });
      }
      builtMeshesGroup.add(g);
    });
  }
  rebuildBaseMeshes();

  // Equipment Upgrades Definition (8 Real Gameplay Upgrades)
  const UPGRADE_DEFS = [
    { id: 'helmet', name: 'Helmet', stat: 'Radiasi -12%', cost: 25 },
    { id: 'oxygenTank', name: 'Oxygen Tank', stat: 'Kapasitas O2 +25%', cost: 30 },
    { id: 'suit', name: 'Environmental Suit', stat: 'Ketahanan Suhu +20%', cost: 35 },
    { id: 'scanner', name: 'Scanner', stat: 'Jangkauan Deteksi +15m', cost: 30 },
    { id: 'flashlight', name: 'Flashlight', stat: 'Jangkauan Cahaya +30%', cost: 20 },
    { id: 'comms', name: 'Communication Device', stat: 'Sinyal Jarak +25%', cost: 25 },
    { id: 'research', name: 'Research Equipment', stat: 'Kredit Analisis +25%', cost: 35 },
    { id: 'mobility', name: 'Mobility Equipment', stat: 'Kecepatan Gerak +15%', cost: 40 },
  ];

  // -------------------------------------------------------------------------
  // Database, Discovery & Mission Helpers
  // -------------------------------------------------------------------------
  function addResearchEntry(entry) {
    if (!saveData.researchDb.some((r) => r.id === entry.id)) {
      saveData.researchDb.push({ ...entry, status: 'Tersimpan' });
    }
  }

  function getMissionsList() {
    const expCount = saveData.discoveries.filter((id) => id.startsWith('disc_log_') || id.startsWith('disc_art_')).length;
    return [
      { id: 'main', name: 'THE LOST SIGNAL (Utama)', done: saveData.towerActivated, progress: `${saveData.scannedAnomalies.length}/5 anomali`, desc: 'Pindai 5 anomali, buka Research Outpost, baca terminal, dan aktifkan Menara Sinyal.' },
      { id: 'outpost', name: 'THE ABANDONED OUTPOST', done: saveData.discoveries.includes('disc_log_1') || saveData.terminalRead, progress: saveData.discoveredRegions.includes('outpost') ? 'Ditemukan' : 'Belum', desc: 'Jelajahi Abandoned Research Outpost dan temukan log ekspedisi.' },
      { id: 'canyon', name: 'THE CRYSTAL CANYON', done: saveData.discoveries.includes('disc_mineral_1'), progress: saveData.discoveredRegions.includes('canyon') ? 'Ditemukan' : 'Belum', desc: 'Masuki Crystal Canyon dan kumpulkan Kristal Ungu Langka.' },
      { id: 'lost_exp', name: 'LOST EXPEDITION', done: expCount >= 2, progress: `${Math.min(2, expCount)}/2 artefak`, desc: 'Temukan 2 log atau artefak ekspedisi sebelumnya.' },
      { id: 'rover', name: 'ROVER RESEARCH', done: saveData.roverDistance >= 80, progress: `${Math.min(80, Math.round(saveData.roverDistance))}/80m`, desc: 'Kemudikan Europa Rover sejauh 80 meter melintasi permukaan es.' },
      { id: 'unknown', name: 'UNKNOWN SIGNAL', done: saveData.monolithScanned || saveData.discoveries.includes('disc_art_1'), progress: saveData.discoveredRegions.includes('signal') ? 'Ditemukan' : 'Belum', desc: 'Datangi Mysterious Signal Zone dan pindai artefak resonansi.' },
      { id: 'orbit', name: 'ORBITAL INVESTIGATION', done: saveData.orbitalScanned, progress: saveData.orbitalScanned ? 'Selesai' : 'Siap', desc: 'Terbangkan pesawat Astra-02 ke Orbit dan pindai permukaan Europa.' },
      { id: 'hidden', name: 'THE HIDDEN STRUCTURE', done: saveData.summitReached || saveData.discoveries.includes('disc_summit_1'), progress: saveData.discoveredRegions.includes('mountain') ? 'Ditemukan' : 'Belum', desc: 'Capai stasiun penelitian di puncak Frozen Mountain Range.' },
    ];
  }

  function showMessage(tag, title, body, duration = 5500) {
    ui.messageTag.textContent = tag;
    ui.messageTitle.textContent = title;
    ui.messageBody.textContent = body;
    ui.messageBox.classList.remove('hidden');
    if (messageTimer) clearTimeout(messageTimer);
    if (duration > 0) messageTimer = setTimeout(() => ui.messageBox.classList.add('hidden'), duration);
  }

  function updateMissionUI() {
    const count = saveData.scannedAnomalies.length;
    ui.anomalyCount.textContent = `${count}/5`;
    ui.anomalyBar.style.width = `${(count / 5) * 100}%`;
    if (saveData.towerActivated) ui.missionText.textContent = 'Sinyal aktif! Lanjutkan eksplorasi seluruh Europa.';
    else if (saveData.terminalRead) ui.missionText.textContent = 'Aktifkan Menara Sinyal di Mysterious Signal Zone.';
    else if (saveData.facilityUnlocked) ui.missionText.textContent = 'Masuk ke outpost dan akses Terminal Penelitian.';
    else if (count >= 5) ui.missionText.textContent = 'Gunakan Panel Kontrol untuk membuka gerbang outpost.';
    else ui.missionText.textContent = `Temukan & pindai 5 titik anomali (${count}/5).`;
  }

  function updateWorldVisualState() {
    anomalyMeshes.forEach((a) => {
      const done = saveData.scannedAnomalies.includes(a.id);
      a.coreMat.color.setHex(done ? 0x34d399 : 0x7dd3fc);
      a.coreMat.emissive.setHex(done ? 0x059669 : 0x0ea5e9);
      a.halo.material.map = done ? glowGreenTex : glowCyanTex;
      a.pillarMat.color.setHex(done ? 0x34d399 : 0x38bdf8);
      a.pillarMat.opacity = done ? 0.04 : 0.16;
    });
    discoveryMeshes.forEach((d) => { d.group.visible = !saveData.discoveries.includes(d.id); });
    gateStatusMat.color.setHex(saveData.facilityUnlocked ? 0x34d399 : saveData.scannedAnomalies.length >= 5 ? 0xf59e0b : 0xef4444);
    panelScreenMat.color.setHex(saveData.facilityUnlocked ? 0x34d399 : saveData.scannedAnomalies.length >= 5 ? 0x38bdf8 : 0xf59e0b);
    gateObstacle.active = !saveData.facilityUnlocked;
    beamMat.opacity = saveData.towerActivated ? 0.55 : 0.12;
    towerLight.intensity = saveData.towerActivated ? 7.5 : 3.5;
    towerConsoleGlow.material.color.setHex(saveData.towerActivated ? 0x34d399 : 0x38bdf8);
  }

  function applyQuality(q) {
    const s = saveData.settings;
    const dpr = q === 'high' ? (IS_MOBILE ? 1.4 : Math.min(window.devicePixelRatio || 1, 2)) : q === 'medium' ? 1.25 : 0.95;
    renderer.setPixelRatio(dpr);

    const shQ = s.shadowQuality || (q === 'low' ? 'off' : q === 'high' ? 'high' : 'low');
    renderer.shadowMap.enabled = shQ !== 'off';
    sunLight.castShadow = shQ !== 'off';
    if (shQ !== 'off') {
      const sz = shQ === 'high' ? (IS_MOBILE ? 1024 : 2048) : 512;
      sunLight.shadow.mapSize.set(sz, sz);
    }

    volumetricGroup.visible = s.volumetric !== false && q !== 'low';
    scene.environment = s.reflections !== false ? envMapTex : null;
    terrainMat.envMapIntensity = s.reflections !== false ? (q === 'high' ? 1.05 : 0.65) : 0.0;
    gpuSnowUniforms.uOpacity.value = s.particleQuality === 'high' ? 0.9 : s.particleQuality === 'medium' ? 0.6 : 0.3;

    camera.far = q === 'high' ? 680 : q === 'medium' ? 520 : 420;
    camera.updateProjectionMatrix();
    natureRefs.crystalMat.emissiveIntensity = q === 'high' ? 0.8 : q === 'medium' ? 0.6 : 0.4;

    ui.btnQualityLow.classList.toggle('active', q === 'low');
    ui.btnQualityMedium.classList.toggle('active', q === 'medium');
    ui.btnQualityHigh.classList.toggle('active', q === 'high');
    if (ui.toggleVolumetric) ui.toggleVolumetric.checked = s.volumetric !== false;
    if (ui.toggleMotionBlur) ui.toggleMotionBlur.checked = s.motionBlur !== false;
    if (ui.toggleReflections) ui.toggleReflections.checked = s.reflections !== false;
    if (ui.selectShadowQuality) ui.selectShadowQuality.value = shQ;
    if (ui.selectParticleQuality) ui.selectParticleQuality.value = s.particleQuality || 'medium';
  }

  // Bind V3.1 manual graphics settings
  if (ui.toggleVolumetric) ui.toggleVolumetric.addEventListener('change', (e) => { saveData.settings.volumetric = e.target.checked; applyQuality(saveData.settings.quality); persistSave(saveData); });
  if (ui.toggleMotionBlur) ui.toggleMotionBlur.addEventListener('change', (e) => { saveData.settings.motionBlur = e.target.checked; persistSave(saveData); });
  if (ui.toggleReflections) ui.toggleReflections.addEventListener('change', (e) => { saveData.settings.reflections = e.target.checked; applyQuality(saveData.settings.quality); persistSave(saveData); });
  if (ui.selectShadowQuality) ui.selectShadowQuality.addEventListener('change', (e) => { saveData.settings.shadowQuality = e.target.value; applyQuality(saveData.settings.quality); persistSave(saveData); });
  if (ui.selectParticleQuality) ui.selectParticleQuality.addEventListener('change', (e) => { saveData.settings.particleQuality = e.target.value; applyQuality(saveData.settings.quality); persistSave(saveData); });

  function syncMuteIcon() {
    ui.btnHudMute.textContent = saveData.settings.muted ? '🔇' : '🔊';
    ui.muteToggle.checked = saveData.settings.muted;
    ui.volumeSlider.value = String(saveData.settings.volume);
    ui.volumeValue.textContent = `${saveData.settings.volume}%`;
  }

  // -------------------------------------------------------------------------
  // Mode Switching (Foot, Cockpit/Flight, Orbit, Rover, Drone)
  // -------------------------------------------------------------------------
  function syncModeHUDs() {
    ui.flightHud.classList.toggle('hidden', playMode !== 'cockpit' && playMode !== 'flight');
    ui.orbitHud.classList.toggle('hidden', playMode !== 'orbit');
    ui.roverHud.classList.toggle('hidden', playMode !== 'rover');
    ui.droneHud.classList.toggle('hidden', playMode !== 'drone');
    ui.scannerModeBar.classList.toggle('hidden', playMode === 'orbit' || playMode === 'flight');
    droneGroup.visible = playMode === 'drone';
    player.root.visible = playMode === 'foot' || playMode === 'drone';
  }

  function getActiveWorldPos() {
    if (playMode === 'cockpit' || playMode === 'flight') return shipPos;
    if (playMode === 'rover') return roverPos;
    if (playMode === 'drone') return dronePos;
    return playerPos;
  }

  function updateRegionAndWaypoint() {
    const pos = getActiveWorldPos();
    let locName = 'Dataran Es Europa';
    for (const r of REGIONS) {
      if (Math.hypot(pos.x - r.x, pos.z - r.z) < r.r) {
        locName = r.name;
        if (!saveData.discoveredRegions.includes(r.id)) {
          saveData.discoveredRegions.push(r.id);
          sound.playDiscovery();
          showMessage('WILAYAH DITEMUKAN', r.name, r.desc, 5000);
          if (r.id === 'mountain') saveData.summitReached = true;
          persistSave(saveData);
        }
        break;
      }
    }
    ui.locationName.textContent = playMode === 'orbit' ? 'Orbit Europa' : locName;
    ui.coordReadout.textContent = `${Math.round(pos.x)}m · ${Math.round(pos.z)}m`;

    // Waypoint HUD readout
    if (saveData.waypoint && playMode !== 'orbit') {
      const dx = saveData.waypoint.x - pos.x;
      const dz = saveData.waypoint.z - pos.z;
      const dist = Math.round(Math.hypot(dx, dz));
      const ang = Math.atan2(dx, dz) - camYaw;
      ui.wpName.textContent = saveData.waypoint.name;
      ui.wpDist.textContent = `${dist}m`;
      ui.wpArrow.style.transform = `rotate(${Math.round((-ang * 180) / Math.PI)}deg)`;
      ui.waypointHud.classList.remove('hidden');
    } else {
      ui.waypointHud.classList.add('hidden');
    }
  }

  // -------------------------------------------------------------------------
  // Collision Helpers
  // -------------------------------------------------------------------------
  function resolveCollisions(nx, nz, y) {
    let x = nx, z = nz, r = 0.55;
    const d = Math.hypot(x, z);
    if (d > PLAY_RADIUS) { x = (x / d) * PLAY_RADIUS; z = (z / d) * PLAY_RADIUS; }
    for (const b of obstacleBoxes) {
      if (!b.active || y > b.maxH) continue;
      const cx = clamp(x, b.minX, b.maxX), cz = clamp(z, b.minZ, b.maxZ);
      const dx = x - cx, dz = z - cz, d2 = dx * dx + dz * dz;
      if (d2 < r * r) {
        const dist = Math.sqrt(d2);
        if (dist > 0.001) { x = cx + (dx / dist) * r; z = cz + (dz / dist) * r; }
      }
    }
    return { x, z };
  }

  // -------------------------------------------------------------------------
  // Interactions & Multi-Mode Scanner
  // -------------------------------------------------------------------------
  function performQuickScan(sourceName, pos) {
    sound.playScanComplete();
    const region = ui.locationName.textContent;
    if (activeScanMode === 'ENVIRONMENT') {
      const w = WEATHERS[weatherIdx];
      addResearchEntry({ id: `env_${region}`, name: `Lingkungan: ${region}`, type: 'ENVIRONMENT', location: region, desc: `Cuaca ${w.name}. Suhu -171°C, gravitasi 1.315 m/s².`, data: `Kabut ${w.fog.toFixed(4)}` });
      showMessage('ENVIRONMENT SCAN', region, `Cuaca: ${w.name} · Suhu: -171°C · Gravitasi: 1.31 m/s²`, 4500);
      return;
    }
    let found = null;
    for (const it of interactables) {
      if ((it.type === 'anomaly' || it.type === 'discovery') && it.enabled() && pos.distanceTo(it.pos) < 35) {
        found = it; break;
      }
    }
    if (found) {
      const dist = Math.round(pos.distanceTo(found.pos));
      saveData.waypoint = { name: found.title, x: found.pos.x, z: found.pos.z };
      showMessage(`${activeScanMode} SCAN`, `${sourceName}: Sinyal Terdeteksi!`, `${found.title} berjarak ${dist}m. Waypoint dipasang.`, 5000);
      persistSave(saveData);
    } else {
      showMessage(`${activeScanMode} SCAN`, 'Tidak Ada Target Dekat', `Tidak ditemukan objek ${activeScanMode.toLowerCase()} dalam radius 35m.`, 3200);
    }
  }

  function triggerInteract() {
    if (mode !== 'playing' || !activeInteractable) return;
    sound.unlock();
    const obj = activeInteractable;

    if (obj.type === 'ship') {
      playMode = 'cockpit';
      shipEngineOn = false;
      shipSpeed = 0;
      shipAlt = 0;
      syncModeHUDs();
      sound.playInteract();
      showMessage('ASTRA-02', 'Kokpit Aktif', 'Nyalakan mesin untuk lepas landas, atau tekan Masuk Orbit untuk ke luar angkasa.', 4800);
      return;
    }
    if (obj.type === 'rover') {
      playMode = 'rover';
      roverSpeed = 0;
      syncModeHUDs();
      sound.playInteract();
      showMessage('EUROPA ROVER', 'Kendaraan Aktif', 'Gunakan WASD / Joystick untuk mengemudi. Lampu dan scanner tersedia di HUD.', 4200);
      return;
    }
    if (obj.type === 'anomaly' || obj.type === 'discovery') {
      if (!scanningTarget) {
        scanningTarget = obj;
        scanProgress = 0;
        scanTickTimer = 0;
        ui.scannerModeLabel.textContent = obj.scanType || activeScanMode;
        ui.scannerUi.classList.remove('hidden');
        sound.playInteract();
      }
      return;
    }
    if (obj.type === 'beacon') {
      saveData.beaconChecked = true; sound.playInteract(); persistSave(saveData);
      showMessage('LOG PESAWAT', 'Astra-02 · Status Pendaratan', '5 anomali aktif terdeteksi. Gunakan Astra-02 untuk Orbit, Rover untuk jelajah cepat, dan Drone untuk pemindaian udara.', 6500);
    } else if (obj.type === 'panel') {
      if (saveData.scannedAnomalies.length < 5) {
        sound.playInteract();
        showMessage('AKSES DITOLAK', 'Gerbang Terkunci', `Diperlukan 5 anomali terpindai (${saveData.scannedAnomalies.length}/5).`, 4500);
      } else {
        saveData.facilityUnlocked = true; sound.playGateOpen(); updateWorldVisualState(); updateMissionUI(); persistSave(saveData);
        showMessage('AKSES DITERIMA', 'Gerbang Outpost Terbuka', 'Silakan masuk dan periksa Terminal Penelitian serta Pesan Holografik.', 5500);
      }
    } else if (obj.type === 'terminal') {
      saveData.terminalRead = true; sound.playTerminal(); updateMissionUI(); persistSave(saveData);
      addResearchEntry({ id: 'term_astra01', name: 'Log Akhir Astra-01', type: 'STRUCTURE', location: 'Research Outpost', desc: 'Ekspedisi sebelumnya mengarahkan transmisi ke Menara Komunikasi di Mysterious Signal Zone.', data: 'Frekuensi: 14.0 Hz' });
      showMessage('TERMINAL', 'Catatan Akhir Astra-01', '"Sinyal berasal dari samudra bawah es. Aktifkan Menara Komunikasi di timur laut."', 7000);
    } else if (obj.type === 'hologram') {
      saveData.hologramViewed = true; sound.playTerminal(); persistSave(saveData);
      showMessage('HOLOGRAM', 'Komandan Elara · Astra-01', '"Gema mereka harmonis—mereka memanggil untuk terhubung."', 6500);
    } else if (obj.type === 'npc') {
      const n = obj.npcData;
      if (!saveData.npcTalked.includes(n.id)) saveData.npcTalked.push(n.id);
      ui.npcRole.textContent = n.role;
      ui.npcName.textContent = n.name;
      ui.npcDialogue.textContent = n.text;
      ui.npcChoices.innerHTML = '';
      ['Terima Info & Misi', 'Tanya Kondisi Europa'].forEach((label) => {
        const b = document.createElement('button');
        b.className = 'btn btn-secondary btn-sm'; b.type = 'button'; b.textContent = label;
        b.addEventListener('click', () => {
          ui.npcDialogue.textContent = label.includes('Misi')
            ? 'Bagus! Gunakan Peta, Laboratorium, dan akses Subsurface untuk melanjutkan penelitian.'
            : 'Radiasi permukaan stabil, tapi hati-hati di sekitar Ancient Structure bawah es.';
          saveData.resources.credits += 10; persistSave(saveData);
        });
        ui.npcChoices.appendChild(b);
      });
      ui.npcModal.classList.remove('hidden');
      sound.playInteract();
      persistSave(saveData);
    } else if (obj.type === 'tower') {
      if (!saveData.terminalRead && saveData.scannedAnomalies.length < 5) {
        sound.playInteract();
        showMessage('MENARA SIAGA', 'Sinkronisasi Belum Siap', `Perlu 5 anomali (${saveData.scannedAnomalies.length}/5) dan data Terminal Outpost.`, 5000);
        return;
      }
      saveData.towerActivated = true; saveData.completed = true; saveData.monolithScanned = true;
      updateWorldVisualState(); updateMissionUI(); persistSave(saveData);
      sound.playMissionComplete();
      mode = 'ending'; endingTimer = 0;
    }
  }

  // -------------------------------------------------------------------------
  // Interactive Exploration Map Renderer
  // -------------------------------------------------------------------------
  function renderMap() {
    const canvas = ui.explorationMap;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#030a16'; ctx.fillRect(0, 0, w, h);

    const scale = (Math.min(w, h) / 340) * mapZoom;
    const toScreen = (wx, wz) => ({ x: w / 2 + wx * scale, y: h / 2 + wz * scale });

    // Grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.1)'; ctx.lineWidth = 1;
    for (let g = -160; g <= 160; g += 40) {
      const p1 = toScreen(g, -160), p2 = toScreen(g, 160);
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      const q1 = toScreen(-160, g), q2 = toScreen(160, g);
      ctx.beginPath(); ctx.moveTo(q1.x, q1.y); ctx.lineTo(q2.x, q2.y); ctx.stroke();
    }

    // Regions (Fog of War for undiscovered)
    REGIONS.forEach((r) => {
      const c = toScreen(r.x, r.z);
      const disc = saveData.discoveredRegions.includes(r.id);
      ctx.beginPath(); ctx.arc(c.x, c.y, r.r * scale, 0, Math.PI * 2);
      ctx.fillStyle = disc ? 'rgba(56, 189, 248, 0.12)' : 'rgba(15, 25, 42, 0.65)';
      ctx.fill();
      ctx.strokeStyle = disc ? 'rgba(56, 189, 248, 0.5)' : 'rgba(148, 163, 184, 0.25)';
      ctx.stroke();
      ctx.fillStyle = disc ? '#e6f4ff' : '#64748b';
      ctx.font = '10px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(disc ? r.name : '???', c.x, c.y + 3);
    });

    // Anomalies
    ANOMALY_DEFS.forEach((a) => {
      const p = toScreen(a.x, a.z);
      const done = saveData.scannedAnomalies.includes(a.id);
      ctx.fillStyle = done ? '#34d399' : '#38bdf8';
      ctx.beginPath(); ctx.arc(p.x, p.y, 4.2, 0, Math.PI * 2); ctx.fill();
    });

    // Waypoint
    if (saveData.waypoint) {
      const wp = toScreen(saveData.waypoint.x, saveData.waypoint.z);
      ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(wp.x, wp.y, 7, 0, Math.PI * 2); ctx.stroke();
    }

    // Ship, Rover, Drone, Player
    const drawDot = (wx, wz, color, r = 5) => {
      const p = toScreen(wx, wz); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
    };
    drawDot(shipPos.x, shipPos.z, '#f59e0b', 5.5);
    drawDot(roverPos.x, roverPos.z, '#a78bfa', 5);
    if (playMode === 'drone') drawDot(dronePos.x, dronePos.z, '#fde047', 4.5);
    drawDot(playerPos.x, playerPos.z, '#ffffff', 5.5);

    // Region chips
    ui.mapRegionList.innerHTML = '';
    REGIONS.forEach((r) => {
      const disc = saveData.discoveredRegions.includes(r.id);
      const btn = document.createElement('button');
      btn.className = `region-chip${disc ? '' : ' locked'}`;
      btn.type = 'button';
      btn.textContent = disc ? r.name : 'Wilayah Belum Terungkap';
      if (disc) btn.addEventListener('click', () => {
        saveData.waypoint = { name: r.name, x: r.x, z: r.z };
        persistSave(saveData);
        renderMap();
        updateRegionAndWaypoint();
      });
      ui.mapRegionList.appendChild(btn);
    });
  }

  ui.explorationMap.addEventListener('click', (e) => {
    const rect = ui.explorationMap.getBoundingClientRect();
    const scale = (Math.min(ui.explorationMap.width, ui.explorationMap.height) / 340) * mapZoom;
    const cx = ((e.clientX - rect.left) / rect.width) * ui.explorationMap.width;
    const cy = ((e.clientY - rect.top) / rect.height) * ui.explorationMap.height;
    const wx = (cx - ui.explorationMap.width / 2) / scale;
    const wz = (cy - ui.explorationMap.height / 2) / scale;
    saveData.waypoint = { name: 'Pin Kustom', x: Math.round(wx), z: Math.round(wz) };
    persistSave(saveData);
    renderMap();
    updateRegionAndWaypoint();
  });

  function renderDatabase() {
    ui.dbStats.textContent = `Wilayah: ${saveData.discoveredRegions.length}/${REGIONS.length} · Penemuan: ${saveData.discoveries.length}/${DISCOVERY_DEFS.length} · Arsip: ${saveData.researchDb.length}`;
    ui.dbList.innerHTML = saveData.researchDb.length === 0
      ? '<p class="map-hint">Belum ada data penelitian. Gunakan Scanner (1–5) atau kumpulkan objek di lapangan.</p>'
      : saveData.researchDb.map((item) => `
        <div class="db-card">
          <h4><span>${item.name}</span><span class="mission-badge">${item.type}</span></h4>
          <div class="db-meta">${item.location} · ${item.status} ${item.data ? '· ' + item.data : ''}</div>
          <p>${item.desc}</p>
        </div>`).join('');
  }

  function renderMissions() {
    ui.missionsList.innerHTML = getMissionsList().map((m) => `
      <div class="mission-card${m.done ? ' done' : ''}">
        <h4><span>${m.name}</span><span class="mission-badge">${m.done ? 'SELESAI' : m.progress}</span></h4>
        <p>${m.desc}</p>
      </div>`).join('');
  }

  // -------------------------------------------------------------------------
  // Menu, Vehicle & Modal Button Events
  // -------------------------------------------------------------------------
  function startSession(resetProgress = false) {
    sound.unlock();
    if (resetProgress) {
      const keepSettings = { ...saveData.settings }, keepControls = cloneObj(saveData.controls);
      saveData = DEFAULT_SAVE();
      saveData.settings = keepSettings; saveData.controls = keepControls;
    }
    saveData.hasStarted = true;
    playerPos.set(saveData.playerPos.x, getTerrainHeight(saveData.playerPos.x, saveData.playerPos.z), saveData.playerPos.z);
    shipPos.set(saveData.shipPos.x, getTerrainHeight(saveData.shipPos.x, saveData.shipPos.z), saveData.shipPos.z);
    shipGroup.position.copy(shipPos);
    roverPos.set(saveData.roverPos.x, getTerrainHeight(saveData.roverPos.x, saveData.roverPos.z), saveData.roverPos.z);
    roverGroup.position.copy(roverPos);
    playMode = 'foot';
    syncModeHUDs();
    updateWorldVisualState();
    updateMissionUI();
    updateRegionAndWaypoint();
    persistSave(saveData);
    mode = 'playing';
    ui.mainMenu.classList.add('hidden');
    ui.pauseMenu.classList.add('hidden');
    ui.completeScreen.classList.add('hidden');
    ui.hud.classList.remove('hidden');
    ui.mobileControls.classList.toggle('hidden', !IS_MOBILE);
  }

  ui.btnNewGame.addEventListener('click', () => startSession(true));
  ui.btnContinue.addEventListener('click', () => startSession(false));
  ui.btnCompleteContinue.addEventListener('click', () => {
    ui.completeScreen.classList.add('hidden'); ui.hud.classList.remove('hidden'); mode = 'playing';
  });
  ui.btnCompleteNew.addEventListener('click', () => startSession(true));
  ui.btnCompleteMenu.addEventListener('click', () => {
    persistSave(saveData); mode = 'menu'; ui.hud.classList.add('hidden'); ui.completeScreen.classList.add('hidden'); ui.pauseMenu.classList.add('hidden'); ui.mainMenu.classList.remove('hidden');
    ui.btnContinue.disabled = !saveData.hasStarted;
  });

  // HUD Quick Modals
  ui.btnHudMap.addEventListener('click', () => { renderMap(); ui.mapModal.classList.remove('hidden'); });
  ui.btnCloseMap.addEventListener('click', () => ui.mapModal.classList.add('hidden'));
  ui.btnMapZoomIn.addEventListener('click', () => { mapZoom = clamp(mapZoom + 0.3, 0.7, 2.8); renderMap(); });
  ui.btnMapZoomOut.addEventListener('click', () => { mapZoom = clamp(mapZoom - 0.3, 0.7, 2.8); renderMap(); });
  ui.btnMapClearWp.addEventListener('click', () => { saveData.waypoint = null; persistSave(saveData); renderMap(); updateRegionAndWaypoint(); });

  ui.btnHudDb.addEventListener('click', () => { renderDatabase(); ui.dbModal.classList.remove('hidden'); });
  ui.btnCloseDb.addEventListener('click', () => ui.dbModal.classList.add('hidden'));

  ui.btnHudMissions.addEventListener('click', () => { renderMissions(); ui.missionsModal.classList.remove('hidden'); });
  ui.btnCloseMissions.addEventListener('click', () => ui.missionsModal.classList.add('hidden'));

  // Scanner Mode Selector
  document.querySelectorAll('.scan-mode-btn[data-scan-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeScanMode = btn.dataset.scanMode;
      document.querySelectorAll('.scan-mode-btn[data-scan-mode]').forEach((b) => b.classList.toggle('active', b === btn));
      sound.playInteract();
      performQuickScan('Scanner', getActiveWorldPos());
    });
  });

  // Drone Launch / Recall
  function toggleDrone() {
    if (mode !== 'playing') return;
    if (playMode === 'drone') {
      droneReturning = true;
      showMessage('DRONE', 'Kembali ke Pemain', 'Drone sedang mendarat kembali...', 2200);
    } else if (playMode === 'foot') {
      dronePos.set(playerPos.x, playerPos.y + 3.2, playerPos.z);
      droneReturning = false;
      saveData.droneUsed = true;
      playMode = 'drone';
      syncModeHUDs();
      sound.playInteract();
    }
  }
  ui.btnQuickDrone.addEventListener('click', toggleDrone);
  ui.btnDroneReturn.addEventListener('click', () => { droneReturning = true; });
  ui.btnDroneScan.addEventListener('click', () => performQuickScan('Drone', dronePos));
  ui.btnDroneUp.addEventListener('pointerdown', () => droneUpHold = true);
  ui.btnDroneUp.addEventListener('pointerup', () => droneUpHold = false);
  ui.btnDroneDown.addEventListener('pointerdown', () => droneDownHold = true);
  ui.btnDroneDown.addEventListener('pointerup', () => droneDownHold = false);

  // Flight & Orbit Buttons
  ui.btnFlightEngine.addEventListener('click', () => {
    shipEngineOn = !shipEngineOn;
    ui.btnFlightEngine.textContent = shipEngineOn ? 'Matikan Mesin' : 'Nyalakan Mesin';
    if (shipEngineOn) { playMode = 'flight'; sound.playGateOpen(); }
    else if (shipAlt < 2) { playMode = 'cockpit'; }
    syncModeHUDs();
  });
  ui.btnFlightOrbit.addEventListener('click', () => {
    playMode = 'orbit';
    syncModeHUDs();
    sound.playScanComplete();
    showMessage('ORBIT EUROPA', 'Berhasil Memasuki Orbit', 'Amati permukaan Europa dan Jupiter dari luar angkasa.', 5000);
  });
  ui.btnFlightLand.addEventListener('click', () => {
    shipAlt = 0; shipSpeed = 0; shipEngineOn = false;
    shipPos.y = getTerrainHeight(shipPos.x, shipPos.z);
    shipGroup.position.copy(shipPos);
    playMode = 'cockpit';
    ui.btnFlightEngine.textContent = 'Nyalakan Mesin';
    syncModeHUDs();
    sound.playGateOpen();
  });
  ui.btnFlightExit.addEventListener('click', () => {
    saveData.shipPos = { x: shipPos.x, y: shipPos.y, z: shipPos.z };
    playerPos.set(shipPos.x, getTerrainHeight(shipPos.x, shipPos.z + 5.2), shipPos.z + 5.2);
    playMode = 'foot';
    syncModeHUDs();
    persistSave(saveData);
  });
  ui.btnFlightUp.addEventListener('pointerdown', () => flightUpHold = true);
  ui.btnFlightUp.addEventListener('pointerup', () => flightUpHold = false);
  ui.btnFlightDown.addEventListener('pointerdown', () => flightDownHold = true);
  ui.btnFlightDown.addEventListener('pointerup', () => flightDownHold = false);
  ui.btnFlightBoost.addEventListener('pointerdown', () => flightBoostHold = true);
  ui.btnFlightBoost.addEventListener('pointerup', () => flightBoostHold = false);
  ui.btnFlightSlow.addEventListener('pointerdown', () => flightSlowHold = true);
  ui.btnFlightSlow.addEventListener('pointerup', () => flightSlowHold = false);

  ui.btnOrbitScan.addEventListener('click', () => {
    saveData.orbitalScanned = true;
    addResearchEntry({ id: 'orbit_scan_1', name: 'Pindaian Orbit Europa', type: 'ENVIRONMENT', location: 'Orbit Europa', desc: 'Lapisan es global menutupi samudra bawah permukaan sedalam ~100 km.', data: 'Sinyal 14 Hz aktif' });
    persistSave(saveData);
    sound.playDiscovery();
    showMessage('ORBITAL SCAN', 'Misi ORBITAL INVESTIGATION Selesai!', 'Data permukaan Europa disimpan ke Database Penelitian.', 5500);
  });
  ui.btnOrbitReturn.addEventListener('click', () => {
    playMode = 'flight';
    shipAlt = 14;
    syncModeHUDs();
    sound.playGateOpen();
  });

  // Rover Buttons
  ui.btnRoverLights.addEventListener('click', () => {
    roverLightsOn = !roverLightsOn;
    rvHeadlight.intensity = roverLightsOn ? 4.5 : 0;
    ui.btnRoverLights.textContent = `Lampu: ${roverLightsOn ? 'ON' : 'OFF'}`;
  });
  ui.btnRoverCam.addEventListener('click', () => { roverHoodCam = !roverHoodCam; });
  ui.btnRoverScan.addEventListener('click', () => performQuickScan('Rover', roverPos));
  ui.btnRoverExit.addEventListener('click', () => {
    saveData.roverPos = { x: roverPos.x, z: roverPos.z, rot: roverRot };
    playerPos.set(roverPos.x + 2.2, getTerrainHeight(roverPos.x + 2.2, roverPos.z), roverPos.z);
    playMode = 'foot'; syncModeHUDs(); persistSave(saveData);
  });

  // Pause & Settings
  const openPause = () => { if (mode === 'playing') { mode = 'paused'; ui.pauseMenu.classList.remove('hidden'); persistSave(saveData); } };
  const resumeGame = () => { if (mode === 'paused') { mode = 'playing'; ui.pauseMenu.classList.add('hidden'); } };
  ui.btnHudPause.addEventListener('click', openPause);
  ui.btnResume.addEventListener('click', resumeGame);
  ui.btnReturnMenu.addEventListener('click', () => {
    persistSave(saveData); mode = 'menu'; ui.hud.classList.add('hidden'); ui.pauseMenu.classList.add('hidden'); ui.mainMenu.classList.remove('hidden'); ui.btnContinue.disabled = !saveData.hasStarted;
  });

  ui.btnOpenSettings.addEventListener('click', () => { previousOverlayOrigin = 'menu'; ui.settingsMenu.classList.remove('hidden'); });
  ui.btnPauseSettings.addEventListener('click', () => { previousOverlayOrigin = 'pause'; ui.pauseMenu.classList.add('hidden'); ui.settingsMenu.classList.remove('hidden'); });
  ui.btnCloseSettings.addEventListener('click', () => { ui.settingsMenu.classList.add('hidden'); ui.resetConfirm.classList.add('hidden'); persistSave(saveData); if (previousOverlayOrigin === 'pause') ui.pauseMenu.classList.remove('hidden'); });

  ui.btnQualityLow.addEventListener('click', () => { saveData.settings.quality = 'low'; saveData.settings.shadowQuality = 'off'; saveData.settings.volumetric = false; saveData.settings.particleQuality = 'low'; saveData.settings.motionBlur = false; applyQuality('low'); persistSave(saveData); });
  ui.btnQualityMedium.addEventListener('click', () => { saveData.settings.quality = 'medium'; saveData.settings.shadowQuality = 'low'; saveData.settings.volumetric = true; saveData.settings.particleQuality = 'medium'; saveData.settings.motionBlur = true; applyQuality('medium'); persistSave(saveData); });
  ui.btnQualityHigh.addEventListener('click', () => { saveData.settings.quality = 'high'; saveData.settings.shadowQuality = 'high'; saveData.settings.volumetric = true; saveData.settings.particleQuality = 'high'; saveData.settings.motionBlur = true; applyQuality('high'); persistSave(saveData); });

  ui.volumeSlider.addEventListener('input', (e) => { const v = Number(e.target.value); saveData.settings.volume = v; ui.volumeValue.textContent = `${v}%`; sound.unlock(); sound.setVolume(v / 100); persistSave(saveData); });
  ui.muteToggle.addEventListener('change', (e) => { sound.unlock(); saveData.settings.muted = e.target.checked; sound.setMuted(e.target.checked); syncMuteIcon(); persistSave(saveData); });
  ui.btnHudMute.addEventListener('click', () => { sound.unlock(); saveData.settings.muted = !saveData.settings.muted; sound.setMuted(saveData.settings.muted); syncMuteIcon(); persistSave(saveData); });

  ui.btnResetSave.addEventListener('click', () => ui.resetConfirm.classList.remove('hidden'));
  ui.btnResetNo.addEventListener('click', () => ui.resetConfirm.classList.add('hidden'));
  ui.btnResetYes.addEventListener('click', () => {
    const ks = { ...saveData.settings }, kc = cloneObj(saveData.controls);
    saveData = DEFAULT_SAVE(); saveData.settings = ks; saveData.controls = kc; persistSave(saveData);
    ui.resetConfirm.classList.add('hidden'); ui.btnContinue.disabled = true; updateWorldVisualState(); updateMissionUI();
  });

  ui.btnOpenCredits.addEventListener('click', () => ui.creditsMenu.classList.remove('hidden'));
  ui.btnCloseCredits.addEventListener('click', () => ui.creditsMenu.classList.add('hidden'));
  ui.btnCloseMessage.addEventListener('click', () => ui.messageBox.classList.add('hidden'));

  // -------------------------------------------------------------------------
  // Customizable Controls Controller (Preserved V2.0 System)
  // -------------------------------------------------------------------------
  let customizeMode = false, customizeOrigin = 'settings', customizeSnapshot = null, selectedTarget = 'interact', pendingPreset = null;
  let draggingCtrl = null, dragPointerId = null, dragOffset = { x: 0, y: 0 };
  const ctrlElements = { joystick: ui.ctrlJoystick, interact: ui.btnMobileInteract, jump: ui.btnMobileJump, sprint: ui.btnMobileSprint };
  const getOrientationKey = () => (window.innerWidth > window.innerHeight ? 'landscape' : 'portrait');
  const getControlRadius = (key, cfg = saveData.controls) => (key === 'joystick' ? (cfg.joystickSize + 28) / 2 : (cfg.sizes[key] || 52) / 2);

  function clampControlCenter(key, cx, cy, cfg = saveData.controls) {
    const r = getControlRadius(key, cfg);
    return { x: clamp(cx, r + 12, window.innerWidth - r - 12), y: clamp(cy, r + 64, window.innerHeight - r - 12) };
  }

  function applyControlLayout() {
    const cfg = saveData.controls, orient = getOrientationKey();
    document.documentElement.style.setProperty('--ctrl-joy-size', `${cfg.joystickSize}px`);
    document.documentElement.style.setProperty('--ctrl-opacity', String(cfg.opacity / 100));
    Object.entries(ctrlElements).forEach(([key, el]) => {
      if (key !== 'joystick') {
        const sz = cfg.sizes[key] || 52;
        el.style.width = `${sz}px`; el.style.height = `${sz}px`;
        const ic = el.querySelector('.ctrl-icon'); if (ic) ic.style.fontSize = `${Math.round(clamp(sz * 0.38, 18, 28))}px`;
      }
      const pos = cfg.positions[orient][key] || CONTROL_PRESETS.default.positions[orient][key];
      const c = clampControlCenter(key, pos.x * window.innerWidth, pos.y * window.innerHeight, cfg);
      el.style.left = `${c.x}px`; el.style.top = `${c.y}px`;
    });
    ui.czActivePreset.textContent = cfg.preset.charAt(0).toUpperCase() + cfg.preset.slice(1);
    document.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('active', b.dataset.preset === cfg.preset));
    document.querySelectorAll('.target-btn').forEach((b) => b.classList.toggle('active', b.dataset.target === selectedTarget));
    ui.sliderBtnSize.value = String(cfg.sizes[selectedTarget] || 56); ui.czBtnSizeVal.textContent = `${cfg.sizes[selectedTarget] || 56}px`;
    ui.sliderJoySize.value = String(cfg.joystickSize); ui.czJoySizeVal.textContent = `${cfg.joystickSize}px`;
    ui.sliderOpacity.value = String(cfg.opacity); ui.czOpacityVal.textContent = `${cfg.opacity}%`;
    ui.sliderSpacing.value = String(cfg.spacing); ui.czSpacingVal.textContent = `${cfg.spacing}px`;
    ui.sliderJoySens.value = String(Math.round(cfg.joystickSensitivity * 100)); ui.czJoySensVal.textContent = `${cfg.joystickSensitivity.toFixed(2)}x`;
    ui.sliderCamSens.value = String(Math.round(cfg.cameraSensitivity * 100)); ui.czCamSensVal.textContent = `${cfg.cameraSensitivity.toFixed(2)}x`;
  }

  function markAsCustom() {
    saveData.controls.preset = 'custom'; saveData.controls.hasCustom = true;
    saveData.controls.customSnapshot = cloneObj({ joystickSize: saveData.controls.joystickSize, sizes: saveData.controls.sizes, opacity: saveData.controls.opacity, spacing: saveData.controls.spacing, joystickSensitivity: saveData.controls.joystickSensitivity, cameraSensitivity: saveData.controls.cameraSensitivity, positions: saveData.controls.positions });
  }

  function openCustomizeControls(origin) {
    customizeOrigin = origin; customizeSnapshot = cloneObj(saveData.controls); customizeMode = true;
    ui.settingsMenu.classList.add('hidden'); ui.pauseMenu.classList.add('hidden');
    ui.customizeOverlay.classList.remove('hidden'); ui.customizePanel.classList.remove('hidden');
    document.body.classList.add('customize-active'); ui.hud.classList.remove('hidden'); ui.mobileControls.classList.remove('hidden');
    applyControlLayout();
  }

  function closeCustomizeControls(applyChanges) {
    if (!applyChanges && customizeSnapshot) saveData.controls = cloneObj(customizeSnapshot);
    else if (applyChanges) persistSave(saveData);
    customizeMode = false; draggingCtrl = null;
    ui.customizeOverlay.classList.add('hidden'); document.body.classList.remove('customize-active');
    if (!IS_MOBILE) ui.mobileControls.classList.add('hidden');
    if (customizeOrigin === 'pause') ui.pauseMenu.classList.remove('hidden');
    else ui.settingsMenu.classList.remove('hidden');
    applyControlLayout();
  }

  ui.btnPauseCustomize.addEventListener('click', () => openCustomizeControls('pause'));
  ui.btnOpenCustomize.addEventListener('click', () => openCustomizeControls('settings'));
  ui.btnCustomizeApply.addEventListener('click', () => closeCustomizeControls(true));
  ui.btnCzSave.addEventListener('click', () => closeCustomizeControls(true));
  ui.btnCustomizeCancel.addEventListener('click', () => closeCustomizeControls(false));
  ui.btnCustomizeTogglePanel.addEventListener('click', () => {
    const h = ui.customizePanel.classList.toggle('hidden');
    ui.btnCustomizeTogglePanel.textContent = h ? 'Tampilkan Panel' : 'Sembunyikan Panel';
  });
  ui.btnCzEditPos.addEventListener('click', () => { ui.customizePanel.classList.add('hidden'); ui.btnCustomizeTogglePanel.textContent = 'Tampilkan Panel'; });
  ui.btnCzPreview.addEventListener('click', () => { ui.customizePanel.classList.add('hidden'); ui.btnCustomizeTogglePanel.textContent = 'Tampilkan Panel'; });
  ui.btnCzReset.addEventListener('click', () => { saveData.controls = defaultControlsConfig(); applyControlLayout(); persistSave(saveData); });

  document.querySelectorAll('.preset-btn').forEach((btn) => btn.addEventListener('click', () => {
    const p = btn.dataset.preset;
    if (saveData.controls.hasCustom && saveData.controls.preset === 'custom' && p !== 'custom') {
      pendingPreset = p; ui.presetConfirm.classList.remove('hidden'); return;
    }
    if (CONTROL_PRESETS[p]) { saveData.controls = { ...saveData.controls, ...cloneObj(CONTROL_PRESETS[p]), preset: p }; applyControlLayout(); }
  }));
  ui.btnPresetYes.addEventListener('click', () => {
    ui.presetConfirm.classList.add('hidden');
    if (pendingPreset && CONTROL_PRESETS[pendingPreset]) {
      saveData.controls = { ...saveData.controls, ...cloneObj(CONTROL_PRESETS[pendingPreset]), preset: pendingPreset };
      applyControlLayout();
    }
    pendingPreset = null;
  });
  ui.btnPresetNo.addEventListener('click', () => { ui.presetConfirm.classList.add('hidden'); pendingPreset = null; });

  document.querySelectorAll('.target-btn').forEach((btn) => btn.addEventListener('click', () => { selectedTarget = btn.dataset.target; applyControlLayout(); }));
  ui.sliderBtnSize.addEventListener('input', (e) => { saveData.controls.sizes[selectedTarget] = Number(e.target.value); markAsCustom(); applyControlLayout(); });
  ui.sliderJoySize.addEventListener('input', (e) => { saveData.controls.joystickSize = Number(e.target.value); markAsCustom(); applyControlLayout(); });
  ui.sliderOpacity.addEventListener('input', (e) => { saveData.controls.opacity = Number(e.target.value); markAsCustom(); applyControlLayout(); });
  ui.sliderSpacing.addEventListener('input', (e) => { saveData.controls.spacing = Number(e.target.value); markAsCustom(); applyControlLayout(); });
  ui.sliderJoySens.addEventListener('input', (e) => { saveData.controls.joystickSensitivity = Number(e.target.value) / 100; markAsCustom(); applyControlLayout(); });
  ui.sliderCamSens.addEventListener('input', (e) => { saveData.controls.cameraSensitivity = Number(e.target.value) / 100; markAsCustom(); applyControlLayout(); });

  Object.entries(ctrlElements).forEach(([key, el]) => {
    el.addEventListener('pointerdown', (e) => {
      if (!customizeMode) return;
      e.preventDefault(); e.stopPropagation();
      draggingCtrl = key; dragPointerId = e.pointerId;
      try { el.setPointerCapture(e.pointerId); } catch {}
      el.classList.add('dragging');
      const r = el.getBoundingClientRect();
      dragOffset.x = r.left + r.width / 2 - e.clientX; dragOffset.y = r.top + r.height / 2 - e.clientY;
      ui.dragCtrlName.textContent = CONTROL_LABELS[key] || key; ui.customizeDragIndicator.classList.remove('hidden');
    });
    el.addEventListener('pointermove', (e) => {
      if (!customizeMode || draggingCtrl !== key || e.pointerId !== dragPointerId) return;
      e.preventDefault();
      const pos = clampControlCenter(key, e.clientX + dragOffset.x, e.clientY + dragOffset.y);
      saveData.controls.positions[getOrientationKey()][key] = { x: pos.x / window.innerWidth, y: pos.y / window.innerHeight };
      el.style.left = `${pos.x}px`; el.style.top = `${pos.y}px`;
      ui.dragCtrlCoords.textContent = `${Math.round((pos.x / window.innerWidth) * 100)}% · ${Math.round((pos.y / window.innerHeight) * 100)}%`;
      markAsCustom();
    });
    const endD = (e) => {
      if (draggingCtrl !== key || e.pointerId !== dragPointerId) return;
      el.classList.remove('dragging'); try { el.releasePointerCapture(e.pointerId); } catch {}
      draggingCtrl = null; ui.customizeDragIndicator.classList.add('hidden');
    };
    el.addEventListener('pointerup', endD); el.addEventListener('pointercancel', endD);
  });

  // -------------------------------------------------------------------------
  // Gameplay Inputs (Desktop + Multi-Touch Mobile)
  // -------------------------------------------------------------------------
  window.addEventListener('keydown', (e) => {
    if (customizeMode) { if (e.key === 'Escape') closeCustomizeControls(false); return; }
    const k = e.key.toLowerCase();
    keys[k] = true;
    if (k === 'm' && mode === 'playing') { renderMap(); ui.mapModal.classList.toggle('hidden'); }
    if (k === 'r' && mode === 'playing') toggleDrone();
    if (e.key === 'Tab' && mode === 'playing') { e.preventDefault(); renderDatabase(); ui.dbModal.classList.toggle('hidden'); }
    if (['1', '2', '3', '4', '5'].includes(k) && mode === 'playing') {
      const modes = ['ENVIRONMENT', 'MINERAL', 'ANOMALY', 'STRUCTURE', 'LIFEFORM'];
      activeScanMode = modes[Number(k) - 1];
      document.querySelectorAll('.scan-mode-btn[data-scan-mode]').forEach((b) => b.classList.toggle('active', b.dataset.scanMode === activeScanMode));
    }
    if (e.code === 'Space' && mode === 'playing' && playMode === 'foot' && isGrounded) {
      e.preventDefault(); playerVel.y = 7.4; isGrounded = false;
    }
    if (k === 'e' && mode === 'playing') triggerInteract();
    if (e.key === 'Escape') {
      if (!ui.mapModal.classList.contains('hidden')) ui.mapModal.classList.add('hidden');
      else if (!ui.dbModal.classList.contains('hidden')) ui.dbModal.classList.add('hidden');
      else if (!ui.missionsModal.classList.contains('hidden')) ui.missionsModal.classList.add('hidden');
      else if (!ui.settingsMenu.classList.contains('hidden')) ui.btnCloseSettings.click();
      else if (mode === 'playing') openPause();
      else if (mode === 'paused') resumeGame();
    }
  });
  window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });

  renderer.domElement.addEventListener('mousedown', () => { if (mode === 'playing' && !customizeMode) { sound.unlock(); pointerDragging = true; } });
  window.addEventListener('mouseup', () => { pointerDragging = false; });
  window.addEventListener('mousemove', (e) => {
    if (mode !== 'playing' || customizeMode) return;
    if (pointerLockActive || pointerDragging) {
      const sens = saveData.controls.cameraSensitivity || 1.0;
      camYaw -= e.movementX * 0.0042 * sens;
      camPitch = clamp(camPitch + e.movementY * 0.0036 * sens, -0.18, 1.05);
    }
  });

  // Mobile Joystick & Look (Pointer Events)
  ui.ctrlJoystick.addEventListener('pointerdown', (e) => {
    if (customizeMode || mode !== 'playing') return;
    e.preventDefault(); e.stopPropagation(); sound.unlock();
    if (joystickId !== null) return;
    joystickId = e.pointerId; try { ui.ctrlJoystick.setPointerCapture(e.pointerId); } catch {}
    const r = ui.joystickBase.getBoundingClientRect(); joystickOrigin.x = r.left + r.width / 2; joystickOrigin.y = r.top + r.height / 2;
  });
  ui.ctrlJoystick.addEventListener('pointermove', (e) => {
    if (customizeMode || e.pointerId !== joystickId) return;
    e.preventDefault();
    const dx = e.clientX - joystickOrigin.x, dy = e.clientY - joystickOrigin.y, maxR = Math.max(30, saveData.controls.joystickSize * 0.4);
    const d = Math.min(Math.hypot(dx, dy), maxR), a = Math.atan2(dy, dx);
    const ox = Math.cos(a) * d, oy = Math.sin(a) * d;
    ui.joystickStick.style.transform = `translate(${ox}px, ${oy}px)`;
    const sens = saveData.controls.joystickSensitivity || 1.0;
    joystickVec.x = clamp((ox / maxR) * sens, -1, 1); joystickVec.y = clamp((oy / maxR) * sens, -1, 1);
  });
  const endJoy = (e) => { if (e.pointerId !== joystickId) return; joystickId = null; joystickVec.x = 0; joystickVec.y = 0; ui.joystickStick.style.transform = 'translate(0,0)'; };
  ui.ctrlJoystick.addEventListener('pointerup', endJoy); ui.ctrlJoystick.addEventListener('pointercancel', endJoy);

  ui.touchLookZone.addEventListener('pointerdown', (e) => { if (customizeMode || mode !== 'playing' || touchLookId !== null) return; sound.unlock(); touchLookId = e.pointerId; touchLookLast.x = e.clientX; touchLookLast.y = e.clientY; });
  ui.touchLookZone.addEventListener('pointermove', (e) => {
    if (customizeMode || mode !== 'playing' || e.pointerId !== touchLookId) return;
    e.preventDefault();
    const dx = e.clientX - touchLookLast.x, dy = e.clientY - touchLookLast.y; touchLookLast.x = e.clientX; touchLookLast.y = e.clientY;
    const sens = saveData.controls.cameraSensitivity || 1.0;
    camYaw -= dx * 0.0065 * sens; camPitch = clamp(camPitch + dy * 0.0055 * sens, -0.18, 1.05);
  });
  const endLook = (e) => { if (e.pointerId === touchLookId) touchLookId = null; };
  ui.touchLookZone.addEventListener('pointerup', endLook); ui.touchLookZone.addEventListener('pointercancel', endLook);

  ui.btnMobileInteract.addEventListener('pointerdown', (e) => { if (customizeMode || mode !== 'playing') return; e.preventDefault(); e.stopPropagation(); triggerInteract(); });
  ui.btnMobileJump.addEventListener('pointerdown', (e) => { if (customizeMode || mode !== 'playing') return; e.preventDefault(); e.stopPropagation(); if (playMode === 'foot' && isGrounded) { playerVel.y = 7.4; isGrounded = false; } });
  ui.btnMobileSprint.addEventListener('pointerdown', (e) => { if (customizeMode || mode !== 'playing') return; e.preventDefault(); e.stopPropagation(); mobileSprint = !mobileSprint; ui.btnMobileSprint.classList.toggle('active', mobileSprint); });

  const handleResize = () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); applyControlLayout(); };
  window.addEventListener('resize', handleResize);
  window.addEventListener('orientationchange', () => setTimeout(handleResize, 120));

  // -------------------------------------------------------------------------
  // Main Loop
  // -------------------------------------------------------------------------
  const clock = new THREE.Clock();
  const desiredCam = new THREE.Vector3(), curCam = new THREE.Vector3(0, 10, 26), lookAtVec = new THREE.Vector3();

  function getMoveInput() {
    let ix = (keys['d'] || keys['arrowright'] ? 1 : 0) - (keys['a'] || keys['arrowleft'] ? 1 : 0);
    let iz = (keys['s'] || keys['arrowdown'] ? 1 : 0) - (keys['w'] || keys['arrowup'] ? 1 : 0);
    if (Math.hypot(joystickVec.x, joystickVec.y) > 0.08) { ix += joystickVec.x; iz += joystickVec.y; }
    return { ix, iz, mag: Math.min(1, Math.hypot(ix, iz)) };
  }

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    // Weather cycle
    weatherTimer += dt;
    if (weatherTimer > 65) { weatherTimer = 0; weatherIdx = (weatherIdx + 1) % WEATHERS.length; ui.weatherBadge.textContent = WEATHERS[weatherIdx].name; }
    const wCfg = WEATHERS[weatherIdx];
    scene.fog.density = lerp(scene.fog.density, wCfg.fog, Math.min(1, dt * 0.4));

    // Ambient snow, Jupiter, anomalies, gates, tower
    skyJupiter.rotation.y += dt * 0.01;
    orbitEuropa.rotation.y += dt * 0.04;
    orbitJupiter.rotation.y += dt * 0.012;
    // GPU Particles uniform update (zero CPU vertex loop!)
    gpuSnowUniforms.uTime.value = t;
    gpuSnowUniforms.uWind.value = wCfg.wind * 1.4;
    gpuSnowUniforms.uSpeed.value = wCfg.snowMul;

    // Volumetric mist & cryovolcanic plume drift
    if (volumetricGroup.visible) {
      mistSprites.forEach((m) => { m.sp.position.x = m.baseX + Math.sin(t * 0.18 + m.phase) * m.amp; });
      plumes.forEach((p) => {
        const cycle = (t * 0.22 + p.off) % 1.0;
        p.sp.position.set(p.px + Math.sin(t * 0.6 + p.off * 6) * (cycle * 4), p.baseY + cycle * 28, p.pz);
        const sc = 5 + cycle * 18;
        p.sp.scale.set(sc, sc * 1.15, 1);
        p.sp.material.opacity = (1.0 - cycle) * 0.24;
      });
    }

    // V3.1 Speed-based Motion Blur intensity (zero when standing still or disabled!)
    if (saveData.settings.motionBlur && mode === 'playing') {
      let spdMag = 0;
      if (playMode === 'foot') spdMag = Math.max(0, Math.hypot(playerVel.x, playerVel.z) - 6.8) / 14;
      else if (playMode === 'rover') spdMag = Math.abs(roverSpeed) / 22;
      else if (playMode === 'flight') spdMag = Math.abs(shipSpeed) / 36;
      else if (playMode === 'drone') spdMag = 0.12;
      document.documentElement.style.setProperty('--blur-strength', clamp(spdMag, 0, 0.72).toFixed(3));
    } else {
      document.documentElement.style.setProperty('--blur-strength', '0');
    }

    anomalyMeshes.forEach((a) => { a.core.rotation.y += dt * 1.1; a.ring.rotation.y -= dt * 0.8; a.core.position.y = 1.9 + Math.sin(t * 2 + a.offset) * 0.25; });
    discoveryMeshes.forEach((d) => { d.mesh.rotation.y += dt * 1.4; d.mesh.position.y = 1.35 + Math.sin(t * 2.5 + d.offset) * 0.2; });
    holoCore.rotation.y += dt * 0.9; holoRing.rotation.z -= dt * 0.6;
    const openX = saveData.facilityUnlocked ? 2.55 : 0;
    doorLeft.position.x = lerp(doorLeft.position.x, -1.38 - openX, dt * 2.5);
    doorRight.position.x = lerp(doorRight.position.x, 1.38 + openX, dt * 2.5);
    towerRing1.rotation.y += dt * (saveData.towerActivated ? 2.6 : 0.65);
    towerRing2.rotation.y -= dt * (saveData.towerActivated ? 3.2 : 0.9);
    thrusterGlowMat.opacity = shipEngineOn ? 0.65 + Math.sin(t * 24) * 0.15 : 0.08;

    if (mode === 'playing') {
      saveData.elapsedSeconds += dt;
      const inp = getMoveInput();

      if (playMode === 'foot') {
        const running = inp.mag > 0.1 && (keys['shift'] || mobileSprint);
        const spd = running ? 11.2 : 6.4;
        if (inp.mag > 0.05) {
          const sinY = Math.sin(camYaw), cosY = Math.cos(camYaw);
          const mx = (inp.ix * cosY + inp.iz * sinY) / Math.max(1, Math.hypot(inp.ix, inp.iz));
          const mz = (-inp.ix * sinY + inp.iz * cosY) / Math.max(1, Math.hypot(inp.ix, inp.iz));
          playerVel.x = lerp(playerVel.x, mx * spd * inp.mag, dt * 10);
          playerVel.z = lerp(playerVel.z, mz * spd * inp.mag, dt * 10);
          playerFacing = smoothAngleLerp(playerFacing, Math.atan2(playerVel.x, playerVel.z), dt * 12);
        } else { playerVel.x = lerp(playerVel.x, 0, dt * 12); playerVel.z = lerp(playerVel.z, 0, dt * 12); }
        const np = resolveCollisions(playerPos.x + playerVel.x * dt, playerPos.z + playerVel.z * dt, playerPos.y);
        playerPos.x = np.x; playerPos.z = np.z;
        const gy = getTerrainHeight(playerPos.x, playerPos.z);
        if (!isGrounded) { playerVel.y -= 18.5 * dt; playerPos.y += playerVel.y * dt; if (playerPos.y <= gy) { playerPos.y = gy; playerVel.y = 0; isGrounded = true; } }
        else playerPos.y = lerp(playerPos.y, gy, dt * 16);
        player.root.position.copy(playerPos); player.root.rotation.y = playerFacing;

        const hs = Math.hypot(playerVel.x, playerVel.z);
        if (hs > 0.4 && isGrounded) {
          animTime += dt * (running ? 11.5 : 7.6);
          const sw = Math.sin(animTime);
          player.leftLeg.rotation.x = sw * 0.65; player.rightLeg.rotation.x = -sw * 0.65;
          player.leftArm.rotation.x = -sw * 0.5; player.rightArm.rotation.x = sw * 0.5;
          if (Math.sign(sw) !== lastFootstepPhase && Math.abs(sw) > 0.72) { lastFootstepPhase = Math.sign(sw); sound.playFootstep(running); }
        } else {
          player.leftLeg.rotation.x = lerp(player.leftLeg.rotation.x, 0, dt * 10);
          player.rightLeg.rotation.x = lerp(player.rightLeg.rotation.x, 0, dt * 10);
        }
        desiredCam.set(playerPos.x + Math.sin(camYaw) * Math.cos(camPitch) * 6.8, Math.max(getTerrainHeight(playerPos.x, playerPos.z) + 1.1, playerPos.y + Math.sin(camPitch) * 6.8 + 2.2), playerPos.z + Math.cos(camYaw) * Math.cos(camPitch) * 6.8);
        lookAtVec.set(playerPos.x, playerPos.y + 1.7, playerPos.z);
      } else if (playMode === 'rover') {
        const accel = -inp.iz * 14;
        const steer = -inp.ix * 1.9;
        if (saveData.roverEnergy > 0.5 || Math.abs(accel) < 0.1) {
          roverSpeed = lerp(roverSpeed, accel, dt * 3.5);
          if (Math.abs(roverSpeed) > 0.4) {
            roverRot += steer * Math.sign(roverSpeed) * dt;
            saveData.roverEnergy = clamp(saveData.roverEnergy - dt * 0.9, 0, 100);
          } else saveData.roverEnergy = clamp(saveData.roverEnergy + dt * 2.2, 0, 100);
        } else roverSpeed = lerp(roverSpeed, 0, dt * 4);
        const step = roverSpeed * dt;
        roverPos.x = clamp(roverPos.x + Math.sin(roverRot) * step, -PLAY_RADIUS, PLAY_RADIUS);
        roverPos.z = clamp(roverPos.z + Math.cos(roverRot) * step, -PLAY_RADIUS, PLAY_RADIUS);
        saveData.roverDistance += Math.abs(step);
        const rgy = getTerrainHeight(roverPos.x, roverPos.z);
        roverPos.y = lerp(roverPos.y, rgy, dt * 12);
        roverGroup.position.copy(roverPos); roverGroup.rotation.y = roverRot;
        const slopePitch = (getTerrainHeight(roverPos.x + Math.sin(roverRot) * 1.5, roverPos.z + Math.cos(roverRot) * 1.5) - getTerrainHeight(roverPos.x - Math.sin(roverRot) * 1.5, roverPos.z - Math.cos(roverRot) * 1.5)) * 0.18;
        roverBody.rotation.x = lerp(roverBody.rotation.x, -slopePitch, dt * 8);
        roverWheels.forEach((wh) => wh.rotation.x += step * 2.2);
        ui.roverSpd.textContent = `${Math.abs(Math.round(roverSpeed))} m/s`;
        ui.roverEnergy.textContent = `${Math.round(saveData.roverEnergy)}%`;
        ui.roverDist.textContent = `${Math.round(saveData.roverDistance)}m`;
        if (roverHoodCam) {
          desiredCam.set(roverPos.x + Math.sin(roverRot) * 0.8, roverPos.y + 2.2, roverPos.z + Math.cos(roverRot) * 0.8);
          lookAtVec.set(roverPos.x + Math.sin(roverRot) * 14, roverPos.y + 1.5, roverPos.z + Math.cos(roverRot) * 14);
        } else {
          desiredCam.set(roverPos.x - Math.sin(roverRot) * 8.5, roverPos.y + 4.4, roverPos.z - Math.cos(roverRot) * 8.5);
          lookAtVec.set(roverPos.x, roverPos.y + 1.4, roverPos.z);
        }
      } else if (playMode === 'drone') {
        if (droneReturning) {
          const dir = new THREE.Vector3(playerPos.x - dronePos.x, (playerPos.y + 2.2) - dronePos.y, playerPos.z - dronePos.z);
          if (dir.length() < 2.4) { playMode = 'foot'; syncModeHUDs(); droneReturning = false; }
          else { dir.normalize(); dronePos.addScaledVector(dir, 14 * dt); }
        } else {
          const sinY = Math.sin(camYaw), cosY = Math.cos(camYaw);
          const mx = (inp.ix * cosY + inp.iz * sinY), mz = (-inp.ix * sinY + inp.iz * cosY);
          dronePos.x = clamp(dronePos.x + mx * 16 * dt, -PLAY_RADIUS, PLAY_RADIUS);
          dronePos.z = clamp(dronePos.z + mz * 16 * dt, -PLAY_RADIUS, PLAY_RADIUS);
          if (keys[' '] || droneUpHold) dronePos.y += 10 * dt;
          if (keys['c'] || droneDownHold) dronePos.y -= 10 * dt;
          dronePos.y = clamp(dronePos.y, getTerrainHeight(dronePos.x, dronePos.z) + 1.2, 55);
          droneBattery = clamp(droneBattery - dt * 0.85, 0, 100);
          if (droneBattery <= 1) droneReturning = true;
        }
        droneGroup.position.copy(dronePos); drRing.rotation.z += dt * 4.5;
        ui.droneBattery.textContent = `${Math.round(droneBattery)}%`;
        ui.droneDist.textContent = `${Math.round(dronePos.distanceTo(playerPos))}m`;
        ui.droneAlt.textContent = `${Math.round(dronePos.y - getTerrainHeight(dronePos.x, dronePos.z))}m`;
        desiredCam.set(dronePos.x + Math.sin(camYaw) * 5.2, dronePos.y + 2.2, dronePos.z + Math.cos(camYaw) * 5.2);
        lookAtVec.copy(dronePos);
      } else if (playMode === 'cockpit' || playMode === 'flight') {
        if (shipEngineOn) {
          const boost = keys['shift'] || flightBoostHold ? 1.8 : (flightSlowHold ? 0.45 : 1.0);
          if (keys[' '] || flightUpHold) shipAlt += 10 * dt;
          if (keys['c'] || flightDownHold) shipAlt = Math.max(0, shipAlt - 10 * dt);
          if (shipAlt < 2 && (keys['w'] || inp.iz < -0.2)) shipAlt += 4 * dt;
          shipHeading -= inp.ix * 1.4 * dt;
          shipSpeed = lerp(shipSpeed, -inp.iz * 24 * boost, dt * 3);
          shipPos.x = clamp(shipPos.x + Math.sin(shipHeading) * shipSpeed * dt, -PLAY_RADIUS, PLAY_RADIUS);
          shipPos.z = clamp(shipPos.z + Math.cos(shipHeading) * shipSpeed * dt, -PLAY_RADIUS, PLAY_RADIUS);
        }
        shipPos.y = getTerrainHeight(shipPos.x, shipPos.z) + shipAlt;
        shipGroup.position.copy(shipPos); shipGroup.rotation.y = shipHeading;
        ui.flightPhaseLabel.textContent = shipEngineOn ? (shipAlt > 1 ? 'TERBANG' : 'SIAP LEPAS LANDAS') : 'KOKPIT';
        ui.flightAlt.textContent = `${Math.round(shipAlt)}m`;
        ui.flightSpd.textContent = `${Math.abs(Math.round(shipSpeed))} m/s`;
        ui.flightEng.textContent = shipEngineOn ? 'ON' : 'OFF';
        ui.btnFlightLand.classList.toggle('hidden', shipAlt < 1.5);
        desiredCam.set(shipPos.x - Math.sin(shipHeading) * 14, shipPos.y + 6.5, shipPos.z - Math.cos(shipHeading) * 14);
        lookAtVec.set(shipPos.x, shipPos.y + 2.5, shipPos.z);
      }

      if (playMode !== 'orbit') {
        // Interactable proximity check
        let best = null, bd = Infinity;
        for (const it of interactables) {
          if (!it.enabled()) continue;
          const d = playerPos.distanceTo(it.pos);
          if (d < it.radius && d < bd) { best = it; bd = d; }
        }
        activeInteractable = best;
        if (playMode === 'foot' && best && !scanningTarget) {
          ui.interactTitle.textContent = best.title; ui.interactAction.textContent = best.actionLabel;
          ui.interactPrompt.classList.remove('hidden'); ui.btnMobileInteract.classList.remove('hidden');
        } else { ui.interactPrompt.classList.add('hidden'); if (!customizeMode) ui.btnMobileInteract.classList.add('hidden'); }

        if (scanningTarget) {
          scanProgress += dt / SCAN_DURATION; scanTickTimer += dt;
          if (scanTickTimer > 0.25) { scanTickTimer = 0; sound.playScanTick(scanProgress); }
          ui.scannerPercent.textContent = `${Math.min(100, Math.round(scanProgress * 100))}%`;
          ui.scannerArc.style.strokeDashoffset = String(SCAN_CIRCUMFERENCE * (1 - Math.min(1, scanProgress)));
          if (scanProgress >= 1) {
            const fin = scanningTarget; scanningTarget = null; scanProgress = 0; ui.scannerUi.classList.add('hidden');
            if (fin.type === 'anomaly' && !saveData.scannedAnomalies.includes(fin.id)) {
              saveData.scannedAnomalies.push(fin.id);
              addResearchEntry({ id: fin.id, name: fin.title, type: 'ANOMALY', location: ui.locationName.textContent, desc: fin.lore, data: '14 Hz pulse' });
              sound.playScanComplete(); updateWorldVisualState(); updateMissionUI(); persistSave(saveData);
              showMessage(`ANOMALI (${saveData.scannedAnomalies.length}/5)`, fin.title, fin.lore, 6000);
            } else if (fin.type === 'discovery' && !saveData.discoveries.includes(fin.id)) {
              saveData.discoveries.push(fin.id);
              addResearchEntry({ id: fin.id, name: fin.title, type: fin.scanType, location: ui.locationName.textContent, desc: fin.lore, data: 'Tersimpan' });
              sound.playDiscovery(); updateWorldVisualState(); persistSave(saveData);
              showMessage('PENEMUAN BARU', fin.title, fin.lore, 6000);
            }
          }
        }

        curCam.lerp(desiredCam, Math.min(1, dt * 8));
        camera.position.copy(curCam);
        camera.lookAt(lookAtVec);
        updateRegionAndWaypoint();
      }

      saveThrottle += dt;
      if (saveThrottle > 4.5) {
        saveThrottle = 0;
        saveData.playerPos = { x: Number(playerPos.x.toFixed(2)), z: Number(playerPos.z.toFixed(2)) };
        saveData.shipPos = { x: Number(shipPos.x.toFixed(2)), y: 0, z: Number(shipPos.z.toFixed(2)) };
        saveData.roverPos = { x: Number(roverPos.x.toFixed(2)), z: Number(roverPos.z.toFixed(2)), rot: roverRot };
        persistSave(saveData);
      }
    } else if (mode === 'menu') {
      const a = t * 0.14;
      camera.position.set(Math.sin(a) * 38, 15, Math.cos(a) * 34 - 16);
      camera.lookAt(0, 6, -34);
    } else if (mode === 'ending') {
      endingTimer += dt;
      const a = endingTimer * 0.4;
      camera.position.set(towerX + Math.sin(a) * 30, towerY + 15 + endingTimer * 0.5, towerZ + Math.cos(a) * 30);
      camera.lookAt(towerX, towerY + 15, towerZ);
      if (endingTimer > 4.8) {
        mode = 'complete'; ui.hud.classList.add('hidden');
        ui.statAnomalies.textContent = `${saveData.scannedAnomalies.length}/5`;
        ui.statTime.textContent = formatTime(saveData.elapsedSeconds);
        ui.statDiscoveries.textContent = `${saveData.discoveries.length}/${DISCOVERY_DEFS.length}`;
        ui.completeScreen.classList.remove('hidden');
      }
    }

    // V3.5 Survival tick (only when actively exploring)
    if (mode === 'playing' && playMode !== 'orbit') {
      const o2Cap = 1 + (saveData.upgrades.oxygenTank - 1) * 0.25;
      const inSafeZone = Math.hypot(playerPos.x - shipPos.x, playerPos.z - shipPos.z) < 12 || Math.hypot(playerPos.x, playerPos.z + 46) < 14;
      if (inSafeZone) {
        saveData.survival.oxygen = Math.min(100, saveData.survival.oxygen + dt * 12);
        saveData.survival.energy = Math.min(100, saveData.survival.energy + dt * 10);
      } else {
        saveData.survival.oxygen = Math.max(5, saveData.survival.oxygen - (dt * 0.45) / o2Cap);
        saveData.survival.energy = Math.max(10, saveData.survival.energy - dt * 0.22);
        saveData.survival.condition = Math.max(25, saveData.survival.condition - dt * 0.08);
      }
      saveData.survival.radiation = Math.round(activeSubZone === 'ancient' ? 42 : Math.hypot(playerPos.x - 62, playerPos.z + 96) < 28 ? 35 : 8);
      ui.barO2.style.width = `${saveData.survival.oxygen}%`;
      ui.valO2.textContent = `${Math.round(saveData.survival.oxygen)}%`;
      ui.barPwr.style.width = `${saveData.survival.energy}%`;
      ui.valPwr.textContent = `${Math.round(saveData.survival.energy)}%`;
      ui.barSuit.style.width = `${saveData.survival.condition}%`;
      ui.valSuit.textContent = `${Math.round(saveData.survival.condition)}%`;
      ui.barRad.style.width = `${clamp(saveData.survival.radiation, 5, 100)}%`;
      ui.valRad.textContent = saveData.survival.radiation > 30 ? 'HIGH' : saveData.survival.radiation > 18 ? 'MED' : 'LOW';
      ui.valTemp.textContent = activeSubZone === 'ocean' ? '-2°' : '-162°';
    }

    // Animate Subsurface Organisms & NPCs
    orgMeshes.forEach((o) => {
      o.group.position.y = o.def.y + Math.sin(t * 1.4 + o.offset) * 0.7;
      o.body.rotation.y += dt * 0.8;
    });
    ancientRing.rotation.z += dt * 0.5;
    npcMeshes.forEach((n) => {
      n.group.position.y = n.baseY + Math.sin(t * 1.9 + n.offset) * 0.03;
      if (n.head) n.head.rotation.y = Math.sin(t * 0.8 + n.offset) * 0.22;
      if (n.rightArm) n.rightArm.rotation.x = Math.sin(t * 1.6 + n.offset) * 0.16 - 0.25;
      if (n.leftArm) n.leftArm.rotation.x = Math.sin(t * 1.4 + n.offset + 1.2) * 0.08;
    });
    if (typeof ancientRing2 !== 'undefined') ancientRing2.rotation.y += dt * 0.65;
    if (typeof nexusCrystal !== 'undefined') { nexusCrystal.rotation.y -= dt * 0.8; nexusCrystal.position.y = 6.8 + Math.sin(t * 1.7) * 0.25; }

    // Render active scene (Orbit / Subsurface / Surface)
    if (playMode === 'orbit') {
      camera.position.set(Math.sin(camYaw) * 62, 16 + Math.sin(camPitch) * 28, Math.cos(camYaw) * 62);
      camera.lookAt(0, -14, 0);
      renderer.render(orbitScene, camera);
    } else if (activeSubZone !== 'surface') {
      if (mode === 'playing') {
        const inp = getMoveInput();
        subPlayerPos.x = clamp(subPlayerPos.x + (inp.ix * Math.cos(camYaw) + inp.iz * Math.sin(camYaw)) * 9 * dt, -52, 52);
        subPlayerPos.z = clamp(subPlayerPos.z + (-inp.ix * Math.sin(camYaw) + inp.iz * Math.cos(camYaw)) * 9 * dt, -52, 52);
        if (keys[' '] || swimUpHold) subPlayerPos.y = Math.min(13.5, subPlayerPos.y + 7 * dt);
        if (keys['c'] || swimDownHold) subPlayerPos.y = Math.max(1.5, subPlayerPos.y - 7 * dt);
        ui.uwDepth.textContent = `${Math.max(1, Math.round(15 - subPlayerPos.y))}m`;
      }
      camera.position.set(subPlayerPos.x + Math.sin(camYaw) * 6.5, subPlayerPos.y + 2.2, subPlayerPos.z + Math.cos(camYaw) * 6.5);
      camera.lookAt(subPlayerPos);
      renderer.render(subScene, camera);
    } else {
      renderer.render(scene, camera);
    }

    // Real-Time FPS Counter — recorded right after renderer.render() completes!
    if (saveData.settings.showFps !== false) {
      fpsCounter.recordFrame(performance.now());
    }
  }

  // -------------------------------------------------------------------------
  // V3.5 Feature Bindings (FPS Toggle, Lab, Base Build, Upgrade, Subsurface)
  // -------------------------------------------------------------------------
  function syncFpsVisibility() {
    const show = saveData.settings.showFps !== false;
    ui.fpsCounter.classList.toggle('hidden', !show);
    if (ui.toggleFpsCounter) ui.toggleFpsCounter.checked = show;
    if (show) fpsCounter.reset();
  }
  syncFpsVisibility();
  if (ui.toggleFpsCounter) ui.toggleFpsCounter.addEventListener('change', (e) => {
    saveData.settings.showFps = e.target.checked;
    syncFpsVisibility();
    persistSave(saveData);
  });

  // Subsurface Selector & Underwater controls
  ui.btnHudSubsurface.addEventListener('click', () => ui.subsurfaceModal.classList.remove('hidden'));
  ui.btnCloseSubsurface.addEventListener('click', () => ui.subsurfaceModal.classList.add('hidden'));
  document.querySelectorAll('.sub-zone-btn').forEach((btn) => btn.addEventListener('click', () => {
    const z = btn.dataset.zone;
    activeSubZone = z;
    if (z !== 'surface' && !saveData.subsurfaceVisited.includes(z)) saveData.subsurfaceVisited.push(z);
    if (z === 'cavern') subPlayerPos.set(0, 2.2, 16);
    if (z === 'ocean') { subPlayerPos.set(0, 6.5, -10);  }
    if (z === 'ancient') subPlayerPos.set(16, 2.5, -18);
    if (z === 'deeplab') subPlayerPos.set(-18, 2.2, 16);
    ui.underwaterHud.classList.toggle('hidden', z !== 'ocean');
    ui.subsurfaceModal.classList.add('hidden');
    ui.locationName.textContent = z === 'surface' ? 'Situs Pendaratan' : z.toUpperCase();
    sound.playGateOpen();
    persistSave(saveData);
  }));
  ui.btnUwUp.addEventListener('pointerdown', () => swimUpHold = true);
  ui.btnUwUp.addEventListener('pointerup', () => swimUpHold = false);
  ui.btnUwDown.addEventListener('pointerdown', () => swimDownHold = true);
  ui.btnUwDown.addEventListener('pointerup', () => swimDownHold = false);
  ui.btnUwExit.addEventListener('click', () => {
    activeSubZone = 'surface';
    ui.underwaterHud.classList.add('hidden');
    sound.playGateOpen();
  });

  // Advanced Research Laboratory
  function renderLab() {
    ui.labResources.textContent = `Sampel: ${saveData.resources.samples} · Komponen: ${saveData.resources.components} · Kredit Riset: ${saveData.resources.credits}`;
  }
  ui.btnHudLab.addEventListener('click', () => { renderLab(); ui.labModal.classList.remove('hidden'); });
  ui.btnCloseLab.addEventListener('click', () => ui.labModal.classList.add('hidden'));
  ui.btnLabRefill.addEventListener('click', () => {
    saveData.survival = { oxygen: 100, temp: -162, energy: 100, radiation: 5, condition: 100 };
    sound.playScanComplete();
    ui.labOutput.textContent = 'Oksigen, energi suit, dan kondisi perlengkapan berhasil diisi ulang ke 100%.';
    persistSave(saveData);
  });
  document.querySelectorAll('.lab-station-btn').forEach((btn) => btn.addEventListener('click', () => {
    const st = btn.dataset.station;
    if (saveData.resources.samples > 0) {
      saveData.resources.samples--;
      const gain = 25 + (saveData.upgrades.research - 1) * 6;
      saveData.resources.credits += gain;
      if (!saveData.labAnalyzed.includes(st)) saveData.labAnalyzed.push(st);
      addResearchEntry({ id: `lab_${st}`, name: `Analisis ${btn.textContent}`, type: 'RESEARCH', location: 'Research Lab', desc: 'Analisis laboratorium berhasil menemukan jejak biokimia bawah es.', data: `+${gain} Kredit` });
      sound.playTerminal();
      ui.labOutput.textContent = `${btn.textContent}: Analisis selesai! Memperoleh +${gain} Kredit Riset.`;
      renderLab(); persistSave(saveData);
    } else {
      ui.labOutput.textContent = 'Sampel tidak cukup. Pindai organisme/mineral untuk mendapatkan sampel baru.';
    }
  }));

  // Modular Base Building & Management
  function renderBasePanel() {
    let pwr = 60, o2 = 25, sto = 20;
    saveData.builtModules.forEach((m) => {
      const def = BASE_MODULES.find((b) => b.id === m.id);
      if (def) { pwr += def.power; o2 += def.o2; sto += def.storage; }
    });
    ui.baseStats.textContent = `Daya: ${pwr} kW · Oksigen: +${o2} · Penyimpanan: ${sto} · Kredit: ${saveData.resources.credits}`;
    ui.buildModulesGrid.innerHTML = BASE_MODULES.map((m) =>
      `<button class="btn btn-secondary btn-sm" data-build-id="${m.id}" type="button">${m.name} (${m.cost} Kr)</button>`
    ).join('');
    ui.buildModulesGrid.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      const def = BASE_MODULES.find((x) => x.id === b.dataset.buildId);
      if (!def || saveData.resources.credits < def.cost) return;
      saveData.resources.credits -= def.cost;
      const px = playerPos.x + Math.sin(playerFacing) * 8;
      const pz = playerPos.z + Math.cos(playerFacing) * 8;
      saveData.builtModules.push({ id: def.id, name: def.name, x: Math.round(px), z: Math.round(pz), rot: playerFacing });
      rebuildBaseMeshes();
      sound.playGateOpen();
      renderBasePanel(); persistSave(saveData);
    }));
    ui.builtList.innerHTML = saveData.builtModules.map((m, idx) =>
      `<div class="db-card upgrade-row"><span>${m.name} (${m.x}m, ${m.z}m)</span><button class="btn btn-danger btn-sm" data-rm="${idx}" type="button">Hapus</button></div>`
    ).join('');
    ui.builtList.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => {
      saveData.builtModules.splice(Number(b.dataset.rm), 1);
      rebuildBaseMeshes(); renderBasePanel(); persistSave(saveData);
    }));
  }
  ui.btnHudBuild.addEventListener('click', () => { renderBasePanel(); ui.buildModal.classList.remove('hidden'); });
  ui.btnCloseBuild.addEventListener('click', () => ui.buildModal.classList.add('hidden'));

  // Equipment Upgrades
  function renderUpgrades() {
    ui.upgradeResources.textContent = `Kredit Riset: ${saveData.resources.credits} · Komponen: ${saveData.resources.components}`;
    ui.upgradeList.innerHTML = UPGRADE_DEFS.map((u) => {
      const lv = saveData.upgrades[u.id] || 1;
      return `<div class="db-card upgrade-row"><div><strong>${u.name} Lv.${lv}</strong><div class="stat-diff">→ Lv.${lv + 1}: ${u.stat}</div></div><button class="btn btn-primary btn-sm" data-upg="${u.id}" type="button">${u.cost * lv} Kr</button></div>`;
    }).join('');
    ui.upgradeList.querySelectorAll('[data-upg]').forEach((b) => b.addEventListener('click', () => {
      const def = UPGRADE_DEFS.find((x) => x.id === b.dataset.upg);
      const lv = saveData.upgrades[def.id] || 1;
      const cost = def.cost * lv;
      if (saveData.resources.credits < cost) return;
      saveData.resources.credits -= cost;
      saveData.upgrades[def.id] = lv + 1;
      sound.playScanComplete();
      renderUpgrades(); persistSave(saveData);
    }));
  }
  ui.btnHudUpgrade.addEventListener('click', () => { renderUpgrades(); ui.upgradeModal.classList.remove('hidden'); });
  ui.btnCloseUpgrade.addEventListener('click', () => ui.upgradeModal.classList.add('hidden'));
  ui.btnCloseNpc.addEventListener('click', () => ui.npcModal.classList.add('hidden'));

  // Codex category filter buttons
  document.querySelectorAll('#codex-cats .region-chip').forEach((chip) => chip.addEventListener('click', () => {
    activeCodexCat = chip.dataset.cat;
    document.querySelectorAll('#codex-cats .region-chip').forEach((c) => c.classList.toggle('active', c === chip));
    renderDatabase();
  }));

  // =========================================================================
  // V3.5.1 MAIN STORY — THE ECHOES BENEATH (10 Episodes, Dialogues, 3 Endings)
  // =========================================================================
  const STORY_EPISODES = [
    {
      ep: 1, title: 'ARRIVAL: THE SILENT EUROPA', loc: 'Situs Pendaratan',
      obj: 'Temui Dr. Mara Voss dan periksa orientasi awal sebelum menuju menara komunikasi.',
      logId: 'log_01', logTitle: 'Log 01 — Sambutan Ekspedisi 2089',
      cutscene: 'Tahun 2089. Ekspedisi baru tiba di bulan es Europa beberapa bulan setelah tim EUROPA-01 menghilang tanpa jejak. Di cakrawala, Jupiter diam menyaksikan pendaratanmu.',
      lines: [
        { s: 'Dr. Mara Voss', r: 'Chief Scientist', c: '#38bdf8', t: 'Selamat datang di Europa, Specialist. Kita hanya punya jendela cuaca singkat sebelum badai es berikutnya tiba.' },
        { s: 'Jun Park', r: 'Communications Officer', c: '#f472b6', t: 'Dr. Voss! Menara komunikasi lama baru saja memancarkan sinyal darurat... padahal sumber dayanya sudah mati sejak tahun lalu.' },
        { s: 'Dr. Mara Voss', r: 'Chief Scientist', c: '#38bdf8', t: 'Tidak mungkin kebetulan. Selidiki menara lama itu segera. Tetap terhubung melalui radio.' },
      ],
    },
    {
      ep: 2, title: 'DEAD FREQUENCY', loc: 'Mysterious Signal Zone',
      obj: 'Periksa generator menara bersama Tomas & analisis rekaman Dr. Elias Vale.',
      logId: 'log_02', logTitle: 'Log 02 — Dead Frequency (EUROPA-01)',
      cutscene: 'Menara komunikasi tua berdiri membeku di tengah retakan es. Saat generator darurat dinyalakan, rekaman terputus dari Dr. Elias Vale menggema di frekuensi 14 Hz.',
      lines: [
        { s: 'Tomas Rhee', r: 'Chief Engineer', c: '#f59e0b', t: 'Astaga, kabel pendinginnya beku total. Tunggu sebentar... oke, daya darurat aktif! Coba baca transmisi itu, Jun.' },
        { s: 'Dr. Elias Vale (Rekaman)', r: 'EUROPA-01 Leader', c: '#fbbf24', t: '"Whatever is beneath the ice, it knows we\'re here. Sinyal ini bukan berasal dari luar angkasa..."' },
        { s: 'Jun Park', r: 'Communications Officer', c: '#f472b6', t: 'Triangulasi selesai! Sumbernya tepat di bawah lapisan es, tepat di jalur gua Ice Cavern.' },
      ],
    },
    {
      ep: 3, title: 'BELOW THE ICE', loc: 'Ice Cavern (Subsurface)',
      obj: 'Masuk ke Subsurface Europa & petakan kristal geometris bersama Dr. Ilya Petrov.',
      logId: 'log_03', logTitle: 'Log 03 — Pola Geometris Bawah Es',
      cutscene: 'Di bawah permukaan es yang bisu, terowongan kristal biru terbuka ke kedalaman Europa. Getaran ritmis berdenyut mengikuti setiap langkahmu.',
      lines: [
        { s: 'Dr. Ilya Petrov', r: 'Geologist', c: '#a78bfa', t: 'Aku tidak suka spekulasi, tapi kristal ini memiliki sudut simetri yang terlalu sempurna untuk proses geologi alami.' },
        { s: 'Dr. Mara Voss', r: 'Chief Scientist', c: '#38bdf8', t: 'Scanner menunjukkan struktur tersembunyi di ujung lorong. Tandai koordinatnya dan tetap waspada pada suhu.' },
      ],
    },
    {
      ep: 4, title: 'SIGNS OF LIFE', loc: 'Underground Ocean',
      obj: 'Pindai organisme bioluminesens & kumpulkan sampel untuk Dr. Sanaa Okafor.',
      logId: 'log_04', logTitle: 'Log 04 — Resonansi Bioluminesens',
      cutscene: 'Lautan gelap di bawah kerak es ternyata tidak mati. Cahaya hijau, biru, dan ungu berdenyut lembut seperti detak jantung satu ekosistem raksasa.',
      lines: [
        { s: 'Dr. Sanaa Okafor', r: 'Astrobiologist', c: '#34d399', t: 'Luar biasa! Saat scanner memancarkan cahaya, seluruh organisme di sini membalas dengan pola 14 Hz yang persis sama!' },
        { s: 'Dr. Sanaa Okafor', r: 'Astrobiologist', c: '#34d399', t: 'Mereka bukan sekadar makhluk terpisah — mereka saling terhubung melalui jaringan kristal ini.' },
      ],
    },
    {
      ep: 5, title: 'LOST EXPEDITION', loc: 'Abandoned Research Outpost',
      obj: 'Rekonstruksi kejadian pengeboran EUROPA-01 di terminal penelitian lama.',
      logId: 'log_05', logTitle: 'Log 05 — Kesalahan Pengeboran',
      cutscene: 'Di dalam fasilitas lama yang tertutup debu es, terminal yang masih menyala menyimpan kebenaran tentang malam saat EUROPA-01 menghilang.',
      lines: [
        { s: 'Jun Park', r: 'Communications Officer', c: '#f472b6', t: 'Aku berhasil membuka arsip bor EUROPA-01. Mereka tidak sadar telah menembus simpul utama jaringan biologis bawah es.' },
        { s: 'Dr. Mara Voss', r: 'Chief Scientist', c: '#38bdf8', t: 'Lonjakan energi pengeboran memicu gangguan sistem dan memutus komunikasi mereka. Kita harus tahu ke mana Dr. Elias pergi.' },
      ],
    },
    {
      ep: 6, title: 'THE DEEP LABORATORY', loc: 'Deep Research Facility',
      obj: 'Masuki laboratorium bawah laut & temukan fasilitas perlindungan tempat Elias bertahan.',
      logId: 'log_06', logTitle: 'Log 06 — Keputusan Elias Vale',
      cutscene: 'Laboratorium bawah laut masih memancarkan cahaya redup. Konsol yang rusak menunjukkan bahwa sebagian kru berhasil dievakuasi — kecuali satu orang.',
      lines: [
        { s: 'Dr. Elias Vale (Rekaman)', r: 'EUROPA-01 Leader', c: '#fbbf24', t: '"Aku memaksa tim lain naik ke permukaan. Aku tinggal di shelter ini agar penstabil jaringan tidak runtuh sepenuhnya."' },
        { s: 'Dr. Sanaa Okafor', r: 'Astrobiologist', c: '#34d399', t: 'Sinyal biologis shelter itu masih aktif! Dia mungkin masih hidup di dalam.' },
      ],
    },
    {
      ep: 7, title: 'THE RESONANCE', loc: 'Crystal Canyon & Cavern',
      obj: 'Perbaiki tiga perangkat pemancar yang mengganggu jaringan kristal.',
      logId: 'log_07', logTitle: 'Log 07 — Sumber Gangguan',
      cutscene: 'Saat kamu menyesuaikan tiga node resonansi, getaran keras di sekitar kristal mulai mereda. Sinyal darurat perlahan berubah menjadi pola harmonik.',
      lines: [
        { s: 'Tomas Rhee', r: 'Chief Engineer', c: '#f59e0b', t: 'Pemancar lama yang rusak itu terus mengirim pulsa sampah ke bawah es! Tidak heran jaringannya panik.' },
        { s: 'Dr. Sanaa Okafor', r: 'Astrobiologist', c: '#34d399', t: 'Ia tidak pernah menyerang manusia. Selama ini ia hanya mencoba meminta kita menghentikan gangguan itu.' },
      ],
    },
    {
      ep: 8, title: 'THE LIVING ARCHITECTURE', loc: 'Ancient Structure',
      obj: 'Masuki ruang besar Ancient Structure & amati reaksi cincin kristal.',
      logId: 'log_08', logTitle: 'Log 08 — Arsitektur Hidup',
      cutscene: 'Cincin batu dan kristal kuno berputar perlahan, memancarkan cahaya mengikuti detak energimu. Seluruh gua di bawah Europa terhubung ke ruangan ini.',
      lines: [
        { s: 'Dr. Ilya Petrov', r: 'Geologist', c: '#a78bfa', t: 'Aku akui aku salah. Ini bukan reruntuhan mati. Ini adalah sistem biologis dan arsitektur hidup berskala planet.' },
        { s: 'Dr. Mara Voss', r: 'Chief Scientist', c: '#38bdf8', t: 'Pintu ke shelter bawah laut telah terbuka. Saatnya menemukan Dr. Elias Vale.' },
      ],
    },
    {
      ep: 9, title: 'THE LAST TRANSMISSION', loc: 'Shelter Bawah Laut (Deep Lab)',
      obj: 'Temui Dr. Elias Vale di Deep Research Facility & kumpulkan data resonansi pusat.',
      logId: 'log_09', logTitle: 'Log 09 — Reuni di Bawah Es',
      cutscene: 'Di balik kubah perlindungan kaca yang berembun, seorang pria dengan pakaian EUROPA-01 yang lusuh berdiri tersenyum lega melihat cahaya lampu helmmu.',
      lines: [
        { s: 'Dr. Elias Vale', r: 'EUROPA-01 Leader', c: '#fbbf24', t: 'Kurasa aku sudah berhenti menghitung hari... Terima kasih telah datang. Aku menyimpan seluruh kode frekuensi pusat di sini.' },
        { s: 'Dr. Mara Voss', r: 'Chief Scientist', c: '#38bdf8', t: 'Elias! Seluruh tim mendengar suaramu! Kami siap menjemputmu — setelah kamu selesaikan kalibrasi akhir bersama Specialist.' },
      ],
    },
    {
      ep: 10, title: 'FIRST CONTACT', loc: 'Pusat Jaringan Kristal (Ancient Structure)',
      obj: 'Aktifkan perangkat komunikasi pusat & tentukan pilihan akhir umat manusia.',
      logId: 'log_10', logTitle: 'Log 10 — First Contact',
      cutscene: 'Cahaya dari seluruh kristal di bawah Europa mengalir menuju satu titik pusat. Kini, umat manusia harus memilih bagaimana menjawab kehidupan yang telah lama mendiami bulan es ini.',
      lines: [
        { s: 'Dr. Elias Vale', r: 'EUROPA-01 Leader', c: '#fbbf24', t: 'Semua data sudah selaras. Keputusan kini ada di tanganmu, Specialist.' },
        { s: 'Dr. Sanaa Okafor', r: 'Astrobiologist', c: '#34d399', t: 'Apa pun yang kau pilih akan menentukan sejarah hubungan manusia dengan kehidupan di Europa.' },
      ],
      triggersEnding: true,
    },
  ];

  const ENDING_DATA = {
    harmony: {
      title: 'ENDING: HARMONY',
      text: 'Kamu menyelaraskan perangkat manusia dengan jaringan organisme melalui energi rendah yang stabil. Cahaya lembut biru-hijau menyebar ke seluruh samudra bawah es, menandai keseimbangan damai antara sains dan kehidupan Europa.',
    },
    silence: {
      title: 'ENDING: SILENCE',
      text: 'Kamu memutuskan seluruh pemancar dan mengisolasi fasilitas manusia. Gangguan pun lenyap, dan jaringan kristal kembali tertidur tenang di bawah es. Ekspedisi bersumpah melindungi Europa dari campur tangan berlebih.',
    },
    contact: {
      title: 'ENDING: CONTACT',
      text: 'Kamu membuka jalur komunikasi penelitian jangka panjang secara hati-hati. Pola cahaya berbalas teratur dari kedalaman es, membuka era baru dialog ilmiah antara umat manusia dan ekosistem cerdas Europa.',
    },
  };

  let activeStoryTab = 'episodes';
  let activeDlgLines = [];
  let activeDlgIdx = 0;
  let activeDlgOnDone = null;
  let activeCutsceneOnDone = null;
  let dlgTypeTimer = null;

  function applyStoryTextPrefs() {
    ui.storyDialogue.dataset.textSize = saveData.story.textSize || 'md';
  }

  function updateStoryTrackerUI() {
    const epNum = Math.min(10, Math.max(1, saveData.story.episode || 1));
    const ep = STORY_EPISODES[epNum - 1];
    if (saveData.story.ending) {
      ui.storyEpBadge.textContent = `SELESAI · ${saveData.story.ending.toUpperCase()}`;
      ui.storyEpTitle.textContent = 'MODE POST-STORY';
      ui.storyEpObj.textContent = 'Jelajahi seluruh Europa dengan bebas atau baca ulang arsip cerita & audio log.';
      ui.btnStoryAdvance.textContent = 'Buka Epilog';
    } else {
      ui.storyEpBadge.textContent = `EP ${ep.ep}/10`;
      ui.storyEpTitle.textContent = ep.title;
      ui.storyEpObj.textContent = ep.obj;
      ui.btnStoryAdvance.textContent = ep.ep === 10 ? 'First Contact' : 'Lanjut Cerita';
    }
    ui.storyTracker.classList.remove('hidden');
  }

  function showCutscene(eyebrow, title, text, onDone) {
    ui.cutsceneEyebrow.textContent = eyebrow;
    ui.cutsceneTitle.textContent = title;
    ui.cutsceneText.textContent = text;
    activeCutsceneOnDone = onDone;
    ui.cutsceneOverlay.classList.remove('hidden');
  }

  function finishCutscene() {
    ui.cutsceneOverlay.classList.add('hidden');
    const fn = activeCutsceneOnDone;
    activeCutsceneOnDone = null;
    if (fn) fn();
  }

  function showDialogueLines(lines, onDone) {
    if (!lines || !lines.length) { if (onDone) onDone(); return; }
    activeDlgLines = lines;
    activeDlgIdx = 0;
    activeDlgOnDone = onDone;
    applyStoryTextPrefs();
    renderCurrentDlgLine();
    ui.storyDialogue.classList.remove('hidden');
  }

  function renderCurrentDlgLine() {
    const line = activeDlgLines[activeDlgIdx];
    if (!line) return;
    ui.storyDlgSpeaker.textContent = line.s.toUpperCase();
    ui.storyDlgSpeaker.style.color = line.c || '#38bdf8';
    ui.storyDlgRole.textContent = line.r || '';
    ui.storyDlgStep.textContent = `${activeDlgIdx + 1}/${activeDlgLines.length}`;
    ui.btnDlgNext.textContent = activeDlgIdx === activeDlgLines.length - 1 ? 'Selesai ✓' : 'Lanjut ▸';
    if (dlgTypeTimer) clearInterval(dlgTypeTimer);
    if (!saveData.story.subtitlesEnabled) {
      ui.storyDlgText.textContent = '(Subtitle dimatikan di Pengaturan Cerita)';
      return;
    }
    const speed = saveData.story.dialogueSpeed || 1;
    let pos = 0;
    ui.storyDlgText.textContent = '';
    const full = line.t;
    dlgTypeTimer = setInterval(() => {
      pos += Math.max(1, Math.round(2 * speed));
      ui.storyDlgText.textContent = full.slice(0, pos);
      if (pos >= full.length) { clearInterval(dlgTypeTimer); dlgTypeTimer = null; }
    }, 22);
  }

  function finishDialogue() {
    if (dlgTypeTimer) { clearInterval(dlgTypeTimer); dlgTypeTimer = null; }
    ui.storyDialogue.classList.add('hidden');
    const fn = activeDlgOnDone;
    activeDlgOnDone = null;
    if (fn) fn();
  }

  function advanceStoryEpisode() {
    if (saveData.story.ending) {
      openEndingModal(true);
      return;
    }
    const epNum = Math.min(10, Math.max(1, saveData.story.episode || 1));
    const ep = STORY_EPISODES[epNum - 1];
    showCutscene(`EPISODE ${ep.ep} · ${ep.loc.toUpperCase()}`, ep.title, ep.cutscene, () => {
      showDialogueLines(ep.lines, () => {
        if (!saveData.story.audioLogs.includes(ep.logId)) {
          saveData.story.audioLogs.push(ep.logId);
          addResearchEntry({ id: ep.logId, name: ep.logTitle, type: 'Audio Log', location: ep.loc, desc: ep.cutscene, data: `EP ${ep.ep}` });
        }
        if (!saveData.story.completedEpisodes.includes(ep.ep)) {
          saveData.story.completedEpisodes.push(ep.ep);
          saveData.resources.credits += 30;
        }
        if (ep.ep === 9) saveData.story.eliasMet = true;
        if (ep.triggersEnding) {
          persistSave(saveData);
          updateStoryTrackerUI();
          openEndingModal(false);
        } else {
          saveData.story.episode = ep.ep + 1;
          persistSave(saveData);
          updateStoryTrackerUI();
          sound.playScanComplete();
          showToast(`Episode ${ep.ep} selesai! +30 Kredit Penelitian`);
        }
      });
    });
  }

  function openEndingModal(showOnlyEpilogue) {
    ui.endingModal.classList.remove('hidden');
    if (saveData.story.ending && showOnlyEpilogue) {
      const ed = ENDING_DATA[saveData.story.ending];
      ui.endingChoices.classList.add('hidden');
      ui.endingEpilogueTitle.textContent = ed.title;
      ui.endingEpilogueText.textContent = ed.text;
      ui.endingEpilogue.classList.remove('hidden');
    } else {
      ui.endingChoices.classList.remove('hidden');
      ui.endingEpilogue.classList.add('hidden');
    }
  }

  function renderStoryModal() {
    const box = ui.storyTabContent;
    if (activeStoryTab === 'episodes') {
      box.innerHTML = STORY_EPISODES.map((ep) => {
        const done = saveData.story.completedEpisodes.includes(ep.ep);
        const cur = !saveData.story.ending && saveData.story.episode === ep.ep;
        return `<div class="episode-card ${done ? 'done' : cur ? 'active' : ''}">
          <h4>EP ${ep.ep} — ${ep.title} ${done ? '✓' : cur ? '• AKTIF' : ''}</h4>
          <p><strong>${ep.loc}:</strong> ${ep.obj}</p>
        </div>`;
      }).join('');
    } else if (activeStoryTab === 'characters') {
      box.innerHTML = STORY_CHARACTERS.map((ch) => `
        <div class="char-card">
          <h4>${ch.name}</h4>
          <span class="char-meta">${ch.role}${ch.id === 'npc_elias' ? (saveData.story.eliasMet ? ' · Ditemukan' : ' · Hilang (EUROPA-01)') : ''}</span>
          <p>${ch.bio}</p>
        </div>`).join('');
    } else if (activeStoryTab === 'logs') {
      const found = STORY_EPISODES.filter((ep) => saveData.story.audioLogs.includes(ep.logId));
      box.innerHTML = found.length ? found.map((ep) => `
        <div class="log-card">
          <h4>🎙 ${ep.logTitle}</h4>
          <p>${ep.lines.map((l) => `<strong>${l.s}:</strong> ${l.t}`).join(' ')}</p>
        </div>`).join('') : '<p class="empty-msg">Belum ada Audio Log ditemukan. Lanjutkan episode cerita untuk membuka rekaman.</p>';
    } else {
      box.innerHTML = `
        <div class="log-card">
          <h4>Status Ending</h4>
          <p>${saveData.story.ending ? ENDING_DATA[saveData.story.ending].title + ' — ' + ENDING_DATA[saveData.story.ending].text : 'Belum selesai. Capai Episode 10 — First Contact untuk memilih HARMONY, SILENCE, atau CONTACT.'}</p>
        </div>
        <div class="story-settings-row">
          <span>Subtitle Dialog</span>
          <button id="btn-st-sub" class="btn btn-xs ${saveData.story.subtitlesEnabled ? 'btn-primary' : 'btn-ghost'}" type="button">${saveData.story.subtitlesEnabled ? 'ON' : 'OFF'}</button>
        </div>
        <div class="story-settings-row">
          <span>Ukuran Teks</span>
          <button id="btn-st-size" class="btn btn-xs btn-secondary" type="button">${saveData.story.textSize.toUpperCase()}</button>
        </div>
        <div class="story-settings-row">
          <span>Kecepatan Dialog</span>
          <button id="btn-st-speed" class="btn btn-xs btn-secondary" type="button">${saveData.story.dialogueSpeed}x</button>
        </div>`;
      box.querySelector('#btn-st-sub')?.addEventListener('click', () => {
        saveData.story.subtitlesEnabled = !saveData.story.subtitlesEnabled;
        persistSave(saveData); renderStoryModal();
      });
      box.querySelector('#btn-st-size')?.addEventListener('click', () => {
        const ord = ['sm', 'md', 'lg'];
        saveData.story.textSize = ord[(ord.indexOf(saveData.story.textSize) + 1) % ord.length];
        applyStoryTextPrefs(); persistSave(saveData); renderStoryModal();
      });
      box.querySelector('#btn-st-speed')?.addEventListener('click', () => {
        const ord = [1, 1.5, 2];
        saveData.story.dialogueSpeed = ord[(ord.indexOf(saveData.story.dialogueSpeed) + 1) % ord.length];
        persistSave(saveData); renderStoryModal();
      });
    }
  }

  // Story Event Listeners
  ui.btnCutsceneContinue.addEventListener('click', finishCutscene);
  ui.btnCutsceneSkip.addEventListener('click', finishCutscene);
  ui.btnDlgSkip.addEventListener('click', finishDialogue);
  ui.btnDlgNext.addEventListener('click', () => {
    if (dlgTypeTimer) {
      clearInterval(dlgTypeTimer); dlgTypeTimer = null;
      ui.storyDlgText.textContent = activeDlgLines[activeDlgIdx]?.t || '';
      return;
    }
    if (activeDlgIdx < activeDlgLines.length - 1) { activeDlgIdx += 1; renderCurrentDlgLine(); }
    else finishDialogue();
  });
  ui.btnStoryAdvance.addEventListener('click', advanceStoryEpisode);
  ui.btnStoryOpen.addEventListener('click', () => { renderStoryModal(); ui.storyModal.classList.remove('hidden'); });
  ui.btnHudStory.addEventListener('click', () => { renderStoryModal(); ui.storyModal.classList.remove('hidden'); });
  ui.btnCloseStory.addEventListener('click', () => ui.storyModal.classList.add('hidden'));
  ui.storyTabs.querySelectorAll('.region-chip').forEach((chip) => chip.addEventListener('click', () => {
    activeStoryTab = chip.dataset.stab;
    ui.storyTabs.querySelectorAll('.region-chip').forEach((c) => c.classList.toggle('active', c === chip));
    renderStoryModal();
  }));
  ui.endingChoices.querySelectorAll('.ending-card').forEach((btn) => btn.addEventListener('click', () => {
    const pick = btn.dataset.ending;
    saveData.story.ending = pick;
    saveData.story.postStory = true;
    const ed = ENDING_DATA[pick];
    addResearchEntry({ id: `ending_${pick}`, name: ed.title, type: 'Ending', location: 'Ancient Structure', desc: ed.text, data: pick.toUpperCase() });
    persistSave(saveData);
    ui.endingChoices.classList.add('hidden');
    ui.endingEpilogueTitle.textContent = ed.title;
    ui.endingEpilogueText.textContent = ed.text;
    ui.endingEpilogue.classList.remove('hidden');
    updateStoryTrackerUI();
    sound.playScanComplete();
  }));
  ui.btnEndingPoststory.addEventListener('click', () => {
    ui.endingModal.classList.add('hidden');
    showToast('Mode Post-Story aktif — kamu bebas menjelajahi seluruh Europa!');
  });
  updateStoryTrackerUI();


  // Initial Setup
  applyQuality(saveData.settings.quality);
  applyControlLayout();
  syncMuteIcon();
  updateWorldVisualState();
  updateMissionUI();
  ui.btnContinue.disabled = !saveData.hasStarted;

  setLoading(100, `${GAME_VERSION} siap diluncurkan.`);
  setTimeout(() => { ui.loadingScreen.classList.add('hidden'); ui.mainMenu.classList.remove('hidden'); }, 350);
  animate();
}

initGame();
