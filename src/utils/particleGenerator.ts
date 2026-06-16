/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Particle } from '../types';

// Helper to generate a unique random ID
export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
};

/**
 * Creates an elegant, custom snowflake particle
 */
export const createSnowflake = (id: string = generateId()): Particle => {
  const x = Math.random() * 92 + 4; // Margin safeguards (4% to 96%)
  const size = Math.floor(Math.random() * 11) + 22; // 22px to 32px (Medium snowflake size)
  const duration = Math.random() * 2.2 + 3.8; // 3.8s to 6s
  const driftX = (Math.random() - 0.5) * 90; // drift offset -45px to +45px
  const rotAngle = Math.random() * 240 + 120; // 120 - 360 degree rot
  const delay = Math.random() * 0.25; // staggered release timing
  const maxOpacity = Math.random() * 0.35 + 0.65; // 0.65 to 1.0 opacity for natural depth

  // Aesthetic crisp frozen color palette
  const colors = [
    '#ffffff', // Ice white
    '#f0f9ff', // Sky 50
    '#e0f2fe', // Sky 100
    '#bae6fd', // Sky 200 (soft powder blue)
    '#f1f5f9', // Slate 100
  ];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const variant = Math.floor(Math.random() * 3); // Matches our 3 SVG variants

  return {
    id,
    type: 'snowflake',
    x,
    size,
    duration,
    delay,
    driftX,
    rotAngle,
    maxOpacity,
    color,
    variant,
    spawnedAt: Date.now(),
  };
}

/**
 * Creates an elegant, custom balloon particle with 3D gradients
 */
export const createBalloon = (id: string = generateId()): Particle => {
  const x = Math.random() * 88 + 6; // Margin safeguards (6% to 94%)
  const size = Math.floor(Math.random() * 14) + 44; // 44px to 57px (Medium premium balloon size)
  const duration = Math.random() * 2.2 + 4.2; // 4.2s to 6.4s floating time
  const driftX = (Math.random() - 0.5) * 110; // drift offset -55px to +55px
  const rotAngleStart = (Math.random() - 0.5) * 22; // starting sway -11deg to +11deg
  const rotAngleEnd = (Math.random() - 0.5) * 30 + (Math.random() > 0.5 ? 15 : -15); // terminal rotation
  const delay = Math.random() * 0.3; // staggered spawn entry delay
  const maxOpacity = Math.random() * 0.12 + 0.88; // 0.88 to 1.0 opacity

  // Sophisticated corporate/festive palette (avoiding overly bright neon cartoonishness)
  const colors = [
    '#e11d48', // Rich Rose
    '#0284c7', // Slate Blue Sky
    '#059669', // Emerald Mint
    '#ca8a04', // Champagne Gold / Amber
    '#7c3aed', // Royal Violet / Indigo
    '#db2777', // Magenta Silk
    '#ea580c', // Soft Rust Orange
  ];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const variant = Math.floor(Math.random() * 3); // Matches Heart, Oval, Tear-Drop SVGs

  return {
    id,
    type: 'balloon',
    x,
    size,
    duration,
    delay,
    driftX,
    rotAngle: 0,
    rotAngleStart,
    rotAngleEnd,
    maxOpacity,
    color,
    variant,
    spawnedAt: Date.now(),
  };
}
