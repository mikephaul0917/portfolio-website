import { useId, useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, useAnimationControls } from 'framer-motion';

/* ───────────────────────────────────────────────────────────────
   SOUND EFFECTS
   Put your audio files in /public/sounds/ using these names
   (or change the paths). Set any entry to null to turn that sound off.
   A missing file just stays silent, nothing breaks.
   ─────────────────────────────────────────────────────────────── */

const POP = '/sounds/cartoon-pop.mp3'; // one short cartoon pop, reused for every emoji mood

const SOUNDS = {
    happy: POP, //   calm click
    laugh: POP, //   calm click
    smug: POP, //    fast clicks
    weary: POP, //   faster clicks
    angry: POP, //   spamming
    love: POP, //    patient-click reward
    shyOn: '/sounds/rustle.mp3', //   right-click: hand covers the lens
    shyOff: '/sounds/rustle.mp3', //  left-click: hand uncovers the lens
};

// The same pop is pitched differently per mood so they don't all sound identical:
// higher = lighter / happier, lower = heavier / angrier. 1 = normal.
const MOOD_PITCH = {
    happy: 1,
    laugh: 1.15,
    smug: 0.9,
    weary: 0.75,
    angry: 0.6,
    love: 1.3,
};

const DEFAULT_VOLUME = 0.6;

// Module-level state shared by every sound call
let soundMuted = false;
const audioCache = {};

// Preload everything once so the first click has no delay
function preloadSounds() {
    if (typeof Audio === 'undefined') return;
    Object.entries(SOUNDS).forEach(([name, src]) => {
        if (!src || audioCache[name]) return;
        const a = new Audio(src);
        a.preload = 'auto';
        audioCache[name] = a;
    });
}

// name   = a key from SOUNDS
// volume = 0..1
// rate   = playback speed / pitch (1 = normal)
// Returns a Promise<boolean>: true if the sound actually started playing,
// false if it was muted, missing, or blocked by the browser's autoplay rules.
function playSound(name, { volume = DEFAULT_VOLUME, rate = 1 } = {}) {
    if (soundMuted || typeof Audio === 'undefined') return Promise.resolve(false);
    const src = SOUNDS[name];
    if (!src) return Promise.resolve(false);
    try {
        if (!audioCache[name]) audioCache[name] = new Audio(src);
        // cloneNode lets the same sound overlap when spam-clicking
        const a = audioCache[name].cloneNode();
        a.volume = Math.max(0, Math.min(1, volume));
        a.playbackRate = rate;
        return a.play().then(() => true).catch(() => false); // blocked or missing file
    } catch {
        return Promise.resolve(false);
    }
}

// slight random pitch so repeated sounds don't feel robotic
const jitter = (base = 1, amount = 0.1) => base + (Math.random() - 0.5) * 2 * amount;

/* ───────────────────────────────────────────────────────────────
   Rubber-stamp badge
   - double ring (thick + thin), solid, like a real stamp die
   - text runs around the ring, separated by stars
   - SVG filter roughens the edges and knocks out patches of ink
   - multiply blend so the ink soaks into whatever is under it
   ─────────────────────────────────────────────────────────────── */

const INK = '#7a2314'; // darker red-brown: still ink-like, but far better contrast on the peach folder
const STAMP_FONT = "'Oswald', 'Bebas Neue', 'Arial Narrow', Impact, sans-serif";

// 5-point star as an SVG points string
function starPoints(cx, cy, r) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
        const angle = (Math.PI / 5) * i - Math.PI / 2;
        const rad = i % 2 === 0 ? r : r * 0.42;
        pts.push(`${(cx + rad * Math.cos(angle)).toFixed(2)},${(cy + rad * Math.sin(angle)).toFixed(2)}`);
    }
    return pts.join(' ');
}

