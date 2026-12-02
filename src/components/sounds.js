/* ───────────────────────────────────────────────────────────────
   Shared sound effects (used by CoverFlap and FolderLayout)

   Put your audio files in /public/sounds/ using these names
   (or change the paths). Set any entry to null to turn that sound off.
   A missing file just stays silent, nothing breaks.
   ─────────────────────────────────────────────────────────────── */

const POP = '/sounds/cartoon-pop.mp3'; // one short cartoon pop, reused for every emoji mood

export const SOUNDS = {
    // ── Folder: paper moving in and out ──
    paperSlide: '/sounds/paper-slide.wav', // paper pulled up out of the folder / slid back down
    paperLand: '/sounds/paper-land.wav', //   paper settles on the cover / drops into the slot

    // ── Cover: polaroid emoji reactions ──
    happy: POP, //   calm click
    laugh: POP, //   calm click
    smug: POP, //    fast clicks
    weary: POP, //   faster clicks
    angry: POP, //   spamming
    love: POP, //    patient-click reward

    // ── Cover: shy hand over the photo ──
    shyOn: '/sounds/rustle.mp3', //   right-click: hand covers the lens
    shyOff: '/sounds/rustle.mp3', //  left-click: hand uncovers the lens
};

export const DEFAULT_VOLUME = 0.6;

// ── State shared by every sound call ──
let soundMuted = false;
let audioCtx = null;
let initialised = false;
const buffers = {}; //  src -> decoded AudioBuffer (ready to play with zero delay)
const loading = {}; //  src -> Promise while a file is still loading

export function setSoundMuted(muted) {
    soundMuted = muted;
}

export function isSoundMuted() {
    return soundMuted;
}

// Sounds use the Web Audio API instead of <audio> elements: the files are downloaded and
// decoded once up front, so even the very first click plays instantly.
function getAudioContext() {
    if (typeof window === 'undefined') return null;
    if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
    }
    return audioCtx;
}

// Browsers keep the audio context "suspended" until a click / tap / key press.
function resumeAudio() {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
}

// Download + decode every sound once (several names can share one file)
function preloadSounds() {
    const ctx = getAudioContext();
    if (!ctx) return;
    new Set(Object.values(SOUNDS).filter(Boolean)).forEach((src) => {
        if (buffers[src] || loading[src]) return;
        loading[src] = fetch(src)
            .then((res) => {
                if (!res.ok) throw new Error(`missing sound: ${src}`);
                return res.arrayBuffer();
            })
            // promise-wrapped for older Safari, which only supports the callback form
            .then((data) => new Promise((resolve, reject) => ctx.decodeAudioData(data, resolve, reject)))
            .then((buffer) => {
                buffers[src] = buffer;
            })
            .catch(() => {
                /* missing or undecodable file: that sound just stays silent */
            })
            .finally(() => {
                delete loading[src];
            });
    });
}

// Call once from any component on mount (safe to call many times).
// Preloads the sounds and unlocks audio on the first click / tap / key press anywhere.
export function initSounds() {
    if (initialised || typeof window === 'undefined') return;
    initialised = true;
    preloadSounds();
    ['pointerdown', 'click', 'touchend', 'keydown'].forEach((ev) =>
        window.addEventListener(ev, resumeAudio, true)
    );
}

// name   = a key from SOUNDS
// volume = 0..1
// rate   = playback speed / pitch (1 = normal)
// delay  = ms to wait before the sound starts (for syncing with an animation)
export function playSound(name, { volume = DEFAULT_VOLUME, rate = 1, delay = 0 } = {}) {
    if (soundMuted) return;
    const src = SOUNDS[name];
    const ctx = getAudioContext();
    if (!src || !ctx) return;

    // Still downloading (very first moments after load): play it as soon as it's ready
    if (!buffers[src]) {
        if (loading[src]) loading[src].then(() => buffers[src] && playSound(name, { volume, rate, delay }));
        return;
    }

    resumeAudio(); // no-op if already running
    try {
        const source = ctx.createBufferSource(); // a new source per play, so sounds can overlap
        source.buffer = buffers[src];
        source.playbackRate.value = rate;
        const gain = ctx.createGain();
        gain.gain.value = Math.max(0, Math.min(1, volume));
        source.connect(gain).connect(ctx.destination);
        source.start(ctx.currentTime + Math.max(0, delay) / 1000);
    } catch {
        /* ignore */
    }
}

// slight random pitch so repeated sounds don't feel robotic
export const jitter = (base = 1, amount = 0.1) => base + (Math.random() - 0.5) * 2 * amount;