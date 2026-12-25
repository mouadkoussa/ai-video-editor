import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

export const BottomLeftQuadrant: React.FC = () => {
  const frame = useCurrentFrame();

  // Cycle between phone UI and large Deposit button CTA (every 120 frames / 4 seconds)
  const cycleFrame = frame % 120;
  const showCtaButton = cycleFrame >= 70;

  // Rolling Net Worth counter animation
  const netWorth = Math.round(interpolate(cycleFrame, [0, 50], [1303, 18450], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateRight: 'clamp',
  }));

  const floatOffset = Math.sin(frame * 0.08) * 8;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#EDF4EF',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      {/* Background subtle green glow */}
      <div
        style={{
          position: 'absolute',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(134,239,172,0.3) 0%, transparent 70%)',
          filter: 'blur(60px)',
          bottom: '-50px',
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
        }}
      />

      {!showCtaButton ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            zIndex: 2,
            transform: `translateY(${floatOffset}px)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          <div style={{ fontSize: '14px', fontWeight: 700, color: '#16A34A', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
            Spend crypto as you go
          </div>

          {/* Floating Phone Mockup UI */}
          <div
            style={{
              width: '280px',
              height: '360px',
              backgroundColor: '#17251E',
              borderRadius: '28px',
              padding: '20px',
              boxShadow: '0 20px 50px rgba(23,37,30,0.3)',
              border: '2px solid rgba(134,239,172,0.3)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              color: '#FFFFFF',
            }}
          >
            {/* Phone Header / Tabs */}
            <div style={{ display: 'flex', gap: '8px', fontSize: '12px', fontWeight: 600 }}>
              <div style={{ backgroundColor: '#16A34A', padding: '4px 10px', borderRadius: '12px', color: '#FFFFFF' }}>All</div>
              <div style={{ color: '#94A3B8', padding: '4px 6px' }}>Trading</div>
              <div style={{ color: '#94A3B8', padding: '4px 6px' }}>Card</div>
              <div style={{ color: '#94A3B8', padding: '4px 6px' }}>Staking</div>
            </div>

            {/* Net Worth Display */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', margin: '20px 0' }}>
              <span style={{ fontSize: '12px', color: '#86EFAC', fontWeight: 600 }}>Total Net Worth</span>
              <span style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '-1px' }}>
                ${netWorth.toLocaleString()}
              </span>
            </div>

            {/* Action Buttons inside phone */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ flex: 1, backgroundColor: '#16A34A', padding: '10px 0', borderRadius: '10px', textAlign: 'center', fontSize: '12px', fontWeight: 700 }}>
                Deposit
              </div>
              <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.08)', padding: '10px 0', borderRadius: '10px', textAlign: 'center', fontSize: '12px', fontWeight: 600 }}>
                Withdraw
              </div>
              <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.08)', padding: '10px 0', borderRadius: '10px', textAlign: 'center', fontSize: '12px', fontWeight: 600 }}>
                Transfer
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Large Glossy Deposit Button CTA */
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2,
            gap: '16px',
          }}
        >
          <div
            style={{
              padding: '24px 56px',
              background: 'linear-gradient(135deg, #16A34A 0%, #86EFAC 100%)',
              borderRadius: '40px',
              boxShadow: '0 16px 40px rgba(22,163,74,0.35)',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              border: '2px solid rgba(255,255,255,0.4)',
              transform: `scale(${1 + Math.sin(frame * 0.1) * 0.03})`,
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#16A34A',
                fontWeight: 900,
                fontSize: '16px',
              }}
            >
              ↓
            </div>
            <span style={{ fontSize: '28px', fontWeight: 800, color: '#17251E', letterSpacing: '-0.5px' }}>
              Deposit Now
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
