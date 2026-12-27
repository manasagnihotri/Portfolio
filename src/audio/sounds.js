const STORAGE_KEY = "portfolio-sound";

const TONES = {
  experiences: { freq: 392, type: "sine", duration: 0.12, gain: 0.045 },
  projects: { freq: 523.25, type: "triangle", duration: 0.1, gain: 0.038 },
  about: { freq: 659.25, type: "sine", duration: 0.13, gain: 0.04 },
  github: { freq: 329.63, type: "sine", duration: 0.11, gain: 0.036 },
  resume: { freq: 440, type: "triangle", duration: 0.12, gain: 0.034 },
  project: { freq: 587.33, type: "sine", duration: 0.14, gain: 0.032 },
};

let enabled = true;
let unlocked = false;
let context = null;
const listeners = new Set();

function readStoredChoice() {
  try {
    return sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStoredChoice(next) {
  try {
    sessionStorage.setItem(STORAGE_KEY, next ? "on" : "off");
  } catch {
    // Ignore storage failures and keep the in-memory choice.
  }
}

const stored = typeof window === "undefined" ? null : readStoredChoice();
if (stored === "off") enabled = false;
if (stored === "on") enabled = true;

function notify() {
  listeners.forEach((listener) => listener({ enabled, unlocked }));
}

function getContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!context) context = new AudioCtx();
  return context;
}

export function getSoundState() {
  return { enabled, unlocked };
}

export function subscribeSound(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setSoundEnabled(next) {
  enabled = Boolean(next);
  writeStoredChoice(enabled);
  notify();
}

export function unlockSound() {
  if (unlocked) {
    const ctx = getContext();
    if (ctx && ctx.state === "suspended") ctx.resume();
    return;
  }
  unlocked = true;
  const ctx = getContext();
  if (ctx && ctx.state === "suspended") ctx.resume();
  notify();
}

export function playSound(name) {
  if (!enabled || !unlocked) return;
  const tone = TONES[name];
  const ctx = getContext();
  if (!tone || !ctx) return;
  if (ctx.state === "suspended") ctx.resume();

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = tone.type;
  osc.frequency.setValueAtTime(tone.freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(tone.gain, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + tone.duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + tone.duration + 0.02);
}

export const SOUND_NOTES = [
  "Experiences wave hover or click: soft 392 Hz sine click",
  "Projects wave hover or click: soft 523 Hz triangle click",
  "About wave hover or click: soft 659 Hz sine click",
  "GitHub controls hover or click: soft 330 Hz sine click",
  "Resume controls hover or click: soft 440 Hz triangle click",
  "Project entry focus or click: soft 587 Hz sine click",
  "No sound on continuous scrolling or the L'Oréal scroll animation",
  "All sounds respect the Sound toggle and wait for a first user gesture",
];
