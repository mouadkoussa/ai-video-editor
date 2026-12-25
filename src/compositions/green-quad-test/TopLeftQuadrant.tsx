import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';

export const TopLeftQuadrant: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: 0 - 3.5s (Frames 0 - 105)
  // Phase 2: 3.5 - 7.5s (Frames 105 - 225)
  // Phase 3: 7.5 - 11.9s (Frames 225 - 357)

  const phase1Progress = interpolate(frame, [0, 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const phase2Progress = interpolate(frame, [105, 225], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const phase3Progress = interpolate(frame, [225, 357], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Background transition: Black for phase 1, White for phase 2, Dark for phase 3
  let bgColor = '#000000';
  if (frame >= 105 && frame < 225) {
    bgColor = '#FFFFFF';
  } else if (frame >= 225) {
    bgColor = '#17251E';
  }

  // Phase 1 animations
  const introOpacity = interpolate(frame, [0, 25, 80, 105], [0, 1, 1, 0], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const v3Scale = interpolate(frame, [80, 105], [0.8, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phase 2 animations (Macro Calendar)
  const calOpacity = interpolate(frame, [105, 120, 210, 225], [0, 1, 1, 0], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Phase 3 animations (News feed & Nav)
  const newsOpacity = interpolate(frame, [225, 240, 350], [0, 1, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: bgColor,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
        color: frame >= 105 && frame < 225 ? '#17251E' : '#FFFFFF',
        padding: '40px',
      }}
    >
      {/* Background glowing green orbs in phase 1 & 3 */}
      {frame < 105 && (
        <div
          style={{
            position: 'absolute',
            width: '350px',
            height: '350px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(134,239,172,0.25) 0%, rgba(22,163,74,0.1) 60%, transparent 100%)',
            filter: 'blur(40px)',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) scale(${1 + Math.sin(frame * 0.05) * 0.1})`,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Phase 1: Editorial Intro */}
      {frame < 105 && (
        <div
          style={{
            opacity: introOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            zIndex: 2,
          }}
        >
          {frame < 75 ? (
            <>
              <div style={{ fontSize: '20px', letterSpacing: '4px', textTransform: 'uppercase', color: '#86EFAC', marginBottom: '12px', fontWeight: 600 }}>
                Introducing
              </div>
              <div style={{ fontSize: '56px', fontWeight: 800, letterSpacing: '-1px', background: 'linear-gradient(135deg, #FFFFFF 0%, #86EFAC 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Based
              </div>
            </>
          ) : (
            <div
              style={{
                transform: `scale(${v3Scale})`,
                fontSize: '72px',
                fontWeight: 900,
                letterSpacing: '-2px',
                background: 'linear-gradient(135deg, #16A34A 0%, #86EFAC 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 0 30px rgba(22,163,74,0.4)',
              }}
            >
              V3
            </div>
          )}
        </div>
      )}

      {/* Phase 2: Macro Calendar Feed */}
      {frame >= 105 && frame < 225 && (
        <div
          style={{
            opacity: calOpacity,
            width: '100%',
            maxWidth: '800px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            zIndex: 2,
          }}
        >
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#16A34A', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '4px' }}>
            See what moves the market
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { date: 'FRI 04', event: 'Nonfarm payrolls', impact: 'High', active: false },
              { date: 'FRI 04', event: 'Unemployment rate', impact: 'Medium', active: false },
              { date: 'THU 10', event: 'Jobless claims', impact: 'High', active: true },
              { date: 'FRI 11', event: 'Consumer Price Index (CPI)', impact: 'High', active: false },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 18px',
                  backgroundColor: item.active ? 'rgba(22,163,74,0.08)' : '#F8FAF9',
                  borderRadius: '12px',
                  border: item.active ? '1.5px solid #16A34A' : '1px solid #E2E8F0',
                  boxShadow: item.active ? '0 4px 20px rgba(22,163,74,0.15)' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: item.active ? '#16A34A' : '#64748B', width: '60px' }}>
                    {item.date}
                  </span>
                  <span style={{ fontSize: '16px', fontWeight: item.active ? 700 : 500, color: '#0F172A' }}>
                    {item.event}
                  </span>
                </div>
                {item.active && (
                  <div
                    style={{
                      backgroundColor: '#16A34A',
                      color: '#FFFFFF',
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: '20px',
                      letterSpacing: '1px',
                    }}
                  >
                    NOW
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Phase 3: News Feed & Nav */}
      {frame >= 225 && (
        <div
          style={{
            opacity: newsOpacity,
            width: '100%',
            maxWidth: '840px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            zIndex: 2,
          }}
        >
          {/* Top Nav Strip */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '12px',
              borderBottom: '1px solid rgba(255,255,255,0.15)',
            }}
          >
            <div style={{ display: 'flex', gap: '18px', fontSize: '13px', fontWeight: 600, color: '#94A3B8' }}>
              <span style={{ color: '#86EFAC' }}>Macro</span>
              <span>Traders</span>
              <span>Markets</span>
              <span>For You</span>
            </div>
            <div
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: 'rgba(22,163,74,0.2)',
                border: '1.5px solid #86EFAC',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 12px rgba(134,239,172,0.4)',
              }}
            >
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#86EFAC' }} />
            </div>
          </div>

          {/* Financial Headlines */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              style={{
                padding: '16px',
                backgroundColor: 'rgba(23,37,30,0.8)',
                borderRadius: '12px',
                border: '1px solid rgba(134,239,172,0.3)',
              }}
            >
              <div style={{ fontSize: '12px', color: '#86EFAC', fontWeight: 600, marginBottom: '6px' }}>BREAKING • LIVE FEED</div>
              <div style={{ fontSize: '16px', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.4 }}>
                Global liquidity surges as decentralized yield protocols adopt green-backed treasury reserves.
              </div>
            </div>
            <div
              style={{
                padding: '14px 16px',
                backgroundColor: 'rgba(255,255,255,0.03)',
                borderRadius: '12px',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 500, color: '#CBD5E1' }}>
                Fed signals steady rate trajectory amid robust employment and stabilizing CPI figures.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
