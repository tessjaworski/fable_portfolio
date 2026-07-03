/**
 * Hero signal canvas — a scrolling ECG-style trace.
 *
 * Progressive enhancement: the static SVG fallback stays in place unless
 * this module runs and the user allows motion. The rAF loop pauses when the
 * canvas is off-screen or the tab is hidden.
 */

const canvas = document.getElementById("signal-canvas") as HTMLCanvasElement | null;
const fallback = document.getElementById("signal-fallback");
const readout = document.getElementById("signal-readout");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const ctx = canvas?.getContext("2d") ?? null;

if (canvas && ctx && fallback && !reduceMotion.matches) {
  start(canvas, ctx, fallback);
}

function start(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, fallback: HTMLElement) {
  fallback.classList.add("hidden");
  canvas.classList.remove("hidden");

  const PX_PER_SAMPLE = 2;
  const SCROLL_SPEED = 110; // px per second
  const SECONDS_PER_SAMPLE = PX_PER_SAMPLE / SCROLL_SPEED;

  let width = 0;
  let height = 0;
  let samples: number[] = [];

  // Beat state
  let phase = 0; // position within the current beat, in beats
  let bpm = 64;
  let bpmTarget = 64;
  let wander = 0; // slow baseline drift clock
  let sampleCarry = 0;

  // Pointer proximity gently boosts amplitude (and heart rate) near the cursor
  let pointerX = -1e4;
  let influenceTarget = 0;
  let influence = 0;

  let accent = "#d9484a";
  const refreshAccent = () => {
    accent =
      getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || accent;
  };
  refreshAccent();
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", refreshAccent);

  // Gaussian bump; an ECG beat is a sum of P, Q, R, S, T bumps over phase [0,1)
  const bump = (p: number, center: number, w: number, amp: number) =>
    amp * Math.exp(-((p - center) ** 2) / (2 * w * w));
  const ecg = (p: number) =>
    bump(p, 0.18, 0.025, 0.1) +
    bump(p, 0.365, 0.012, -0.1) +
    bump(p, 0.4, 0.009, 1) +
    bump(p, 0.435, 0.014, -0.26) +
    bump(p, 0.62, 0.045, 0.22);

  function nextSample(): number {
    const beatsPerSecond = bpm / 60;
    const prevPhase = phase;
    phase += beatsPerSecond * SECONDS_PER_SAMPLE;
    if (Math.floor(phase) > Math.floor(prevPhase)) {
      // New beat: drift the rate, nudged up when the cursor is close
      bpmTarget = 58 + Math.random() * 14 + influence * 16;
    }
    bpm += (bpmTarget - bpm) * 0.05;
    wander += SECONDS_PER_SAMPLE;
    const baseline = Math.sin(wander * 0.7) * 0.03;
    const noise = (Math.random() - 0.5) * 0.025;
    return ecg(phase % 1) + baseline + noise;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.ceil(width / PX_PER_SAMPLE) + 1;
    while (samples.length < n) samples.unshift(nextSample());
    if (samples.length > n) samples = samples.slice(samples.length - n);
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  window.addEventListener(
    "pointermove",
    (e) => {
      const r = canvas.getBoundingClientRect();
      pointerX = e.clientX - r.left;
      const dy = e.clientY - (r.top + r.height / 2);
      influenceTarget = Math.max(0, 1 - Math.abs(dy) / (r.height * 1.5));
    },
    { passive: true },
  );
  document.addEventListener("pointerleave", () => {
    influenceTarget = 0;
  });

  function trace(lineWidth: number, alpha: number) {
    ctx.beginPath();
    const mid = height * 0.55;
    const amp = height * 0.36;
    for (let i = 0; i < samples.length; i++) {
      const x = i * PX_PER_SAMPLE;
      const bulge = 1 + 0.55 * influence * Math.exp(-((x - pointerX) ** 2) / (2 * 140 ** 2));
      const y = mid - samples[i] * amp * bulge;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = accent;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = lineWidth;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  let rafId = 0;
  let running = false;
  let lastT = 0;
  let lastReadout = 0;

  function frame(t: number) {
    const dt = Math.min((t - lastT) / 1000, 0.1);
    lastT = t;

    influence += (influenceTarget - influence) * 0.08;

    sampleCarry += (dt * SCROLL_SPEED) / PX_PER_SAMPLE;
    while (sampleCarry >= 1) {
      sampleCarry -= 1;
      samples.push(nextSample());
      samples.shift();
    }

    ctx.clearRect(0, 0, width, height);
    trace(6, 0.1); // soft glow pass
    trace(1.75, 1);

    if (readout && t - lastReadout > 900) {
      lastReadout = t;
      readout.textContent = `${Math.round(bpm)} bpm`;
    }

    if (running) rafId = requestAnimationFrame(frame);
  }

  let onScreen = true;
  function setRunning() {
    const shouldRun = onScreen && !document.hidden;
    if (shouldRun && !running) {
      running = true;
      lastT = performance.now();
      rafId = requestAnimationFrame(frame);
    } else if (!shouldRun && running) {
      running = false;
      cancelAnimationFrame(rafId);
    }
  }

  new IntersectionObserver((entries) => {
    onScreen = entries[0].isIntersecting;
    setRunning();
  }).observe(canvas);
  document.addEventListener("visibilitychange", setRunning);

  // If the user turns reduced motion on mid-session, hand back to the fallback
  reduceMotion.addEventListener("change", () => {
    if (reduceMotion.matches) {
      running = false;
      cancelAnimationFrame(rafId);
      canvas.classList.add("hidden");
      fallback.classList.remove("hidden");
      if (readout) readout.textContent = "— bpm";
    }
  });

  setRunning();
}
