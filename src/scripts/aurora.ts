/**
 * Aurora cursor parallax — the hero's gradient blobs drift toward the
 * pointer at different depths. Pure decoration: pointer-fine + motion-OK
 * only; the blobs are a static gradient backdrop otherwise.
 */

const blobs = Array.from(document.querySelectorAll<HTMLElement>("[data-depth]"));

const allowed =
  document.documentElement.classList.contains("js-motion") &&
  matchMedia("(hover: hover) and (pointer: fine)").matches;

if (blobs.length && allowed) {
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  let rafId = 0;

  const step = () => {
    x += (targetX - x) * 0.05;
    y += (targetY - y) * 0.05;
    for (const blob of blobs) {
      const depth = parseFloat(blob.dataset.depth ?? "0");
      blob.style.setProperty("--px", `${x * depth * 120}px`);
      blob.style.setProperty("--py", `${y * depth * 120}px`);
    }
    if (Math.abs(targetX - x) > 0.002 || Math.abs(targetY - y) > 0.002) {
      rafId = requestAnimationFrame(step);
    } else {
      rafId = 0;
    }
  };

  window.addEventListener(
    "pointermove",
    (e) => {
      targetX = e.clientX / window.innerWidth - 0.5;
      targetY = e.clientY / window.innerHeight - 0.5;
      if (!rafId) rafId = requestAnimationFrame(step);
    },
    { passive: true },
  );
}
