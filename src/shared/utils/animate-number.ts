/**
 * Animate a number in an HTML element using cubic ease-out.
 *
 * @param el       - Target element whose textContent will be updated
 * @param to       - Final number to animate to
 * @param duration - Animation duration in milliseconds (default 900)
 * @param format   - Custom formatter (default: round integers, 1 decimal for floats)
 */
export function animateNumber(
  el: HTMLElement,
  to: number,
  duration: number = 900,
  format?: (value: number) => string,
) {
  const defaultFormat = (v: number) =>
    Number.isInteger(to) ? String(Math.round(v)) : v.toFixed(1);

  const fmt = format ?? defaultFormat;
  const from = parseFloat(el.textContent || "0") || 0;
  const start = performance.now();

  function tick(now: number) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = fmt(from + (to - from) * eased);
    if (t < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}
