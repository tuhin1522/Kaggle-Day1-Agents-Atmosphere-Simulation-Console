import React from 'react';
import { Particle } from '../types';

interface ParticleRendererProps {
  particle: Particle;
}

export const ParticleRenderer: React.FC<ParticleRendererProps> = ({ particle }) => {
  const { type, x, size, color, variant, driftX, rotAngle, rotAngleStart, rotAngleEnd, duration, delay, maxOpacity } = particle;

  // Render individual Snowflake SVG variant
  const renderSnowflake = () => {
    switch (variant) {
      case 0:
        // Classical Star Crystal
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-full h-full drop-shadow-[0_2px_4px_rgba(186,230,253,0.3)]"
          >
            <line x1="12" y1="2" x2="12" y2="22" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
            <line x1="4.93" y1="19.07" x2="19.07" y2="4.93" />
            <path d="M12 5l3 3m-6 0l3-3" />
            <path d="M12 19l3-3m-6 0l3 3" />
            <path d="M5 12l3 3m0-6L5 12" />
            <path d="M19 12l-3 3m0-6l3 3" />
          </svg>
        );
      case 1:
        // Stellar Ornate Prism
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke={color}
            strokeWidth="1.2"
            strokeLinecap="round"
            className="w-full h-full drop-shadow-[0_2px_6px_rgba(255,255,255,0.4)]"
          >
            <circle cx="12" cy="12" r="2" fill="currentColor" fillOpacity="0.2" />
            <line x1="12" y1="1" x2="12" y2="23" />
            <line x1="1" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="4.22" x2="19.78" y2="19.78" />
            <line x1="4.22" y1="19.78" x2="19.78" y2="4.22" />
            {/* Ice crystal dendrites */}
            <path d="M12 4l2 2m-4 0l2-2M12 20l2-2m-4 0l2 2" />
            <path d="M4 12l2 2m0-4l-2 2M20 12l-2 2m0-4l2 2" />
            <circle cx="12" cy="6" r="0.75" fill="currentColor" />
            <circle cx="12" cy="18" r="0.75" fill="currentColor" />
            <circle cx="6" cy="12" r="0.75" fill="currentColor" />
            <circle cx="18" cy="12" r="0.75" fill="currentColor" />
          </svg>
        );
      default:
        // Branching Stellar Crystal
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            className="w-full h-full drop-shadow-[0_2px_4px_rgba(255,255,255,0.2)]"
          >
            <line x1="12" y1="3" x2="12" y2="21" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <path d="M12 7l4-2m-8 0l4 2" />
            <path d="M12 17l4 2m-8 0l4-2" />
            <path d="M7 12l-2 4m0-8l2 4" />
            <path d="M17 12l2 4m0-8l-2 4" />
            <polygon points="12,10 14,12 12,14 10,12" fill="none" />
          </svg>
        );
    }
  };

  // Render individual 3D Glossy Balloon SVG
  const renderBalloon = () => {
    // Generate unique ID for matching gradient configuration
    const gradId = `balloon-gradient-${particle.id}`;
    
    // Choose balloon body shape depending on variant
    switch (variant) {
      case 1:
        // Heart Shaped Balloon
        return (
          <svg
            width={size}
            height={size * 1.5}
            viewBox="0 0 60 90"
            className="w-full h-full drop-shadow-[0_8px_16px_rgba(0,0,0,0.15)] overflow-visible"
          >
            <defs>
              <radialGradient id={gradId} cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
                <stop offset="25%" stopColor={color} />
                <stop offset="100%" stopColor={adjustColorBrightness(color, -40)} />
              </radialGradient>
            </defs>
            {/* Wavy Ribbon String */}
            <path
              d="M30,55 Q25,72 35,80 T28,95"
              fill="none"
              stroke="#999"
              strokeWidth="1.5"
              strokeDasharray="2,2"
              strokeLinecap="round"
            />
            {/* Balloon Body */}
            <path
              d="M12,23 C12,10 21,5 30,12 C39,5 48,10 48,23 C48,37 36,49 30,53 C24,49 12,37 12,23 Z"
              fill={`url(#${gradId})`}
            />
            {/* Knot Triangle */}
            <polygon points="30,52 27,57 33,57" fill={color} />
          </svg>
        );
      case 2:
        // Long Festive Oval Balloon
        return (
          <svg
            width={size * 0.8}
            height={size * 1.6}
            viewBox="0 0 60 110"
            className="w-full h-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.12)] overflow-visible"
          >
            <defs>
              <radialGradient id={gradId} cx="35%" cy="30%" r="68%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                <stop offset="40%" stopColor={color} />
                <stop offset="100%" stopColor={adjustColorBrightness(color, -50)} />
              </radialGradient>
            </defs>
            {/* Wavy Ribbon String */}
            <path
              d="M30,75 Q35,90 25,100 T32,115"
              fill="none"
              stroke="#888"
              strokeWidth="1.2"
              className="opacity-70"
            />
            {/* Balloon Body (Longer oval) */}
            <ellipse cx="30" cy="40" rx="20" ry="34" fill={`url(#${gradId})`} />
            {/* Knot Button */}
            <polygon points="30,74 26,79 34,79" fill={color} />
          </svg>
        );
      default:
        // Standard Tear-drop Balloon
        return (
          <svg
            width={size}
            height={size * 1.5}
            viewBox="0 0 60 90"
            className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.18)] overflow-visible"
          >
            <defs>
              <radialGradient id={gradId} cx="35%" cy="30%" r="60%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                <stop offset="30%" stopColor={color} />
                <stop offset="100%" stopColor={adjustColorBrightness(color, -40)} />
              </radialGradient>
            </defs>
            {/* Wavy Ribbon String */}
            <path
              d="M30,62 Q25,75 35,88 T28,102"
              fill="none"
              stroke="#999"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Balloon Body */}
            <path
              d="M30,10 C16,10 12,24 12,38 C12,54 22,62 30,62 C38,62 48,54 48,38 C48,24 44,10 30,10 Z"
              fill={`url(#${gradId})`}
            />
            {/* Knot Triangle */}
            <polygon points="30,61 26,67 34,67" fill={color} />
          </svg>
        );
    }
  };

  // Setup inline CSS styles with custom variables for our @keyframes to query!
  const getParticleStyle = (): React.CSSProperties => {
    if (type === 'snowflake') {
      return {
        left: `${x}%`,
        width: `${size}px`,
        height: `${size}px`,
        top: `-80px`,
        opacity: 0,
        position: 'absolute',
        pointerEvents: 'none',
        // Inject variables consumed by Keyframe snowfall
        '--drift-x': `${driftX}px`,
        '--rot-angle': `${rotAngle}deg`,
        '--max-opacity': maxOpacity,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        zIndex: 50,
      } as React.CSSProperties;
    } else {
      return {
        left: `${x}%`,
        width: `${size}px`,
        height: `${size * 1.5}px`,
        bottom: `-120px`,
        opacity: 0,
        position: 'absolute',
        pointerEvents: 'none',
        // Inject variables consumed by Keyframe balloonFloat
        '--drift-x': `${driftX}px`,
        '--rot-angle-start': `${rotAngleStart ?? -10}deg`,
        '--rot-angle-end': `${rotAngleEnd ?? 15}deg`,
        '--max-opacity': maxOpacity,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        zIndex: 40,
      } as React.CSSProperties;
    }
  };

  const animationClassName = type === 'snowflake' ? 'animate-snowfall' : 'animate-balloon-float';

  return (
    <div style={getParticleStyle()} className={animationClassName}>
      {type === 'snowflake' ? renderSnowflake() : renderBalloon()}
    </div>
  );
};

// Helper utility to make a color darker or lighter for elegant shadow depth
function adjustColorBrightness(hex: string, percent: number): string {
  // Simple check for hex patterns
  let num = parseInt(hex.replace("#", ""), 16),
    amt = Math.round(2.55 * percent),
    R = (num >> 16) + amt,
    G = (num >> 8 & 0x00FF) + amt,
    B = (num & 0x0000FF) + amt;

  return "#" + (
    0x1000000 +
    (R < 255 ? R < 0 ? 0 : R : 255) * 0x10000 +
    (G < 255 ? G < 0 ? 0 : G : 255) * 0x100 +
    (B < 255 ? B < 0 ? 0 : B : 255)
  ).toString(16).slice(1);
}
