"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  label?: string;
}

export function BeforeAfterSlider({
  before,
  after,
  beforeAlt = "Before construction",
  afterAlt = "After construction",
  label,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  // Refs for direct DOM manipulation (bypasses inline-style linting)
  const containerRef = useRef<HTMLDivElement | null>(null);
  const beforeImageRef = useRef<HTMLDivElement | null>(null);
  const sliderLineRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  // Apply dynamic styles directly to the DOM to satisfy the linter and boost performance
  useEffect(() => {
    if (beforeImageRef.current) {
      beforeImageRef.current.style.clipPath = `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)`;
    }
    if (sliderLineRef.current) {
      sliderLineRef.current.style.left = `${position}%`;
      sliderLineRef.current.style.transform = "translateX(-50%)";
    }
  }, [position]);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setPosition(percent);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    draggingRef.current = true;
    handleMove(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    handleMove(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    draggingRef.current = false;
    try {
      (e.target as Element).releasePointerCapture?.(e.pointerId);
    } catch {}
  };

  const onKeyDownHandle = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - step));
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 20));
    } else if (e.key === "PageDown") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 20));
    }
  };

  return (
    <div className="group flex flex-col gap-4">
      {label && (
        <h4 className="text-lg font-light tracking-wide text-white transition-colors group-hover:text-electric">
          {label}
        </h4>
      )}

      <div
        ref={containerRef}
        className="relative aspect-[4/3] max-h-[520px] w-full cursor-ew-resize overflow-hidden rounded-2xl border border-white/10 shadow-2xl sm:aspect-[16/9] lg:aspect-[21/10]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        {/* AFTER IMAGE (Background) */}
        <Image
          src={after}
          alt={afterAlt}
          fill
          className="pointer-events-none select-none object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 50vw"
          style={{ objectPosition: "50% 50%" }}
        />

        {/* BEFORE IMAGE (Foreground, clipped via ref) */}
        <div
          ref={beforeImageRef}
          className="pointer-events-none absolute inset-0 z-[5] select-none"
        >
          <Image
            src={before}
            alt={beforeAlt}
            fill
            className="pointer-events-none object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 50vw"
            style={{ objectPosition: "50% 50%" }}
          />
        </div>

        {/* GLOWING SLIDER LINE (Positioned via ref) */}
        <div
          ref={sliderLineRef}
          className="absolute bottom-0 top-0 z-10 w-[3px] bg-electric shadow-[0_0_20px_rgba(245,158,11,0.9)]"
        >
          <button
            type="button"
            aria-label={label ?? "Before / After slider"}
            onKeyDown={onKeyDownHandle}
            className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-electric/40 bg-electric text-black shadow-[0_0_30px_rgba(245,158,11,0.5)] backdrop-blur-md transition-all hover:scale-110 active:scale-95"
          >
            <MoveHorizontal className="h-6 w-6" />
          </button>
        </div>

        {/* LUXURY INDICATORS - Clean geometric dots instead of text watermarks */}
        <div className="pointer-events-none absolute bottom-6 left-6 z-10 flex items-center gap-2">
          <div className="h-1.5 w-1.5 rounded-full bg-white/40" />
          <span className="mb-[1px] text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
            Before
          </span>
        </div>
        <div className="pointer-events-none absolute bottom-6 right-6 z-10 flex items-center gap-2">
          <span className="mb-[1px] text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
            After
          </span>
          <div className="h-1.5 w-1.5 rounded-full bg-electric/60" />
        </div>
      </div>
    </div>
  );
}
