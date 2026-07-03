/**
 * Count-up animation for [data-stat] elements
 * Animates from 0 to a numeric value when element enters viewport
 * Respects prefers-reduced-motion
 */

function initCountup() {
  // Respect reduced motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  // Find all stat elements with numeric data-n values
  const statElements = document.querySelectorAll("[data-stat][data-n]");

  statElements.forEach((el) => {
    const dataN = el.getAttribute("data-n");
    if (!dataN || !dataN.trim()) return; // Skip empty data-n

    const finalText = el.textContent || "";
    const finalNumber = parseFloat(dataN);

    if (isNaN(finalNumber)) return;

    // Store original state
    const minWidth = el.offsetWidth;
    el.style.minWidth = `${minWidth}px`;

    // Setup IntersectionObserver to trigger animation when element enters viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCountup(el as HTMLElement, finalNumber, finalText);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
  });
}

function animateCountup(
  element: HTMLElement,
  finalNumber: number,
  finalText: string
) {
  const startTime = performance.now();
  const duration = 700; // milliseconds
  const useComma = finalText.includes(",");

  function easeOut(t: number): number {
    return 1 - Math.pow(1 - t, 3);
  }

  function formatNumber(num: number): string {
    if (useComma) {
      return Math.round(num).toLocaleString("en-US");
    } else {
      return Math.round(num).toString();
    }
  }

  function frame(now: number) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOut(progress);
    const currentValue = finalNumber * eased;

    // Extract number from final text and replace it
    const formattedNumber = formatNumber(currentValue);
    const newText = finalText.replace(/[\d,]+/, formattedNumber);
    element.textContent = newText;

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      // On last frame, set exact final text
      element.textContent = finalText;
    }
  }

  requestAnimationFrame(frame);
}

// Initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCountup);
} else {
  initCountup();
}
