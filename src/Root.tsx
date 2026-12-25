import { Composition } from 'remotion';
import React from 'react';
import { GreenQuadTest } from './compositions/green-quad-test/GreenQuadTest';

export const Root = () => {
  return (
    <Composition
      id="green-quad-test"
      component={GreenQuadTest}
      durationInFrames={357}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
