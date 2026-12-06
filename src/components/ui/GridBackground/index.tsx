/**
 * The modular grid, drawn as four columns of hairlines across the page width.
 * Purely decorative — it sits behind the content and never takes pointer
 * events.
 *
 * Fixed rather than absolute: the pattern is vertical-only, so a viewport-sized
 * layer looks identical to one stretched over the whole document while painting
 * a fraction of the area — the document-tall version repainted a ~6000px
 * gradient on every scroll frame.
 */
export function GridBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 mx-auto max-w-page"
      style={{
        backgroundImage:
          'repeating-linear-gradient(to right, color-mix(in srgb, var(--color-text) 4%, transparent) 0 1px, transparent 1px 25%)',
        backgroundSize: '100% 100%',
      }}
    />
  );
}

export default GridBackground;
