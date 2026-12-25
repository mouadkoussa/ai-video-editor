import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

export const BottomRightQuadrant: React.FC = () => {
  const frame = useCurrentFrame();

  // Text cycling animation: 3 phases across 357 frames
  const textCycleDuration = 357;
  const textPhase = Math.floor(frame / (textCycleDuration / 3));
  const localFrame = frame % textCycleDuration;

  // Cycle text indices: 0="Explore", 1="smarter", 2="with Infinity AI"
  const texts = ['Explore', 'smarter', 'with Infinity AI'];
  const textKey = textPhase % texts.length;

  // Swoosh sweep progress (moves from left to right across 357 frames)
  const sweepProgress = interpolate(frame, [0, 100, 220, 357], [0, 0.5, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Blooming glow progress (scales up during sweep)
  const glowScale = interpolate(frame, [0, 160, 300, 357], [0.8, 1.2, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#000000',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Swoosh Sweep Animation */}
      {sweepProgress > 0 && (
        <svg
          style={{
            position: 'absolute',
            left: '0',
            bottom: '80px',
            width: '100%',
            height: '120px',
            pointerEvents: 'none',
          }}
        >
          <path
            d={`M 50 ${200 - sweepProgress * 120} C 100 ${200 - sweepProgress * 120 - 60}, 200 ${200 - sweepProgress * 120 + 60}, 250 ${200 - sweepProgress * 120}`}
            stroke="none"
            fill={`url(#green-gradient-${frame})`}
            style={{ opacity: sweepProgress }}
          />
          <path
            d={`M 50 ${200 - sweepProgress * 120 - 15} L 250 ${200 - sweepProgress * 120 - 15}`}
            stroke="#16A34A"
            strokeWidth={3}
            strokeLinecap="round"
            opacity={sweepProgress * 0.8}
          />
          <path
            d={`M 50 ${200 - sweepProgress * 120} L 250 ${200 - sweepProgress * 120}`}
            stroke="#86EFAC"
            strokeWidth={3}
            strokeLinecap="round"
            opacity={sweepProgress * 0.6}
          />
        </svg>
      )}

      {/* Green Glow Gradient Definitions */}
      <defs>
        <linearGradient
          id="green-gradient-glow"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#86EFAC" />
        </linearGradient>

        <radialGradient id="green-gradient-circular" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#86EFAC" />
          <stop offset="50%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>

      {/* Cycling Text */}
      <div
        style={{
          fontSize: '72px',
          fontWeight: 900,
          color: '#FFFFFF',
          letterSpacing: '-2px',
          lineHeight: 1,
          textShadow: '0 0 40px rgba(134,239,172,0.4)',
          marginBottom: '40px',
        }}
      >
        {texts[textKey]}
      </div>

      {/* Blooming Infinity Emblem */}
      <div
        style={{
          width: Math.max(24, 48 * glowScale),
          height: Math.max(24, 48 * glowScale),
          position: 'relative',
          marginTop: '-80px',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background:
              glowScale > 1
                ? `radial-gradient(circle at 30% 30%, rgba(134,239,172,0.5) 0%, rgba(22,163,74,0.25) 50%, transparent 100%)`
                : `radial-gradient(circle at 30% 30%, rgba(134,239,172,0.3) 0%, rgba(22,163,74,0.1) 50%, transparent 100%)`,
            filter: `blur(${Math.max(8, 24 * glowScale)}px)`,
            boxShadow: `0 0 30px ${glowScale > 1 ? 'rgba(134,239,172,0.5)' : 'rgba(134,239,172,0.3)'}`,
            position: 'relative',
          }}
        />

        {/* Infinity Emblem with Cycling Text */}
        <div
          style={{
            width: '60px',
            height: '60px',
            position: 'relative',
            transform: `scale(${glowScale})`,
            marginTop: `${8 - 8 * glowScale}px`,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              background: '#16A34A',
              position: 'relative',
          }}
          />
          <div
            style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #86EFAC 0%, #16A34A 100%)',
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#17251E',
              fontWeight: 900,
              fontSize: '12px',
              textShadow: 'none',
          }}
          >
            <div style={{ fontSize: '14px', letterSpacing: '1px' }}>∞</div>
          </div>
        </div>
      </div>
    </div>
  );
};
