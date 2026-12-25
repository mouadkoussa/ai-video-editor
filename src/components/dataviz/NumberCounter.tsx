import React from 'react';
import { interpolate, useCurrentFrame, Easing } from 'remotion';
import { useVisualTheme } from '../../themes/visual-theme';
import { BaseAnimationProps, ODOMETER_EASING } from '../base/types';

interface NumberCounterProps extends BaseAnimationProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  fontSize?: number;
  fontWeight?: number | string;
  color?: string;
  fontFamily?: 'display' | 'body' | 'mono';
}

const DIGITS = '0123456789';

export const NumberCounter: React.FC<NumberCounterProps> = ({
  value,
  from = 0,
  duration = 30,
  delay = 0,
  prefix = '',
  suffix = '',
  decimals = 0,
  fontSize = 72,
  fontWeight = 700,
  color,
  fontFamily = 'mono',
  easing = ODOMETER_EASING,
}) => {
  const frame = useCurrentFrame();
  const theme = useVisualTheme();

  const textColor = color || theme.text;
  const font = fontFamily === 'mono' ? theme.fontMono :
               fontFamily === 'display' ? theme.fontDisplay : theme.font;

  const formattedValue = value.toFixed(decimals);
  const lineH = fontSize * 1.1;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        fontFamily: font,
        fontSize: `${fontSize}px`,
        fontWeight: fontWeight,
        color: textColor,
      }}
    >
      {prefix && <span>{prefix}</span>}
      <div style={{ display: 'inline-flex', overflow: 'hidden', height: lineH }}>
        {formattedValue.split('').map((ch, i) => {
          const target = DIGITS.indexOf(ch);
          if (target < 0) {
            return (
              <span key={i} style={{ lineHeight: `${lineH}px` }}>
                {ch}
              </span>
            );
          }

          const t = interpolate(
            frame,
            [from + delay + i * 2, from + delay + i * 2 + duration],
            [0, 1],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing,
            }
          );

          // Roll through then land
          const offset = (10 + target) * t * lineH;

          return (
            <span key={i} style={{ display: 'inline-block', height: lineH }}>
              <span
                style={{
                  display: 'block',
                  transform: `translateY(${-offset}px)`,
                }}
              >
                {(DIGITS + DIGITS).split('').map((d, j) => (
                  <span
                    key={j}
                    style={{
                      display: 'block',
                      lineHeight: `${lineH}px`,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </div>
      {suffix && <span>{suffix}</span>}
    </div>
  );
};
