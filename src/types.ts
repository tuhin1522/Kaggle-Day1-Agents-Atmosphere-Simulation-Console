/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SimulationType = 'snowflakes' | 'balloons' | null;

export interface Particle {
  id: string;
  type: 'snowflake' | 'balloon';
  x: number;             // Horizontal start position as percentage (0 - 100)
  size: number;          // Managed size in px representing "medium" correctly
  duration: number;      // Animation duration in seconds
  delay: number;         // Animation delay in seconds
  driftX: number;        // Horizontal wobble drift in pixels
  rotAngle: number;      // Total rotation angle
  rotAngleStart?: number;// Balloon starting wobble angle
  rotAngleEnd?: number;// Balloon ending wobble angle
  maxOpacity: number;    // Soft translucent variation
  color: string;         // Hex code or tailwind color description
  variant: number;       // Selects styled SVG templates
  spawnedAt: number;     // Timestamp used for garbage collection
}

export interface SimulationPreset {
  id: string;
  name: string;
  density: number;       // Spawn frequency or count multiplier
  label: string;
}

export interface SimulationStats {
  totalSnowflakesTriggered: number;
  totalBalloonsTriggered: number;
  totalEventsTriggered: number;
}
