// Linha do tempo única (SHOTS é a fonte de verdade; trilha e cortes derivam dela).
import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { useFonts } from './parts';
import * as S from './scenes';
import * as S2 from './scenes2';

const Outro: React.FC<{ f: number }> = ({ f }) => <S.SceneBrand f={f} tagline="Gestão financeira municipal" label={false} fadeAt={OUTRO_LEN - 10} />;
const OUTRO_LEN = 140;

const list = [
  ['aurora', S2.AURORA_DUR, S2.SceneAurora],
  ['brand', S.BRAND_DUR, S.SceneBrand],
  ['icon', S2.ICON_DUR, S2.SceneIcon],
  ['graze', S2.GRAZE_DUR, S2.SceneGraze],
  ['stack', S2.STACK_DUR, S2.SceneStack],
  ['cursors', S2.CURSOR_DUR, S2.SceneCursors],
  ['ai', S2.AI2_DUR, S2.SceneAssistant2],
  ['theme', S.THEME_DUR, S.SceneTheme],
  ['outro', OUTRO_LEN, Outro],
] as const;
let acc = 0;
export const SHOTS = list.map(([name, dur, Comp]) => { const s = { name, from: acc, dur, Comp }; acc += dur; return s; });
export const TOTAL = acc;
const at = (name: string, local: number) => SHOTS.find((s) => s.name === name)!.from + local;
// Efeitos sonoros (Mixkit, licença livre): sutis, só em movimento, toque e transição.
type Cue = { from: number; src: string; volume: number; dur?: number };
export const SFX: Cue[] = [
  { from: at('aurora', 101), src: 'whoosh-cinema', volume: 0.3 },          // fundo escurece
  { from: at('brand', 2), src: 'varredura-curta', volume: 0.2 },           // mira entra
  { from: at('brand', 32), src: 'whoosh-tunel', volume: 0.14, dur: 54 },   // letreiro se desenha
  { from: at('brand', 34), src: 'clique-interface', volume: 0.35 },        // mira trava
  ...[26, 46, 70, 98].map((l, i) => ({ from: at('icon', l - 1), src: i % 2 ? 'clique-bolha' : 'pop-leve', volume: 0.12 + i * 0.03 })), // pulos
  { from: at('icon', 100), src: 'bolha-pop', volume: 0.22 },               // selo 1
  { from: at('icon', 104), src: 'mensagem-pop', volume: 0.4 },             // banner de notificação
  { from: at('icon', 123), src: 'toque', volume: 0.3 },                    // toque no ícone
  { from: at('icon', 127), src: 'abrir-app', volume: 0.25 },               // app abre
  { from: at('graze', 0), src: 'transicao-slide', volume: 0.18 },          // câmera rasante
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ from: at('stack', Math.round(-4 + 36 * (1 - Math.pow(1 - i / 6, 3)) + 6)), src: i % 2 ? 'clique-bolha' : 'pop-leve', volume: 0.16 - i * 0.012 })), // telas pousam
  { from: at('stack', 68), src: 'varredura-curta', volume: 0.22 },         // leque abre
  ...[2, 7, 11, 16].map((d, i) => ({ from: at('cursors', d + 8), src: 'clique-bolha', volume: 0.1 + (i % 2) * 0.02 })), // etiquetas chegam
  { from: at('ai', 34), src: 'mensagem-pop', volume: 0.32 },               // pergunta enviada
  { from: at('ai', 62), src: 'bolha-pop', volume: 0.3 },                   // resposta chega
  { from: at('theme', 18), src: 'varredura-suave', volume: 0.25, dur: 70 },// claro → escuro
  { from: at('outro', 2), src: 'varredura-curta', volume: 0.18 },
  { from: at('outro', 32), src: 'whoosh-tunel', volume: 0.12, dur: 54 },
  { from: at('outro', 34), src: 'clique-interface', volume: 0.3 },
];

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
        <Audio src={staticFile('audio/digital-clouds.mp3')} startFrom={660}
          volume={(f) => 0.6 * interpolate(f, [0, 24, TOTAL - 50, TOTAL - 4], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />
      )}
      {SFX.map((s, i) => (
        <Sequence key={'sfx' + i} from={Math.max(0, Math.round(s.from))} durationInFrames={s.dur ?? 60}>
          <Audio src={staticFile('audio/sfx/' + s.src + '.mp3')} volume={s.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
