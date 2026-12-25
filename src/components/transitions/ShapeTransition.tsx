import React from 'react';
import { interpolate, useCurrentFrame, Easing } from 'remotion';
import { useVisualTheme } from '../../themes/visual-theme';
import { BaseAnimationProps, DEFAULT_EASING } from '../base/types';

interface ShapeTransitionProps extends BaseAnimationProps {
  shape?: 'circle' | 'rectangle' | 'stroke';
  direction?: 'in' | 'out';
  color?: string;
  strokeWidth?: number;
  isActive?: boolean;
}

const SHAPE_DEFAULTS = {
  shape: 'circle' as 'circle' | 'rectangle' | 'stroke',
  direction: 'in' as 'in' | 'out',
  color: '#16A34A',
  strokeWidth: 4,
};

export const ShapeTransition: React.FC<ShapeTransitionProps> = ({
  isActive = true,
  from = 0,
  duration = 400,
  shape = SHAPE_DEFAULTS.shape,
  direction = SHAPE_DEFAULTS.direction,
  color = SHAPE_DEFAULTS.color,
  strokeWidth = SHAPE_DEFAULTS.strokeWidth,
  easing = DEFAULT_EASING,
}) => {
  if (!isActive) return null;

  const frame = useCurrentFrame();
  const theme = useVisualTheme();
  const textColor = color || theme.accent;

  const progress = interpolate(
    frame,
    [from, from + duration],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing }
  );

  // Outward progress
  const size = progress * 200;
  const stroke = progress;

  if (shape === 'circle') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: `-${size}px -${size}px`,
          borderRadius: '50%',
          border: `${strokeWidth * progress}px solid ${textColor}`,
          opacity: 0.3 + progress * 0.5,
          pointerEvents: 'none',
        }}
      />
    );
  }

  if (shape === 'rectangle') {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: `${strokeWidth * progress}px`,
          border: 'none',
          background: 'transparent',
          opacity: 0.1 + progress * 0.3,
          pointerEvents: 'none',
        }}
      />
    );
  }

  // stroke (progressively reveal by drawing SVG stroke)
  return null; // Handled differently
};

export const ShapeStrokeReveal = ({
  from = 0,
  duration = 400,
  color = '#16A34A',
  strokeWidth = 4,
}: { from?: number; duration?: number; color?: string; strokeWidth?: number }) => {
  const frame = useCurrentFrame();
  const theme = useVisualTheme();
  const textColor = color || theme.accent;

  const progress = interpolate(
    frame,
    [from, from + duration],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const dashArray = 200 - progress * 200;
  const stroke = progress;

  return (
    <svg
      style={{
        width: 100,
        height: 100,
        position: 'absolute',
        top: 0,
        left: 0,
        pointerEvents: 'none',
      }}
      viewBox="0 0 200 200"
    >
      <path
        stroke={textColor}
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={200}
        strokeDashoffset={200 - dashArray}
      >
        <animate
          attributeName="strokeDashoffset"
          values="200;0"
          dur="${duration}ms"
          from="200"
          to="0"
          begin="0s"
          fill="freeze"
        />
      </path>
    </svg>
  );
};
