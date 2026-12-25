import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

export const TopRightQuadrant: React.FC = () => {
  const frame = useCurrentFrame();

  // Orbital rotation angle
  const angle = frame * 0.03;

  // Wallet / counter animation cycle (loops every 120 frames / 4 seconds)
  const cycleFrame = frame % 120;
  const showExpanded = cycleFrame >= 45 && cycleFrame < 105;

  const expandProgress = interpolate(cycleFrame, [40, 55, 95, 110], [0, 1, 1, 0], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const widthVal = interpolate(expandProgress, [0, 1], [180, 420]);
  const opacityVal = interpolate(expandProgress, [0, 1], [0.8, 1]);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Background ambient soft green glow */}
      <div
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(134,239,172,0.18) 0%, transparent 70%)',
          filter: 'blur(50px)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      />

      {/* Orbiting pastel pill/chat-bubble icons */}
      <div
        style={{
          position: 'absolute',
          width: '280px',
          height: '280px',
          top: 'calc(50% - 140px)',
          left: 'calc(50% - 140px)',
          pointerEvents: 'none',
        }}
      >
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const itemAngle = angle + (i * Math.PI * 2) / 6;
          const x = Math.cos(itemAngle) * 110;
          const y = Math.sin(itemAngle) * 110;
          const scale = 0.8 + Math.sin(itemAngle) * 0.2;

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `calc(50% + ${x}px - 22px)`,
                top: `calc(50% + ${y}px - 22px)`,
                width: '44px',
                height: '44px',
                borderRadius: '22px',
                backgroundColor: i % 2 === 0 ? '#EDF4EF' : '#F0FDF4',
                border: '1.5px solid #86EFAC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${scale})`,
                boxShadow: '0 4px 12px rgba(22,163,74,0.12)',
              }}
            >
              <div
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: i % 2 === 0 ? '#16A34A' : '#86EFAC',
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Central Focused Pill / Wallet Counter */}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          width: `${widthVal}px`,
          height: '72px',
          backgroundColor: '#17251E',
          borderRadius: '36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          boxShadow: '0 12px 36px rgba(23,37,30,0.25)',
          border: '1.5px solid rgba(134,239,172,0.3)',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: '#16A34A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 16px rgba(134,239,172,0.6)',
            }}
          >
            <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#FFFFFF' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '13px', color: '#86EFAC', fontWeight: 700, letterSpacing: '0.5px' }}>
              0x082E...CA88
            </span>
            <span style={{ fontSize: '11px', color: '#94A3B8' }}>Verified Vault</span>
          </div>
        </div>

        {expandProgress > 0.2 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              opacity: opacityVal,
              transform: `scale(${interpolate(expandProgress, [0.2, 1], [0.9, 1])})`,
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: '18px', fontWeight: 800, color: '#FFFFFF' }}>$27.70M</span>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#86EFAC' }}>+22.24M</span>
          </div>
        )}
      </div>
    </div>
  );
};
