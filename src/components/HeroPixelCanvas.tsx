import React, { useEffect, useRef } from 'react';

interface PixelCell {
  col: number;
  row: number;
  color: string;
  delay: number; // Staggered activation delay in ms
  startTime: number;
  duration: number; // Fade lifecycle duration in ms
  maxOpacity: number;
}

const CELL_SIZE = 32; // Matches bg-grid-subtle background-size: 32px 32px
const ACTIVATION_RADIUS = 84; // Radius around cursor to sample candidate cells
const SAFETY_MARGIN = 10; // Margin around text/interactive elements

// IPSO Brand Color Palette for pixel illumination
const BRAND_COLORS = [
  '#1E5F2F', // IPSO Dark Green (Primary)
  '#72B164', // IPSO Supporting Green
  '#1E5F2F', // Dark Green (weighted higher)
  '#72B164', // Supporting Green (weighted higher)
  '#F26522', // IPSO Orange (Occasional subtle accent)
  '#F58357', // IPSO Supporting Orange
];

export const HeroPixelCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const section = canvas.parentElement;
    if (!section) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Check prefers-reduced-motion for motion tuning (slower, simplified fade rather than disabling)
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = window.devicePixelRatio || 1;

    // Active illuminated cells indexed by "col,row"
    const activeCells = new Map<string, PixelCell>();

    // Cache of exclusion bounding boxes (relative to the section)
    let exclusionRects: DOMRect[] = [];
    let lastExclusionUpdate = 0;

    const updateExclusionRects = () => {
      const now = performance.now();
      if (now - lastExclusionUpdate < 120) return; // Throttle recalculation
      lastExclusionUpdate = now;

      const sectionRect = section.getBoundingClientRect();
      // Select typography and button elements to protect text clarity
      const elementsToExclude = section.querySelectorAll(
        'h1, p, a, button, [data-exclude-pixels="true"]'
      );

      const rects: DOMRect[] = [];
      elementsToExclude.forEach((el) => {
        const r = el.getBoundingClientRect();
        // Convert to section coordinates with safety margin
        rects.push(
          new DOMRect(
            r.left - sectionRect.left - SAFETY_MARGIN,
            r.top - sectionRect.top - SAFETY_MARGIN,
            r.width + SAFETY_MARGIN * 2,
            r.height + SAFETY_MARGIN * 2
          )
        );
      });
      exclusionRects = rects;
    };

    const isCellExcluded = (col: number, row: number) => {
      const cellLeft = col * CELL_SIZE;
      const cellTop = row * CELL_SIZE;
      const cellRight = cellLeft + CELL_SIZE;
      const cellBottom = cellTop + CELL_SIZE;

      for (let i = 0; i < exclusionRects.length; i++) {
        const r = exclusionRects[i];
        if (
          cellLeft < r.left + r.width &&
          cellRight > r.left &&
          cellTop < r.top + r.height &&
          cellBottom > r.top
        ) {
          return true;
        }
      }
      return false;
    };

    const handleResize = () => {
      dpr = window.devicePixelRatio || 1;
      const rect = section.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateExclusionRects();
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Track pointer position and activate candidate cells
    let lastPointerX = -1000;
    let lastPointerY = -1000;

    const handlePointerMove = (e: PointerEvent | MouseEvent) => {
      // Touch-only pointer types (touch screens without fine pointing) should not trigger pixel illumination
      if ('pointerType' in e && e.pointerType === 'touch') return;

      const rect = section.getBoundingClientRect();
      const pointerX = e.clientX - rect.left;
      const pointerY = e.clientY - rect.top;

      // Filter micro-jitter (<4px)
      const dist = Math.hypot(pointerX - lastPointerX, pointerY - lastPointerY);
      if (dist < 4) return;

      lastPointerX = pointerX;
      lastPointerY = pointerY;

      updateExclusionRects();

      const centerCol = Math.floor(pointerX / CELL_SIZE);
      const centerRow = Math.floor(pointerY / CELL_SIZE);
      const maxColDist = Math.ceil(ACTIVATION_RADIUS / CELL_SIZE);
      const maxRowDist = Math.ceil(ACTIVATION_RADIUS / CELL_SIZE);

      const now = performance.now();

      for (let dc = -maxColDist; dc <= maxColDist; dc++) {
        for (let dr = -maxRowDist; dr <= maxRowDist; dr++) {
          const col = centerCol + dc;
          const row = centerRow + dr;

          if (col < 0 || row < 0 || col * CELL_SIZE >= width || row * CELL_SIZE >= height) {
            continue;
          }

          const cellCenterX = col * CELL_SIZE + CELL_SIZE / 2;
          const cellCenterY = row * CELL_SIZE + CELL_SIZE / 2;
          const cellDist = Math.hypot(pointerX - cellCenterX, pointerY - cellCenterY);

          if (cellDist > ACTIVATION_RADIUS) continue;

          const key = `${col},${row}`;
          if (activeCells.has(key)) continue;

          // Individual candidate cell exclusion check against text and buttons
          if (isCellExcluded(col, row)) continue;

          // Probabilistic activation: closer cells have higher probability (~40-50%)
          const prob = (1 - cellDist / ACTIVATION_RADIUS) * 0.52;
          if (Math.random() > prob) continue;

          // Select color
          const color = BRAND_COLORS[Math.floor(Math.random() * BRAND_COLORS.length)];

          // If user prefers reduced motion, eliminate delay and use gentle static fade
          const delay = isReducedMotion ? 0 : Math.random() * 75;
          const duration = isReducedMotion ? 1200 : 700 + Math.random() * 400;
          const maxOpacity = 0.30 + Math.random() * 0.16;

          activeCells.set(key, {
            col,
            row,
            color,
            delay,
            startTime: now,
            duration,
            maxOpacity,
          });
        }
      }
    };

    // Attach to section for pointermove and mousemove fallback
    section.addEventListener('pointermove', handlePointerMove as EventListener);
    section.addEventListener('mousemove', handlePointerMove as EventListener);

    // Animation Loop
    const render = (time: number) => {
      if (activeCells.size > 0) {
        ctx.clearRect(0, 0, width, height);

        for (const [key, cell] of activeCells.entries()) {
          const elapsed = time - (cell.startTime + cell.delay);
          if (elapsed < 0) {
            // Waiting for staggered delay
            continue;
          }

          if (elapsed > cell.duration) {
            activeCells.delete(key);
            continue;
          }

          // Ease in quickly (first 15%), then gently fade out (remaining 85%)
          const progress = elapsed / cell.duration;
          let alpha: number;
          if (progress < 0.15) {
            alpha = (progress / 0.15) * cell.maxOpacity;
          } else {
            alpha = (1 - (progress - 0.15) / 0.85) * cell.maxOpacity;
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          ctx.fillStyle = cell.color;

          // Draw the precise 32x32px square grid tile with 1px border margin to align with grid lines
          const x = cell.col * CELL_SIZE + 1;
          const y = cell.row * CELL_SIZE + 1;
          const size = CELL_SIZE - 2;

          ctx.fillRect(x, y, size, size);
          ctx.restore();
        }
      } else {
        ctx.clearRect(0, 0, width, height);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      section.removeEventListener('pointermove', handlePointerMove as EventListener);
      section.removeEventListener('mousemove', handlePointerMove as EventListener);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 block w-full h-full"
    />
  );
};
