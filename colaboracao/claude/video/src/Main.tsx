// Linha do tempo única (SHOTS é a fonte de verdade; trilha e cortes derivam dela).
import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { useFonts } from './parts';
import * as S from './scenes';

const list = [
  ['old', S.OLD_DUR, S.SceneOld],
  ['glitch', S.GLITCH_DUR, S.SceneGlitch],
  ['brand', S.BRAND_DUR, S.SceneBrand],
  ['home', S.HOME_DUR, S.SceneHome],
  ['wall', S.WALL_DUR, S.SceneWall],
  ['ai', S.AI_DUR, S.SceneAssistant],
  ['theme', S.THEME_DUR, S.SceneTheme],
  ['outro', S.OUTRO_DUR, S.SceneOutro],
] as const;
let acc = 0;
export const SHOTS = list.map(([name, dur, Comp]) => { const s = { name, from: acc, dur, Comp }; acc += dur; return s; });
export const TOTAL = acc;

const Local: React.FC<{ Comp: React.FC<{ f: number }> }> = ({ Comp }) => <Comp f={useCurrentFrame()} />;

export const Main: React.FC<{ bgm?: boolean }> = ({ bgm = true }) => {
  useFonts();
  const frame = useCurrentFrame();
  void frame;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {SHOTS.map((s) => (
        <Sequence key={s.name} from={s.from} durationInFrames={s.dur} name={s.name}>
          <Local Comp={s.Comp} />
        </Sequence>
      ))}
      {bgm && (
        <Audio src={staticFile('audio/bgm-tech-house.mp3')}
          volume={(f) => 0.55 * interpolate(f, [0, 12, TOTAL - 50, TOTAL - 4], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />
      )}
    </AbsoluteFill>
  );
};
