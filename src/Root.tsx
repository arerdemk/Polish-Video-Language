import React from 'react';
import {Composition} from 'remotion';
import {Poprosze, POPROSZE_DURATION} from './videos/Poprosze';
import {Menu, MENU_DURATION} from './videos/Menu';
import {Mianownik, MIANOWNIK_DURATION} from './videos/Mianownik';
import {FPS} from './theme';

export const Root: React.FC = () => (
  <>
    <Composition id="Mianownik" component={Mianownik} durationInFrames={MIANOWNIK_DURATION} fps={FPS} width={1080} height={1920} />
    <Composition id="Poprosze" component={Poprosze} durationInFrames={POPROSZE_DURATION} fps={FPS} width={1080} height={1920} />
    <Composition id="Menu" component={Menu} durationInFrames={MENU_DURATION} fps={FPS} width={1080} height={1920} />
  </>
);
