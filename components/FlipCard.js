'use client';
import { useState } from 'react';

// 3D flip: hover on fine pointers, tap on touch, Enter/Space or focus on keyboard.
// Both faces share one box, so nothing jumps. Reduced motion = opacity swap (CSS).
export default function FlipCard({ className = '', front, back, label, reveal = false }) {
  const [flipped, setFlipped] = useState(false);

  const onClick = (e) => {
    if (e.target.closest('a, button')) return;
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    setFlipped((f) => !f);
  };

  return (
    <div className={`flip ${className}${flipped ? ' is-flipped' : ''}`} onClick={onClick} data-reveal={reveal || undefined}>
      <div className="flip__inner">
        <div
          className="flip__face flip__front"
          tabIndex={0}
          role="button"
          aria-label={`${label}: show details`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
        >
          {front}
        </div>
        <div className="flip__face flip__back">{back}</div>
      </div>
    </div>
  );
}
