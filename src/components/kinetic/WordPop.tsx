import React from 'react';
import { interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';
import { useVisualTheme } from '../../themes/visual-theme';
import { BaseAnimationProps, BOUNCE_EASING } from '../base/types';

interface WordPopProps extends BaseAnimationProps {
  text: string;
  fontSize?: number;
  fontWeight?: number | string;
  color?: string;
  stagger?: number;
  align?: 'left' | 'center' | 'right';
  fontFamily?: 'display' | 'body' | 'mono';
}

export const WordPop: React.FC<WordPopProps> = ({
  text,
  from = 0,
  duration = 15,
  fontSize = 64,
  fontWeight = 800,
  color,
  stagger = 4,
  align = 'center',
  fontFamily = 'display',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = useVisualTheme();

  const textColor = color || theme.text;
  const font = fontFamily === 'display' ? theme.fontDisplay :
               fontFamily === 'mono' ? theme.fontMono : theme.font;

  const words = text.split(' ');

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
        gap: '0.3em',
        fontFamily: font,
        fontSize: `${fontSize}px`,
        fontWeight: fontWeight,
        color: textColor,
        textAlign: align,
      }}
    >
      {words.map((word, index) => {
        const startFrame = from + index * stagger;

        const scale = spring({
          frame: frame - startFrame,
          fps,
          config: {
            stiffness: 200,
            damping: 12,
            mass: 0.8,
          },
        });

        const opacity = interpolate(
          frame,
          [startFrame, startFrame + 5],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        return (
          <span
            key={index}
            style={{
              display: 'inline-block',
              opacity,
              transform: `scale(${scale})`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
