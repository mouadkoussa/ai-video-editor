import React from 'react';
import { useVideoConfig } from 'remotion';
import { TopLeftQuadrant } from './TopLeftQuadrant';
import { TopRightQuadrant } from './TopRightQuadrant';
import { BottomLeftQuadrant } from './BottomLeftQuadrant';
import { BottomRightQuadrant } from './BottomRightQuadrant';
import { Audio } from '@remotion/media';
import { staticFile } from 'remotion';

export const GreenQuadTest: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        width: `${useVideoConfig().width}px`,
        height: `${useVideoConfig().height}px`,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000000',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '1920px',
          height: '1080px',
          display: 'grid',
          gridTemplateColumns: '960px 960px',
          gridTemplateRows: '540px 540px',
          gap: '0',
          overflow: 'hidden',
        }}
      >
        {/* Top-Left Quadrant - fills its 960×540 grid cell */}
        <TopLeftQuadrant />

        {/* Top-Right Quadrant - fills its 960×540 grid cell */}
        <TopRightQuadrant />

        {/* Bottom-Left Quadrant - fills its 960×540 grid cell */}
        <BottomLeftQuadrant />

        {/* Bottom-Right Quadrant - fills its 960×540 grid cell */}
        <BottomRightQuadrant />
      </div>
      <Audio
        src={staticFile('Audio/Sound_Effects/ssfx/beep/beep.wav')}
        trimBefore={0}
        durationInFrames={357 * fps}
        volume={0.3}
        loop
      />
    </div>
  );
};
