/**
 * Motion system: scroll reveals, cursor spotlight, magnetic buttons,
 * 3D tilt with glare, and the nav "scrolled" state.
 *
 * Everything except the nav-scrolled toggle is gated behind html.js-motion
 * (stamped by Layout.astro only when the visitor allows motion). No-JS and
 * reduced-motion visitors get a fully static, immediately-readable page.
 */

const html = document.documentElement;

// --- Nav scrolled state (runs regardless of motion preference) -----------

let navTicking = false;

function updateNavScrolled() {
  html.classList.toggle("scrolled", window.scrollY > 8);
  navTicking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (navTicking) return;
    navTicking = true;
    requestAnimationFrame(updateNavScrolled);
  },
  { passive: true }
);

updateNavScrolled();

// Everything below is entrance/pointer flourish — skip entirely if the
// visitor hasn't opted into motion (no-JS or prefers-reduced-motion).
if (html.classList.contains("js-motion")) {
  // --- Scroll reveals ------------------------------------------------

  const revealParents = new Set<Element>();
  document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    if (el.parentElement) revealParents.add(el.parentElement);
  });
  revealParents.forEach((parent) => {
    const siblings = Array.from(parent.children).filter((c) =>
      c.hasAttribute("data-reveal")
    ) as HTMLElement[];
    siblings.forEach((el, i) => el.style.setProperty("--i", String(i)));
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
  );

  document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

  // --- Pointer-fine-only interactions ---------------------------------

  const pointerFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const LERP = 0.18;

  /** Drives two lerped values toward a target and calls `apply` each frame,
   *  stopping the rAF loop once settled. Shared by magnetic + tilt so each
   *  only supplies its own target math and paint step. */
  function lerpLoop(apply: (x: number, y: number) => void) {
    let curX = 0;
    let curY = 0;
    let targetX = 0;
    let targetY = 0;
    let raf = 0;

    function tick() {
      curX += (targetX - curX) * LERP;
      curY += (targetY - curY) * LERP;
      const settled = Math.abs(targetX - curX) < 0.05 && Math.abs(targetY - curY) < 0.05;
      if (settled) {
        curX = targetX;
        curY = targetY;
      }
      apply(curX, curY);
      raf = settled ? 0 : requestAnimationFrame(tick);
    }

    return {
      set(x: number, y: number) {
        targetX = x;
        targetY = y;
        if (!raf) raf = requestAnimationFrame(tick);
      },
    };
  }

  if (pointerFine) {
    // Cursor spotlight on .glass-card, one delegated listener.
    document.addEventListener("pointermove", (e) => {
      const card = (e.target as Element)?.closest?.(".glass-card") as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });

    // Magnetic buttons: translate toward the cursor within an inflated rect.
    const MAGNETIC_PAD = 40;
    const MAGNETIC_MAX = 9;

    document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
      let rect: DOMRect | null = null;
      const loop = lerpLoop((x, y) => {
        el.style.translate = `${x}px ${y}px`;
      });

      el.addEventListener("pointerenter", () => {
        rect = el.getBoundingClientRect();
      });

      el.addEventListener("pointermove", (e) => {
        if (!rect) rect = el.getBoundingClientRect();
        const px = (e.clientX - (rect.left - MAGNETIC_PAD)) / (rect.width + MAGNETIC_PAD * 2) - 0.5;
        const py = (e.clientY - (rect.top - MAGNETIC_PAD)) / (rect.height + MAGNETIC_PAD * 2) - 0.5;
        loop.set(px * MAGNETIC_MAX * 2, py * MAGNETIC_MAX * 2);
      });

      el.addEventListener("pointerleave", () => loop.set(0, 0));
    });

    // 3D tilt with glare: rotateX/rotateY clamped to +/-TILT_MAX degrees.
    const TILT_MAX = 6;

    document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
      let rect: DOMRect | null = null;
      const loop = lerpLoop((rx, ry) => {
        el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });

      el.addEventListener("pointerenter", () => {
        rect = el.getBoundingClientRect();
      });

      el.addEventListener("pointermove", (e) => {
        if (!rect) rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        el.style.setProperty("--gx", `${px * 100}%`);
        el.style.setProperty("--gy", `${py * 100}%`);
        loop.set((0.5 - py) * TILT_MAX * 2, (px - 0.5) * TILT_MAX * 2);
      });

      el.addEventListener("pointerleave", () => loop.set(0, 0));
    });
  }
}
