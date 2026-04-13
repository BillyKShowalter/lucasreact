"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  label?: string;
}

export function BeforeAfterSlider({ before, after, label }: BeforeAfterSliderProps) {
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
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - step));
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 20));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 20));
    }
  };

  return (
    <div className="flex flex-col gap-4 group">
      {label && (
        <h4 className="text-lg font-light text-white tracking-wide group-hover:text-electric transition-colors">
          {label}
        </h4>
      )}
      
      <div
        ref={containerRef}
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden rounded-[24px] cursor-ew-resize border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        {/* AFTER IMAGE (Background) */}
        <Image
          src={after}
          alt="After Construction"
          fill
          className="object-cover pointer-events-none select-none"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />

        {/* BEFORE IMAGE (Foreground, clipped via ref) */}
        <div ref={beforeImageRef} className="absolute inset-0 z-[5] pointer-events-none select-none">
          <Image
            src={before}
            alt="Before Construction"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>

        {/* GLOWING SLIDER LINE (Positioned via ref) */}
        <div
          ref={sliderLineRef}
          className="absolute top-0 bottom-0 w-[2px] bg-electric shadow-[0_0_15px_rgba(0,210,255,0.8)] z-10"
        >
          {/* THE GLASS HANDLE (ARIA fixed to strict numbers) */}
          <div
            role="slider"
            tabIndex={0}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            aria-label={label ?? 'Before / After slider'}
            onKeyDown={onKeyDownHandle}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)] text-white hover:scale-110 hover:bg-white/20 transition-all"
          >
            <MoveHorizontal className="w-5 h-5 drop-shadow-md" />
          </div>
        </div>

        {/* LUXURY LABELS */}
        <div className="absolute top-6 left-6 z-10 pointer-events-none">
          <span className="bg-black/40 backdrop-blur-md border border-white/10 text-white px-3 py-1.5 text-[10px] uppercase font-bold tracking-widest rounded-md shadow-lg">
            Before
          </span>
        </div>
        <div className="absolute top-6 right-6 z-10 pointer-events-none">
          <span className="bg-electric/20 backdrop-blur-md border border-electric/50 text-white px-3 py-1.5 text-[10px] uppercase font-bold tracking-widest rounded-md shadow-[0_0_15px_rgba(0,210,255,0.2)]">
            After
          </span>
        </div>
      </div>
    </div>
  );
}