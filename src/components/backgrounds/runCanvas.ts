/**
 * Shared loop for the animated hero backgrounds.
 * Sizes the canvas to its parent (sharp on retina), calls `frame` every animation frame,
 * pauses while off-screen or the tab is hidden, and draws one still frame for
 * people who prefer reduced motion. Returns a cleanup function.
 */
export function runCanvas<S>(
  canvas: HTMLCanvasElement,
  setup: (w: number, h: number) => S,
  frame: (ctx: CanvasRenderingContext2D, s: S, w: number, h: number, t: number) => void,
) {
  const ctx = canvas.getContext("2d")!;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, state: S, raf = 0, onScreen = true;

  const resize = () => {
    const parent = canvas.parentElement!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = parent.clientWidth;
    h = parent.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    state = setup(w, h);
    if (still) frame(ctx, state, w, h, 0);
  };

  const loop = (t: number) => {
    if (onScreen && !document.hidden) frame(ctx, state, w, h, t / 1000);
    raf = requestAnimationFrame(loop);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(canvas.parentElement!);
  const io = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
  io.observe(canvas);
  resize();
  if (!still) raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
  };
}

export const PINK = "255, 46, 126";
export const LIGHT_PINK = "255, 122, 182";
export const PURPLE = "192, 76, 253";
