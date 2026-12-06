'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * A word painted on canvas: the letterforms are filled solid, then curved
 * lines sweep through them, clipped to the glyph shapes. Adapted from
 * Aceternity's Canvas Text with four changes this site needs.
 *
 *  - The word stays in the DOM as real text and only becomes transparent once
 *    the canvas has actually painted, so it survives no-JS, a failed 2D
 *    context and the gap before hydration rather than disappearing.
 *  - It waits for the webfont. Measuring before Bricolage loads sizes and
 *    draws the fallback face, which is a different width — the canvas would
 *    settle on the wrong glyphs.
 *  - Motion stops under prefers-reduced-motion: one static frame, no loop.
 *  - Colours resolve from the theme tokens and re-resolve when the theme
 *    changes, so the word follows light and dark like everything else.
 */

interface Props {
  text: string;
  /** CSS custom property holding the solid fill behind the lines. */
  fillVar?: string;
  /** Opacities for the sweeping lines, painted in white over the fill. */
  lineAlphas?: number[];
  lineGap?: number;
  lineWidth?: number;
  curveIntensity?: number;
  /** Seconds for one full sweep. */
  duration?: number;
  className?: string;
}

const DEFAULT_ALPHAS = [0.62, 0.5, 0.4, 0.3, 0.22, 0.15, 0.1, 0.06];

export default function CanvasText({
  text,
  fillVar = '--color-accent',
  lineAlphas = DEFAULT_ALPHAS,
  lineGap = 5,
  lineWidth = 1.5,
  curveIntensity = 34,
  duration = 14,
  className = '',
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef(0);
  const paintedRef = useRef(false);

  const [painted, setPainted] = useState(false);
  const [fill, setFill] = useState('');
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [font, setFont] = useState('');

  const readFill = useCallback(() => {
    const value = getComputedStyle(document.documentElement).getPropertyValue(fillVar).trim();
    if (value) setFill(value);
  }, [fillVar]);

  /* The theme swap is a class change on <html>, which does not fire any event
     the canvas could listen for. */
  useEffect(() => {
    readFill();
    const observer = new MutationObserver(readFill);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [readFill]);

  /* Measure from the real span, so the canvas inherits whatever type the
     heading is using at this breakpoint without being told about it. */
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    let cancelled = false;
    const measure = () => {
      if (cancelled || !el) return;
      const rect = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const width = Math.ceil(rect.width);
      const height = Math.ceil(rect.height);
      /* Only swap the object when a number actually moved: a fresh object of
         equal values still re-renders, and the draw effect depends on it, so
         every idle measurement would restart the sweep from zero. */
      setBox((prev) => (prev.width === width && prev.height === height ? prev : { width, height }));
      setFont(`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`);
    };

    measure();
    document.fonts?.ready.then(measure).catch(() => {});

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [text]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !font || !fill || box.width === 0 || box.height === 0) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const { width, height } = box;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.ceil(width * dpr);
    canvas.height = Math.ceil(height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = font;
    const metrics = ctx.measureText(text);
    const baseline = (height + metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2;

    /* Lines start above the box and finish below it: at full bow a line can
       travel most of curveIntensity, and without the overscan the sweep
       leaves bald patches at the top and bottom of the glyphs. */
    const firstY = -curveIntensity;
    const lastY = height + curveIntensity;

    const draw = (phase: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // The glyphs, which every later operation is clipped to.
      ctx.globalCompositeOperation = 'source-over';
      ctx.font = font;
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#000';
      ctx.fillText(text, 0, baseline);

      // Flood the glyphs with the solid fill.
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = fill;
      ctx.fillRect(0, 0, width, height);

      // Sweep the lines over the fill, still inside the glyphs.
      ctx.globalCompositeOperation = 'source-atop';
      ctx.lineWidth = lineWidth;
      let index = 0;
      for (let y = firstY; y <= lastY; y += lineGap, index++) {
        const bow = Math.sin(phase + index * 0.12) * curveIntensity;
        const bowTail = Math.sin(phase + 0.5 + index * 0.12) * curveIntensity * 0.6;
        ctx.strokeStyle = `rgba(255,255,255,${lineAlphas[index % lineAlphas.length]})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(width * 0.33, y + bow, width * 0.66, y + bowTail, width, y);
        ctx.stroke();
      }

      ctx.globalCompositeOperation = 'source-over';
    };

    /* Handing over is a one-way trip, so it is latched in a ref: calling the
       setter from inside the frame loop would run it sixty times a second to
       set the same value. */
    const handOver = () => {
      if (!paintedRef.current) {
        paintedRef.current = true;
        setPainted(true);
      }
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      draw(0);
      handOver();
      return;
    }

    const start = performance.now();
    const loop = (now: number) => {
      draw(((now - start) / 1000 / duration) * Math.PI * 2);
      handOver();
      frameRef.current = requestAnimationFrame(loop);
    };
    frameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameRef.current);
  }, [text, font, fill, box, lineAlphas, lineGap, lineWidth, curveIntensity, duration]);

  return (
    <span className={`relative inline-block align-baseline ${className}`}>
      {/* The real word. It holds the space, gives the canvas its type, and is
          what is read and indexed — it only turns transparent once there is a
          painted canvas to take its place. */}
      <span ref={textRef} className="inline-block text-accent" style={painted ? { color: 'transparent' } : undefined}>
        {text}
      </span>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0"
        style={{ width: box.width || undefined, height: box.height || undefined }}
      />
    </span>
  );
}