function Stamp() {
    const uid = useId().replace(/:/g, '');
    const filterId = `ink-${uid}`;
    const topId = `top-${uid}`;
    const bottomId = `bottom-${uid}`;

    return (
        <svg
            viewBox="0 0 200 200"
            width="100%"
            height="100%"
            role="img"
            aria-label="Computer science student, open to work, class of 2027"
            style={{ display: 'block', overflow: 'visible' }}
        >
            <defs>
                {/* Top arc runs left → right over the top (letters face outward) */}
                <path id={topId} d="M 33,100 A 67,67 0 0 1 167,100" />
                {/* Bottom arc runs left → right under the bottom (letters face inward) */}
                <path id={bottomId} d="M 23,100 A 77,77 0 0 0 177,100" />

                <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
                    {/* 1. wobble the edges slightly */}
                    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="edgeNoise" />
                    <feDisplacementMap in="SourceGraphic" in2="edgeNoise" scale="1.3" xChannelSelector="R" yChannelSelector="G" result="rough" />

                    {/* 2. fine speckle: tiny holes where ink didn't take */}
                    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="5" result="grain" />
                    <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  5 0 0 0 -1.0" result="grainAlpha" />

                    {/* 3. large blotches: uneven pressure, some areas lighter */}
                    <feTurbulence type="fractalNoise" baseFrequency="0.02 0.03" numOctaves="2" seed="11" result="blotch" />
                    <feColorMatrix in="blotch" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.2 0 0 0 -0.25" result="blotchAlpha" />

                    <feComposite in="rough" in2="grainAlpha" operator="in" result="grainy" />
                    <feComposite in="grainy" in2="blotchAlpha" operator="in" />
                </filter>
            </defs>

            <g filter={`url(#${filterId})`} fill={INK} stroke={INK}>
                {/* Rings */}
                <circle cx="100" cy="100" r="95" fill="none" strokeWidth="6" />
                <circle cx="100" cy="100" r="86.5" fill="none" strokeWidth="1.6" />
                <circle cx="100" cy="100" r="57" fill="none" strokeWidth="1.6" />

                {/* Ring text */}
                <text fontFamily={STAMP_FONT} fontWeight="700" fontSize="14.5" letterSpacing="0.8" textAnchor="middle" stroke="none">
                    <textPath href={`#${topId}`} startOffset="50%">COMPUTER SCIENCE STUDENT</textPath>
                </text>
                <text fontFamily={STAMP_FONT} fontWeight="700" fontSize="16" letterSpacing="2.5" textAnchor="middle" stroke="none">
                    <textPath href={`#${bottomId}`} startOffset="50%">CLASS OF 2027</textPath>
                </text>

                {/* Separator stars at 9 and 3 o'clock */}
                <polygon points={starPoints(28, 100, 6)} stroke="none" />
                <polygon points={starPoints(172, 100, 6)} stroke="none" />

                {/* Center band */}
                <line x1="45.8" y1="82.5" x2="154.2" y2="82.5" strokeWidth="2.2" />
                <line x1="45.8" y1="117.5" x2="154.2" y2="117.5" strokeWidth="2.2" />
                <text
                    x="100"
                    y="101"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontFamily={STAMP_FONT}
                    fontWeight="700"
                    fontSize="27"
                    textLength="106"
                    lengthAdjust="spacingAndGlyphs"
                    stroke="none"
                >
                    OPEN TO WORK
                </text>
                <polygon points={starPoints(100, 65, 6)} stroke="none" />
                <polygon points={starPoints(100, 135, 6)} stroke="none" />
            </g>
        </svg>
    );
}

/* ───────────────────────────────────────────────────────────────
   Emoji reactions when you click the polaroid

   The emoji depends on HOW you click, not just how many times:
   - calm, spaced-out clicks        -> happy cats
   - clicking faster and faster     -> smug -> weary -> angry (and a burst of extras when spamming)
   - a few patient, slow clicks     -> a heart-eyes reward
   ─────────────────────────────────────────────────────────────── */

