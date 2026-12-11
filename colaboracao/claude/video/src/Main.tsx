// Linha do tempo única (SHOTS é a fonte de verdade; trilha e cortes derivam dela).
import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { useFonts } from './parts';
import * as S from './scenes';
import * as S2 from './scenes2';
import fin from '../public/clipes/financeiro.json';
import uni from '../public/clipes/unidade.json';
import ai from '../public/clipes/assistente.json';
import finP from '../public/clipes-pos/financeiro.json';
import uniP from '../public/clipes-pos/unidade.json';
import aiP from '../public/clipes-pos/assistente.json';
import { V } from './versao';
const tapsOf = (pos: boolean): Record<string, number[]> => ({ financeiro: (pos ? finP : fin).taps.map((t) => t.t), unidade: (pos ? uniP : uni).taps.map((t) => t.t), assistente: (pos ? aiP : ai).taps.map((t) => t.t) });

const Outro: React.FC<{ f: number }> = ({ f }) => <S.SceneBrand f={f} tagline="Gestão financeira municipal" label={false} fadeAt={OUTRO_LEN - 10} />;
const OUTRO_LEN = 140;

const list = [
  ['aurora', S2.AURORA_DUR, S2.SceneAurora],
  ['brand', S.BRAND_DUR, S.SceneBrand],
  ['icon', S2.ICON_DUR, S2.SceneIcon],
  ['graze', S2.GRAZE_DUR, S2.SceneGraze],
  ['fin', S2.CLOSE_DUR, S2.CloseFin],
  ['uni', S2.CLOSE_DUR, S2.CloseUni],
  ['stack', S2.STACK_DUR, S2.SceneStack],
  ['cursors', S2.CURSOR_DUR, S2.SceneCursors],
  ['ai', S2.CLOSE_DUR, S2.CloseAi],
  ['theme', S.THEME_DUR, S.SceneTheme],
  ['outro', OUTRO_LEN, Outro],
] as const;
let acc = 0;
export const SHOTS = list.map(([name, dur, Comp]) => { const s = { name, from: acc, dur, Comp }; acc += dur; return s; });
export const TOTAL = acc;
const at = (name: string, local: number) => SHOTS.find((s) => s.name === name)!.from + local;
// Música: "product music" (tatamusic, Pixabay), 140 BPM. Impactos da faixa alinhados às duas travas da logo.
const DROP1 = at('brand', 34), DROP2 = at('outro', 34);
const SWITCH = SHOTS.find((s) => s.name === 'ai')!.from - 10, XF = 20;
// Efeitos sonoros (Mixkit, licença livre): sutis, só em movimento, toque e transição.
type Cue = { from: number; src: string; volume: number; dur?: number };
const sfxFor = (notif: string, TAPS: Record<string, number[]>): Cue[] => [
  { from: at('aurora', 101), src: 'whoosh-cinema', volume: 0.22 },          // fundo escurece
  { from: at('brand', 2), src: 'varredura-curta', volume: 0.2 },           // mira entra
  { from: at('brand', 32), src: 'whoosh-tunel', volume: 0.14, dur: 54 },   // letreiro se desenha
  { from: at('brand', 34), src: 'clique-interface', volume: 0.25 },        // mira trava
  ...[26, 51, 77, 103].map((l, i) => ({ from: at('icon', l - 1), src: i % 2 ? 'clique-bolha' : 'pop-leve', volume: 0.12 + i * 0.03 })), // pulos
  { from: at('icon', 103), src: 'bolha-pop', volume: 0.1 },              // selo 1 (baixo, para não brigar com o banner)               // selo 1
  { from: at('icon', 116), src: `notificacao-${notif}.wav`, volume: 0.6 }, // banner: o som mais reconhecível             // banner de notificação
  { from: at('icon', 125), src: 'toque', volume: 0.16 },                    // toque no ícone
  { from: at('icon', 129), src: 'transicao-expand.wav', volume: 0.3 },  // ícone cresce e abre o app               // app abre
  { from: at('graze', 0), src: 'transicao-slide', volume: 0.18 },          // câmera rasante
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ from: at('stack', Math.round(-4 + 36 * (1 - Math.pow(1 - i / 6, 3)) + 6)), src: i % 2 ? 'clique-bolha' : 'pop-leve', volume: 0.16 - i * 0.012 })), // telas pousam
  { from: at('stack', 64), src: 'transicao-expand.wav', volume: 0.26 }, // leque abre         // leque abre
  ...[0, 13, 26, 39].map((d, i) => ({ from: at('cursors', d + 8), src: 'clique-bolha', volume: 0.1 + (i % 2) * 0.02 })), // etiquetas chegam
  { from: at('ai', 35), src: 'mensagem-pop', volume: 0.22 },               // pergunta enviada
  { from: at('ai', 60), src: 'bolha-pop', volume: 0.2 },                   // resposta chega
  { from: at('theme', 22), src: 'varredura-suave', volume: 0.25, dur: 70 },// claro → escuro
  { from: at('outro', 2), src: 'varredura-curta', volume: 0.18 },
  { from: at('outro', 32), src: 'whoosh-tunel', volume: 0.12, dur: 54 },
  { from: at('outro', 34), src: 'clique-interface', volume: 0.22 },
  // clique suave na primeira palavra de cada chamada
  { from: at('graze', 14), src: 'tipografia-soft-click.wav', volume: 0.22 },
  { from: at('stack', 103), src: 'tipografia-soft-click.wav', volume: 0.22 },
  { from: at('ai', 10), src: 'tipografia-soft-click.wav', volume: 0.22 },
  { from: at('fin', 10), src: 'tipografia-soft-click.wav', volume: 0.2 },
  { from: at('uni', 10), src: 'tipografia-soft-click.wav', volume: 0.2 },
  // toques reais nos closes
  ...([['fin', 'financeiro', 4.9], ['uni', 'unidade', 4.5], ['ai', 'assistente', 4.9]] as const).flatMap(([sc, c, from]) => (TAPS[c] ?? []).map((t) => ({ from: at(sc, Math.round((t - from) * 30) - 1), src: 'toque', volume: 0.12 }))).filter((c) => c.from >= 0),
  { from: at('outro', 80), src: 'tipografia-soft-click.wav', volume: 0.12 },
];

const Local: React.FC<{ Comp: React.FC<{ f: number }> }> = ({ Comp }) => <Comp f={useCurrentFrame()} />;

export const Main: React.FC<{ bgm?: boolean; notif?: 'dois-tons' | 'glass-tap'; versao?: 'deficit' | 'positivo' }> = ({ bgm = true, notif = 'dois-tons', versao = 'deficit' }) => {
  V.pos = versao === 'positivo';
  const SFX = sfxFor(notif, tapsOf(V.pos));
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
        <Audio src={staticFile('audio/product-advertisement.mp3')}
          volume={(f) => 0.4 * interpolate(f, [0, 30, TOTAL - 45, TOTAL - 4], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })} />
      )}
      {SFX.map((s, i) => (
        <Sequence key={'sfx' + i} from={Math.max(0, Math.round(s.from))} durationInFrames={s.dur ?? 60}>
          <Audio src={staticFile('audio/sfx/' + (s.src.includes('.') ? s.src : s.src + '.mp3'))} volume={s.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
