import React, { useEffect, useState } from 'react';

interface GoldSparkle {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: string;
}

export default function MovingOrnaments() {
  const [sparkles, setSparkles] = useState<GoldSparkle[]>([]);

  useEffect(() => {
    // Generate beautiful golden sparkling light coordinates
    const items: GoldSparkle[] = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 90 + 5}%`,
      left: `${Math.random() * 90 + 5}%`,
      size: Math.random() * 8 + 6, // 6px to 14px
      delay: `${Math.random() * 4}s`,
    }));
    setSparkles(items);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {/* 1. Slow Rotating Traditional Mandala (Top-Left) */}
      <div className="absolute -top-16 -left-16 w-44 h-44 text-brand-gold opacity-[0.25] animate-spin-slow">
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
          {/* Detailed Traditional Javanese/Islamic Wedding Pattern */}
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" fill="none" />
          <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 1" fill="none" />
          {/* Inner Petals */}
          {Array.from({ length: 16 }).map((_, i) => (
            <path
              key={i}
              d="M50 50 C40 30, 60 30, 50 10 C40 30, 60 30, 50 50"
              transform={`rotate(${i * 22.5} 50 50)`}
              stroke="currentColor"
              strokeWidth="0.8"
              fill="none"
            />
          ))}
          {/* Outer Ring Dots */}
          {Array.from({ length: 24 }).map((_, i) => (
            <circle
              key={i}
              cx="50"
              cy="5"
              r="1.5"
              transform={`rotate(${i * 15} 50 50)`}
              fill="currentColor"
            />
          ))}
        </svg>
      </div>

      {/* 2. Slow Rotating Traditional Mandala (Bottom-Right) */}
      <div className="absolute -bottom-16 -right-16 w-44 h-44 text-brand-gold opacity-[0.25] animate-spin-slow" style={{ animationDirection: 'reverse' }}>
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" fill="none" />
          <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 1" fill="none" />
          {Array.from({ length: 16 }).map((_, i) => (
            <path
              key={i}
              d="M50 50 C40 30, 60 30, 50 10 C40 30, 60 30, 50 50"
              transform={`rotate(${i * 22.5} 50 50)`}
              stroke="currentColor"
              strokeWidth="0.8"
              fill="none"
            />
          ))}
          {Array.from({ length: 24 }).map((_, i) => (
            <circle
              key={i}
              cx="50"
              cy="5"
              r="1.5"
              transform={`rotate(${i * 15} 50 50)`}
              fill="currentColor"
            />
          ))}
        </svg>
      </div>

      {/* 3. Swaying Corner Lace (Top-Right) */}
      <div className="absolute top-4 right-4 w-12 h-12 text-brand-gold-dark opacity-40 animate-sway-slow">
        <svg viewBox="0 0 54 54" fill="none" stroke="currentColor" className="w-full h-full">
          <path d="M2 2 C15 5, 25 15, 30 30 C35 45, 45 50, 52 52" strokeWidth="1.5" />
          <path d="M2 15 C10 18, 18 25, 25 35" strokeWidth="0.75" strokeDasharray="2 2" />
          <path d="M15 2 C18 10, 25 18, 35 25" strokeWidth="0.75" strokeDasharray="2 2" />
          <circle cx="2" cy="2" r="3" fill="currentColor" />
          {/* Jasmine icon in lace */}
          <path d="M42 42 Q46 38 42 34 Q38 38 42 42 Z" fill="currentColor" />
          <path d="M42 42 Q38 46 42 50 Q46 46 42 42 Z" fill="currentColor" />
        </svg>
      </div>

      {/* 4. Swaying Corner Lace (Bottom-Left) */}
      <div className="absolute bottom-4 left-4 w-12 h-12 text-brand-gold-dark opacity-40 animate-sway-slow" style={{ animationDelay: '1.5s' }}>
        <svg viewBox="0 0 54 54" fill="none" stroke="currentColor" className="w-full h-full transform rotate-180">
          <path d="M2 2 C15 5, 25 15, 30 30 C35 45, 45 50, 52 52" strokeWidth="1.5" />
          <path d="M2 15 C10 18, 18 25, 25 35" strokeWidth="0.75" strokeDasharray="2 2" />
          <path d="M15 2 C18 10, 25 18, 35 25" strokeWidth="0.75" strokeDasharray="2 2" />
          <circle cx="2" cy="2" r="3" fill="currentColor" />
          <path d="M42 42 Q46 38 42 34 Q38 38 42 42 Z" fill="currentColor" />
          <path d="M42 42 Q38 46 42 50 Q46 46 42 42 Z" fill="currentColor" />
        </svg>
      </div>

      {/* 5. Golden Glowing Sparkles */}
      {sparkles.map((sparkle) => (
        <span
          key={sparkle.id}
          className="absolute animate-sparkle"
          style={{
            top: sparkle.top,
            left: sparkle.left,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            animationDelay: sparkle.delay,
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-brand-gold">
            {/* Elegant 4-point star sparkle */}
            <path
              d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"
              fill="currentColor"
              className="drop-shadow-[0_0_3px_rgba(212,175,55,0.8)]"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