// Put your images in /public/ using these file names (or change the paths).
// `fallback` shows if an image file is missing, so it works before you add them.
// `scale` makes the bigger moods pop larger (and swings the polaroid harder).
const EMOJIS = {
    happy: { src: 'grinning_cat_with_smiling_eyes_3d.png', fallback: '😸', scale: 1 },
    laugh: { src: 'cat_with_tears_of_joy_3d.png', fallback: '😹', scale: 1 },
    smug: { src: 'cat_with_wry_smile_3d.png', fallback: '😼', scale: 1.1 },
    weary: { src: 'weary_cat_3d.png', fallback: '🙀', scale: 1.2 },
    angry: { src: 'pouting_cat_3d.png', fallback: '😾', scale: 1.35 },
    love: { src: 'smiling_cat_with_heart-eyes_3d.png', fallback: '😻', scale: 1.1 },
};

// ── Pattern 1: click speed ──
// A click that comes sooner than SPAM_GAP_MS after the previous one adds to the "streak".
// A pause of CALM_GAP_MS or more resets the streak (the cat calms down).
const SPAM_GAP_MS = 600;
const CALM_GAP_MS = 1200;

// Mood by streak. The LAST row whose `from` is <= the streak wins.
// `pick` = candidates (one is chosen at random). `burst` = extra emojis popped around the cursor.
const STREAK_MOODS = [
    { from: 0, pick: ['happy', 'laugh'] }, // calm clicking
    { from: 2, pick: ['smug'] }, //          3rd fast click in a row
    { from: 4, pick: ['weary'] }, //         5th
    { from: 7, pick: ['angry'], burst: 3 }, // 8th+ = full spam
];

// ── Pattern 2: patient clicking ──
// PATIENT_CLICKS slow clicks in a row (each at least CALM_GAP_MS apart, but not longer
// than PATIENT_MAX_GAP_MS) earns a reward emoji. Set PATIENT_REWARD to null to turn it off.
const PATIENT_CLICKS = 3;
const PATIENT_MAX_GAP_MS = 5000;
const PATIENT_REWARD = 'love';

const MAX_EMOJIS_ON_SCREEN = 16; // cap, so spam-clicking can't pile up

// Simple speaker icon (inline SVG so it looks the same on every OS, unlike emoji)
function SpeakerIcon({ on, size = 18 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            style={{ display: 'block', flexShrink: 0 }}
        >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
            {on ? (
                <>
                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </>
            ) : (
                <>
                    <line x1="23" y1="9" x2="17" y2="15" />
                    <line x1="17" y1="9" x2="23" y2="15" />
                </>
            )}
        </svg>
    );
}

function EmojiPop({ x, y, size, stage, tilt, onDone }) {
    const [imgFailed, setImgFailed] = useState(false);
    const rise = size * 1.8;

    return (
        <motion.div
            aria-hidden="true"
            style={{
                position: 'fixed',
                left: x - size / 2, // centered on the cursor tip
                top: y - size / 2,
                width: size,
                height: size,
                zIndex: 9999,
                pointerEvents: 'none',
            }}
            initial={{ opacity: 0, scale: 0.2, y: 0, rotate: tilt - 20 }}
            animate={{
                // pop in with a little overshoot, drift up, fade out
                opacity: [0, 1, 1, 0],
                scale: [0.2, stage.scale * 1.2, stage.scale, stage.scale * 0.9],
                y: [0, -rise * 0.25, -rise * 0.6, -rise],
                rotate: [tilt - 20, tilt, tilt, tilt],
            }}
            transition={{ duration: 1.1, ease: 'easeOut', times: [0, 0.18, 0.65, 1] }}
            onAnimationComplete={onDone}
        >
            {imgFailed ? (
                <span style={{ display: 'block', textAlign: 'center', fontSize: size * 0.8, lineHeight: 1 }}>
                    {stage.fallback}
                </span>
            ) : (
                <img
                    src={stage.src}
                    alt=""
                    draggable={false}
                    onError={() => setImgFailed(true)}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', userSelect: 'none' }}
                />
            )}
        </motion.div>
    );
}

