import React from 'react';
import {Composition} from 'remotion';
import {Poprosze, POPROSZE_DURATION} from './videos/Poprosze';
import {FPS} from './theme';

export const Root: React.FC = () => (
  <>
    <Composition id="Poprosze" component={Poprosze} durationInFrames={POPROSZE_DURATION} fps={FPS} width={1080} height={1920} />
  </>
);
