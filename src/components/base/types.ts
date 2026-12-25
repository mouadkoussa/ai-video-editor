import { Easing } from 'remotion';

export interface BaseAnimationProps {
  /** Start frame (0-indexed) */
  from?: number;
  /** Duration in frames */
  duration?: number;
  /** Optional delay in frames */
  delay?: number;
  /** Easing function */
  easing?: (t: number) => number;
  /** Optional class name */
  className?: string;
  /** Respect prefers-reduced-motion */
  reducedMotion?: boolean;
}

export const DEFAULT_EASING = Easing.bezier(0.25, 0.46, 0.45, 0.94);
export const BOUNCE_EASING = Easing.bezier(0.34, 1.56, 0.64, 1);
export const ODOMETER_EASING = Easing.bezier(0.25, 0.8, 0.25, 1);
export const EXPO_OUT = Easing.bezier(0.16, 1, 0.3, 1);

export const SPRING_CONFIG = {
  stiffness: 280,
  damping: 22,
  mass: 1,
};

export const SNAPPY_SPRING = {
  stiffness: 400,
  damping: 25,
};