export default function CoverFlap() {
    const swing = useAnimationControls();

    // Right-click toggles the "shy" hand over the photo (same effect as the About page)
    const [photoShy, setPhotoShy] = useState(false);
    const [photoFailed, setPhotoFailed] = useState(false);

    // ── sound on / off (button in the corner) ──
    // Every sound here plays in response to a click / key press, so browsers allow it
    // from the start and no "enable sound" prompt is needed.
    const [muted, setMuted] = useState(false);
    const toggleMute = () => {
        const next = !muted;
        setMuted(next);
        soundMuted = next;
    };

    // Preload the sounds once so the first click has no delay
    useEffect(() => {
        preloadSounds();
    }, []);

    // While the photo is covered, a left click ANYWHERE on the page uncovers it.
    // (Right-click fires `contextmenu`, not `click`, so it can't undo itself.)
    useEffect(() => {
        if (!photoShy) return;
        const uncover = (e) => {
            if (e.button === 0) {
                playSound('shyOff', { volume: 0.4, rate: 1.2 });
                setPhotoShy(false);
            }
        };
        // tiny delay so the click that triggered the cover (e.g. Ctrl+click on a Mac) can't undo it
        const timer = setTimeout(() => window.addEventListener('click', uncover, true), 50);
        return () => {
            clearTimeout(timer);
            window.removeEventListener('click', uncover, true);
        };
    }, [photoShy]);

    // ── emoji reactions ──
    const [pops, setPops] = useState([]);
    const popId = useRef(0);
    const lastClickAt = useRef(null); // time of the previous click
    const streak = useRef(0); //         fast clicks in a row
    const patient = useRef(0); //        slow clicks in a row

    // x / y are viewport coordinates (where the cursor tip is). Returns the emoji it chose.
    const popEmoji = (x, y, polaroidEl) => {
        // 1. work out the click pattern from the gap since the last click
        const now = Date.now();
        const gap = lastClickAt.current === null ? null : now - lastClickAt.current;
        lastClickAt.current = now;

        if (gap !== null && gap < SPAM_GAP_MS) {
            // fast click: streak grows
            streak.current += 1;
            patient.current = 0;
        } else if (gap === null || gap >= CALM_GAP_MS) {
            // slow click (or the first one): calm down, and count it as a patient click
            streak.current = 0;
            patient.current = gap !== null && gap <= PATIENT_MAX_GAP_MS ? patient.current + 1 : 1;
        } else {
            // in-between speed: streak stays, patience is broken
            patient.current = 0;
        }

        // 2. choose the emoji (and remember its key so we can pick a matching sound)
        let emoji;
        let emojiKey;
        let burst = 0;
        if (PATIENT_REWARD && patient.current >= PATIENT_CLICKS) {
            emojiKey = PATIENT_REWARD;
            emoji = EMOJIS[emojiKey];
            patient.current = 0;
        } else {
            const mood = STREAK_MOODS.filter((m) => m.from <= streak.current).pop();
            emojiKey = mood.pick[Math.floor(Math.random() * mood.pick.length)];
            emoji = EMOJIS[emojiKey];
            burst = mood.burst || 0;
        }

        // size follows the polaroid's size ON SCREEN, so it looks right on any screen / zoom
        const polaroidWidth = polaroidEl.getBoundingClientRect().width;
        const size = Math.round(Math.min(120, Math.max(36, polaroidWidth * 0.2)));

        // 3. pop it (plus a scatter of extras when spamming)
        const makePop = (dx, dy) => ({
            id: ++popId.current,
            x: x + dx,
            y: y + dy,
            size,
            stage: emoji,
            tilt: Math.random() * 30 - 15,
        });
        const newPops = [makePop(0, 0)];
        for (let i = 0; i < burst; i++) {
            newPops.push(makePop((Math.random() - 0.5) * size * 2.2, (Math.random() - 0.5) * size * 1.2));
        }
        setPops((prev) => [...prev, ...newPops].slice(-MAX_EMOJIS_ON_SCREEN));

        // 4. sound: the cartoon pop, pitched for this mood (with a tiny random variation)
        playSound(emojiKey, { volume: DEFAULT_VOLUME, rate: jitter(MOOD_PITCH[emojiKey] ?? 1, 0.05) });

        return emoji;
    };

    // Pendulum: swing out from the tape, then settle with shrinking oscillations.
    // `null` as the first keyframe starts from wherever the photo currently is,
    // so clicking mid-swing doesn't snap.
    // `strength` > 1 swings harder (angrier emojis shake the photo more).
    const swingPolaroid = (strength = 1) => {
        swing.start({
            rotate: [null, 13 * strength, -9 * strength, 6 * strength, -3.5 * strength, 2 * strength, 1],
            transition: {
                duration: 2.6,
                ease: 'easeInOut',
                times: [0, 0.16, 0.38, 0.58, 0.76, 0.9, 1],
            },
        });
    };

    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center gap-4 sm:gap-6 md:flex-row md:gap-16 p-4 sm:p-6 md:p-12 lg:p-16 overflow-hidden pointer-events-auto"
            // Children size themselves from this box (cqw/cqh), so the cover scales with the folder
            style={{ containerType: 'size' }}
        >
            {/* ── Sound toggle (top-right corner) ── */}
            <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
                aria-pressed={muted}
                className="absolute top-2 right-2 sm:top-3 sm:right-3 z-40 rounded-full bg-white/80 hover:bg-white text-gray-700 shadow-sm border border-black/10 flex items-center justify-center cursor-pointer"
                style={{ width: 36, height: 36, fontSize: 18, lineHeight: 1 }}
            >
                <SpeakerIcon on={!muted} size={18} />
            </button>

            {/* ── Title label (sticky-note style) ── */}
            <div className="md:self-start md:mt-12 lg:mt-20 mb-4 md:mb-0">
                <div className="bg-white/90 px-4 py-3 sm:px-5 sm:py-3 -rotate-2 shadow-md inline-block rounded-sm">
                    <h1 className="font-[family-name:var(--font-handwritten)] text-gray-800 whitespace-nowrap"
                        style={{ fontSize: 'clamp(1.5rem, 3.6cqw, 5rem)' }}
                    >
                        Mike Phaul's Stuff
                    </h1>
                </div>
            </div>

            {/* ── Polaroid photo with single tape ── */}
            <div
                className="relative flex-shrink-0"
                // --photo = photo edge length. Everything on the polaroid is a ratio of it.
                style={{ '--photo': 'clamp(130px, min(26cqw, 52cqh), 640px)' }}
            >
                {/* Tape strip — top center only */}
                <div className="absolute left-1/2 -translate-x-1/2 bg-[#d4c5a9]/70 rounded-sm z-10 shadow-sm border border-[#c4b596]/30"
                    style={{ width: 'calc(var(--photo) * 0.34)', height: 'calc(var(--photo) * 0.1)', top: 'calc(var(--photo) * -0.05)' }}
                />

                {/* Polaroid frame — responsive sizing via clamp, uses min(vw, vh) for landscape */}
                <motion.div
                    className="polaroid-frame relative z-20 cursor-pointer"
                    onClick={(e) => {
                        setPhotoShy(false); // left click uncovers the photo
                        const emoji = popEmoji(e.clientX, e.clientY, e.currentTarget);
                        swingPolaroid(emoji.scale);
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setPhotoShy(false); // Enter / Space uncovers it too
                            // no cursor when using the keyboard: pop from the middle of the photo
                            const rect = e.currentTarget.getBoundingClientRect();
                            const emoji = popEmoji(rect.left + rect.width / 2, rect.top + rect.height / 2, e.currentTarget);
                            swingPolaroid(emoji.scale);
                        }
                    }}
                    onContextMenu={(e) => {
                        e.preventDefault(); // no browser menu over the photo
                        // only play the cover sound when the hand is going ON
                        // (the uncover sound is played by the window click listener above)
                        if (!photoShy) playSound('shyOn', { volume: 0.4 });
                        else playSound('shyOff', { volume: 0.4, rate: 1.2 });
                        setPhotoShy((prev) => !prev);
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label="Swing the photo"
                    initial={{ rotate: 1 }}
                    animate={swing}
                    style={{
                        originX: 0.5,
                        originY: 0, // pivot where the tape holds it
                        background: 'white',
                        padding: 'calc(var(--photo) * 0.057)',
                        paddingBottom: 'calc(var(--photo) * 0.2)',
                        borderRadius: '6px',
                        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
                        border: '1px solid #e5e7eb',
                    }}
                >
                    {/* Photo + "shy" hand overlay. Right-click the polaroid to cover / uncover the lens. */}
                    <div style={{ position: 'relative', width: 'var(--photo)', height: 'var(--photo)' }}>
                        {photoFailed ? (
                            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#f9fafb', color: '#9ca3af' }}>
                                <span style={{ fontSize: '1.5rem' }}>📷</span>
                                <span style={{ fontSize: 10, marginTop: 4 }}>Profile Photo</span>
                            </div>
                        ) : (
                            <img
                                src="/profile/profile.jpg"
                                alt="Mike Phaul - Profile Photo"
                                className="polaroid-img"
                                draggable={false}
                                style={{
                                    display: 'block',
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.1)',
                                }}
                                onError={() => setPhotoFailed(true)}
                            />
                        )}

                        {/* Camera-cover animation: the light dims and a palm presses against the lens */}
                        <div
                            aria-hidden="true"
                            style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none', overflow: 'hidden' }}
                        >
                            <div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'black',
                                    opacity: photoShy ? 0.35 : 0,
                                    transition: 'opacity 500ms ease-out',
                                }}
                            />
                            <img
                                src="/profile/hand.png"
                                alt=""
                                draggable={false}
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    transformOrigin: 'center',
                                    mixBlendMode: 'multiply',
                                    opacity: photoShy ? 1 : 0,
                                    transform: photoShy ? 'scale(1.25)' : 'scale(1)',
                                    filter: photoShy
                                        ? 'blur(1px) brightness(0.9) drop-shadow(0 25px 25px rgba(0,0,0,0.15))'
                                        : 'blur(0) brightness(1) drop-shadow(0 25px 25px rgba(0,0,0,0.15))',
                                    transition: 'all 650ms cubic-bezier(0.22, 1, 0.36, 1)',
                                }}
                            />
                        </div>
                    </div>

                    {/* Handwritten caption in the polaroid's bottom strip */}
                    <div
                        className="absolute inset-x-0 bottom-0 flex items-center justify-center pointer-events-none"
                        style={{ height: 'calc(var(--photo) * 0.2)' }}
                    >
                        <span className="font-[family-name:var(--font-handwritten)] text-gray-700 -rotate-1 whitespace-nowrap"
                            style={{ fontSize: 'calc(var(--photo) * 0.085)' }}
                        >
                            Mike, CS '27
                        </span>
                    </div>
                </motion.div>
            </div>

            {/* ── Ink stamp — bottom-left, same spot as before ──
                mix-blend-mode sits on the element that has the z-index so it can blend with the folder. */}
            <motion.div
                className="absolute pointer-events-none"
                initial={{ scale: 2.6, opacity: 0, rotate: -2 }}
                animate={{ scale: 1, opacity: 1, rotate: -12 }}
                transition={{
                    type: 'spring',
                    damping: 14,
                    stiffness: 220,
                    mass: 0.7,
                    delay: 0.5,
                }}
                style={{
                    zIndex: 30,
                    mixBlendMode: 'multiply',
                    left: 'clamp(12px, 6cqw, 220px)',
                    bottom: 'clamp(12px, 8cqh, 180px)',
                    width: 'clamp(110px, min(20cqw, 38cqh), 480px)',
                    height: 'clamp(110px, min(20cqw, 38cqh), 480px)',
                }}
            >
                <Stamp />
            </motion.div>

            {/* Emojis render on <body> so the folder's clipping / zoom can't affect them */}
            {typeof document !== 'undefined' &&
                createPortal(
                    <>
                        {pops.map((pop) => (
                            <EmojiPop
                                key={pop.id}
                                {...pop}
                                onDone={() => setPops((prev) => prev.filter((p) => p.id !== pop.id))}
                            />
                        ))}
                    </>,
                    document.body
                )}
        </div>
    );
}