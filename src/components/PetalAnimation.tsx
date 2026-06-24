import { useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: string;
  size: number;
  delay: string;
  duration: string;
  rotation: string;
}

export default function PetalAnimation() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate static details for floating petals so we don't recalculate on every tick
    const items: Petal[] = Array.from({ length: 15 }).map((_, i) => {
      const left = `${Math.random() * 100}%`;
      const size = Math.random() * 14 + 10; // 10px to 24px
      const delay = `${Math.random() * 10}s`;
      const duration = `${Math.random() * 15 + 10}s`; // 10s to 25s
      const rotation = `${Math.random() * 360}deg`;
      return { id: i, left, size, delay, duration, rotation };
    });
    setPetals(items);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="petal inline-block"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            transform: `rotate(${petal.rotation})`,
          }}
        >
          {/* Detailed SVG Jasmine Blossom */}
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_2px_4px_rgba(255,20,147,0.15)]"
          >
            {/* White/cream petals */}
            <circle cx="50" cy="28" r="22" fill="#FFFFFF" />
            <circle cx="28" cy="50" r="22" fill="#FCFAFA" />
            <circle cx="72" cy="50" r="22" fill="#FBF9F9" />
            <circle cx="39" cy="74" r="22" fill="#FFFFFF" />
            <circle cx="61" cy="74" r="22" fill="#FCFAFA" />
            {/* Soft inner blush */}
            <circle cx="50" cy="50" r="14" fill="#FFF5f8" />
            {/* Gold/Yellow center pistils */}
            <circle cx="50" cy="50" r="7" fill="#FAD02C" />
            <circle cx="47" cy="47" r="3" fill="#D4AF37" />
            <circle cx="53" cy="53" r="2" fill="#FFD700" />
            {/* Golden light rays */}
            <circle cx="50" cy="50" r="2" fill="#FFFFFF" />
          </svg>
        </span>
      ))}
    </div>
  );
}
