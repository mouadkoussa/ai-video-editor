import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { useVisualTheme } from '../../themes/visual-theme';
import { BaseAnimationProps, DEFAULT_EASING } from '../base/types';

interface TextRevealProps extends BaseAnimationProps {
  text: string;
  fontSize?: number;
  fontWeight?: number | string;
  color?: string;
  stagger?: number;
  align?: 'left' | 'center' | 'right';
  fontFamily?: 'display' | 'body' | 'mono';
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  from = 0,
  duration = 20,
  fontSize = 48,
  fontWeight = 700,
  color,
  stagger = 2,
  align = 'center',
  fontFamily = 'display',
  easing = DEFAULT_EASING,
}) => {
  const frame = useCurrentFrame();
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
        gap: '0.25em',
        fontFamily: font,
        fontSize: `${fontSize}px`,
        fontWeight: fontWeight,
        color: textColor,
        textAlign: align,
      }}
    >
      {words.map((word, wordIndex) => {
        // Calculate cumulative character count for staggering
        const previousChars = words.slice(0, wordIndex).join(' ').length + (wordIndex > 0 ? 1 : 0);

        return (
          <span key={wordIndex} style={{ display: 'inline-flex', whiteSpace: 'nowrap' }}>
            {word.split('').map((char, charIndex) => {
              const charPosition = previousChars + charIndex;
              const startFrame = from + charPosition * stagger;

              const progress = interpolate(
                frame,
                [startFrame, startFrame + duration],
                [0, 1],
                {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing,
                }
              );

              return (
                <span
                  key={charIndex}
                  style={{
                    display: 'inline-block',
                    opacity: progress,
                    transform: `translateY(${(1 - progress) * 20}px)`,
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
    </div>
  );
};
