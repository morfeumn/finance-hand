// Versão 2: movimentos mais limpos, com gramática de iOS (molas, desfoque de fundo, banners, ícones).
// Cartões: aurora-bloom-bg-flip, icon-performance-moves (attention-bounce), graze-face-tour,
// card-stack, collab-cursor-moves (cast-ensemble). A animação da logo (SceneBrand) continua igual.
import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, spring, staticFile } from 'remotion';
import metaFin from '../public/clipes/financeiro.json';
import metaUni from '../public/clipes/unidade.json';
import metaAi from '../public/clipes/assistente.json';
import metaFinP from '../public/clipes-pos/financeiro.json';
import metaUniP from '../public/clipes-pos/unidade.json';
import metaAiP from '../public/clipes-pos/assistente.json';
import { CLIPES, T, V } from './versao';
import { EASE, Grain, bezier, mix, ramp, softShadow } from './lib/Polish';
import { C, FONT, PHONE_RATIO, Phone } from './parts';

const springAt = (f: number, start: number, o: { damping?: number; stiffness?: number; mass?: number } = {}) =>
  spring({ frame: f - start, fps: 30, config: { damping: o.damping ?? 18, stiffness: o.stiffness ?? 170, mass: o.mass ?? 1 } });
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const seg = (f: number, a: number, b: number, e: (t: number) => number = EASE.linear) => e(clamp01((f - a) / (b - a)));
const rgb = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;

// Legenda no jeito iOS: palavras sobem com desfoque que se dissolve, sem barra nem rótulo.
export const Say: React.FC<{ f: number; at: number; text: string; sub?: string; x: number; y: number; size?: number; color?: string; subColor?: string; align?: 'left' | 'center'; out?: number; width?: number }> = ({ f, at, text, sub, x, y, size = 64, color = '#fff', subColor = 'rgba(235,235,245,0.6)', align = 'left', out, width }) => {
  const words = text.split(' ');
  const o = out !== undefined ? 1 - seg(f, out, out + 8, EASE.exit) : 1;
  const st = ramp(f, at + words.length * 2 + 4, 16, EASE.out);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: width ?? (align === 'center' ? 1920 - 2 * x : undefined), textAlign: align, opacity: o }}>
      <div style={{ fontFamily: FONT, fontSize: size, fontWeight: 650, letterSpacing: '-0.025em', lineHeight: 1.12, color }}>
        {words.map((w, i) => {
          const a = ramp(f, at + i * 2, 16, EASE.out);
          return (
            <span key={i} style={{ display: 'inline-block', marginRight: '0.24em', opacity: a, filter: a < 0.99 ? `blur(${(1 - a) * 10}px)` : undefined, transform: `translateY(${(1 - a) * 18}px)` }}>{w}</span>
          );
        })}
      </div>
      {sub && (
        <div style={{ marginTop: 18, fontFamily: FONT, fontSize: Math.max(56, size * 0.8), fontWeight: 500, letterSpacing: '-0.01em', color: subColor, opacity: st, transform: `translateY(${(1 - st) * 12}px)` }}>{sub}</div>
      )}
    </div>
  );
};

// ───────── 1 · Aurora sobe atrás do app antigo; o fundo escurece num golpe (aurora-bloom-bg-flip) ─────────
export const AURORA_DUR = 180;
const LIGHT = [236, 236, 238], DARK = [10, 10, 14];
export const SceneAurora: React.FC<{ f: number }> = ({ f }) => {
  const t = f / AURORA_DUR;
  const rise = seg(t, 0.04, 0.56, (x) => 1 - Math.pow(1 - x, 3));
  const flip = seg(t, 0.57, 0.64, (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2));
  const squash = seg(t, 0.57, 0.7, EASE.overshoot);
  const drift = Math.sin(t * Math.PI * 2.2), drift2 = Math.sin(t * Math.PI * 1.6 + 1.1);
  const blob = (st: React.CSSProperties, color: string, stop = 68): React.CSSProperties => ({
    position: 'absolute', borderRadius: '50%', filter: 'blur(110px)',
    background: `radial-gradient(circle, ${color} 0%, ${color.replace(/[\d.]+\)$/, '0)')} ${stop}%)`, ...st,
  });
  // texto A some antes do golpe; B entra depois de um vazio
  const WA = 'Quanto a prefeitura tem livre para gastar hoje?'.split(' ');
  const WB = 'Quem responde, e quanto tempo leva?'.split(' ');
    return (
    <AbsoluteFill style={{ background: rgb(LIGHT, DARK, flip), overflow: 'hidden' }}>
      <AbsoluteFill style={{ opacity: 1 - flip, background: 'radial-gradient(ellipse 70% 60% at 50% 8%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)' }} />
      <div style={{ position: 'absolute', inset: '-10%', transform: `translateY(${mix(32, -6, rise)}%) scale(${mix(1, 1.25, rise) * (1 - 0.06 * squash)})`, opacity: mix(1, 0.42, flip) }}>
        <div style={blob({ left: '8%', bottom: '-45%', width: '90%', height: '85%' }, 'rgba(106,76,255,.85)')} />
        <div style={blob({ left: '22%', bottom: '-36%', width: '60%', height: '58%', transform: `translateX(${drift2 * 6}%)` }, 'rgba(90,110,255,.6)', 64)} />
        <div style={blob({ left: '32%', bottom: '-18%', width: '44%', height: '46%', transform: `translateX(${drift * 8}%)` }, 'rgba(56,163,255,.85)', 66)} />
        <div style={{ ...blob({ left: '-12%', bottom: '-40%', width: '64%', height: '60%' }, 'rgba(255,255,255,.8)', 62), opacity: 1 - flip }} />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: FONT, fontSize: 88, fontWeight: 650, letterSpacing: '-0.025em', color: '#16171c' }}>
        {WA.map((w, i) => {
          const a = ramp(f, 6 + i * 2, 14, EASE.out);
          const o = seg(t, 0.4 + i * 0.015, 0.5 + i * 0.015, (x) => x * x);
          return <span key={i} style={{ display: 'inline-block', margin: '0 0.12em', opacity: a * (1 - o), filter: `blur(${(1 - a) * 8 + o * 8}px)`, transform: `translateY(${(1 - a) * 14 - o * 5}px)` }}>{w}</span>;
        })}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: FONT, fontSize: 88, fontWeight: 650, letterSpacing: '-0.025em' }}>
        {WB.map((w, i) => {
          const d0 = 0.7 + i * 0.025;
          const a = seg(t, d0, d0 + 0.1, (x) => 1 - Math.pow(1 - x, 5));
          const c = seg(t, d0 + 0.05, d0 + 0.14, EASE.out);
          return <span key={i} style={{ display: 'inline-block', margin: '0 0.12em', opacity: a, filter: a < 0.99 ? `blur(${(1 - a) * 10}px)` : undefined, transform: `translateY(${(1 - a) * 10}px)`, color: rgb([150, 130, 255], [255, 255, 255], c) }}>{w}</span>;
        })}
      </div>
      <Grain opacity={mix(0.04, 0.08, flip)} blend="soft-light" />
    </AbsoluteFill>
  );
};

// Ícone do app no estilo iOS (squircle), com a arte da marca V2c.
const AppIcon: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ position: 'absolute', inset: 0, borderRadius: size * 0.225, overflow: 'hidden', background: 'linear-gradient(180deg, #1a2a6c 0%, #111e52 100%)', boxShadow: 'inset 0 1.5px 0 rgba(255,255,255,0.18)' }}>
    <Img src={staticFile('marca/icone.svg')} style={{ position: 'absolute', inset: '-3%', width: '106%', height: '106%' }} />
  </div>
);

// ───────── 3 · Tela inicial: o ícone pula pedindo atenção, abre como app do iOS (attention-bounce) ─────────
export const ICON_DUR = 154;
const ICON = 220, CXI = 960, GROUND = 820;
// pousos nas batidas (140 BPM = 12,86 quadros): 26, 51, 77, 103
const JUMPS = [{ start: 12, dur: 14, peak: 0.35 }, { start: 33, dur: 18, peak: 0.6 }, { start: 55, dur: 22, peak: 0.85 }, { start: 77, dur: 26, peak: 1.2 }];
const LAND_FINAL = 103;
const body = (f: number) => {
  let y = 0, v = 0, sq = 0;
  JUMPS.forEach((j, ji) => {
    const t = (f - j.start) / j.dur;
    if (t > 0 && t < 1) { y = j.peak * ICON * 4 * t * (1 - t); v = 1 - 2 * t; }
    const land = j.start + j.dur, q = 0.1 + 0.1 * (ji / 3);
    if (ji < 3 && f >= land && f < land + 2) sq = q * (1 - (f - land) / 2) + q * 0.4;
  });
  if (f >= 6 && f < 12) sq = 0.08 * EASE.out((f - 6) / 6);
  if (f >= LAND_FINAL) { const k = f - LAND_FINAL; sq = 0.2 * Math.exp(-k * 0.38) * Math.cos(k * 0.72); }
  return { y, v, sq };
};
const Glyph: React.FC<{ k: number }> = ({ k }) => {
  const bg = ['linear-gradient(180deg,#5b5b60,#3a3a3e)', 'linear-gradient(180deg,#e9e9ee,#cfcfd6)', 'linear-gradient(180deg,#4b4b50,#2c2c30)', 'linear-gradient(180deg,#dcdce2,#b9b9c2)'][k];
  const ink = k % 2 ? '#3a3a3e' : '#f2f2f7';
  return (
    <div style={{ position: 'absolute', inset: 0, borderRadius: ICON * 0.225, background: bg, overflow: 'hidden' }}>
      <svg viewBox="0 0 100 100" width="100%" height="100%"><g fill="none" stroke={ink} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        {k === 0 && <><rect x={24} y={30} width={52} height={44} rx={6} /><path d="M24 44h52M38 24v12M62 24v12" /></>}
        {k === 1 && <><circle cx={50} cy={50} r={24} /><path d="M50 36v15l10 6" /></>}
        {k === 2 && <path d="M26 36h48v32H26zM26 38l24 18 24-18" />}
        {k === 3 && <><rect x={28} y={22} width={44} height={56} rx={6} /><path d="M38 38h24M38 50h24M38 62h14" /></>}
      </g></svg>
    </div>
  );
};
export const SceneIcon: React.FC<{ f: number }> = ({ f }) => {
  const { y, v, sq } = body(f);
  const stretch = Math.abs(v) * 0.1 * (y > 0 ? 1 : 0);
  const sx = 1 + sq - stretch * 0.5, sy = 1 - sq + stretch, lift = y / (1.2 * ICON);
  const zoom = 1 + 0.015 * ramp(f, 0, 72, EASE.smooth) + 0.065 * ramp(f, 77, 18, EASE.smooth);
  const defocus = ramp(f, 30, 66, EASE.swift);
  const badge = f >= 103 ? springAt(f, 103, { damping: 11, stiffness: 260 }) : 0;
  const banner = f >= 116 ? springAt(f, 116, { damping: 20, stiffness: 160 }) : 0;
  // toque + abertura do app (escala do ícone até cobrir a tela, mola sem quique)
  const TAP = 129;
  const press = f >= TAP - 4 && f < TAP + 2 ? 0.92 : 1;
  const open = f >= TAP ? springAt(f, TAP, { damping: 26, stiffness: 140 }) : 0;
  const cover = mix(1, 7.2, open);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: '#0a0a0e' }}>
      {/* papel de parede: o que sobrou da aurora */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 70% 60% at 30% 110%, rgba(106,76,255,0.55) 0%, rgba(0,0,0,0) 70%), radial-gradient(ellipse 60% 50% at 80% 100%, rgba(56,163,255,0.35) 0%, rgba(0,0,0,0) 70%)' }} />
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: `${CXI}px 700px` }}>
        {/* dock de vidro */}
        <div style={{ position: 'absolute', left: 960 - 760, width: 1520, top: GROUND - ICON - 34, height: ICON + 68, borderRadius: 72, background: 'rgba(255,255,255,0.10)', backdropFilter: 'blur(30px)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22)' }} />
        {[CXI - 580, CXI - 290, CXI + 290, CXI + 580].map((x, i) => (
          <div key={i} style={{ position: 'absolute', left: x - ICON / 2, top: GROUND - ICON, width: ICON, height: ICON, filter: `blur(${(defocus * 7).toFixed(2)}px) saturate(${1 - 0.3 * defocus})`, opacity: 1 - 0.45 * defocus }}><Glyph k={i} /></div>
        ))}
        <div style={{ position: 'absolute', left: CXI - ICON * 0.42 * sx * (1 - lift * 0.4), width: ICON * 0.84 * sx * (1 - lift * 0.4), top: GROUND - 8, height: 20, borderRadius: '50%', background: 'rgba(0,0,0,0.5)', filter: 'blur(8px)', opacity: Math.max(0, 1 - lift * 1.8) }} />
        <div style={{
          position: 'absolute', left: CXI - ICON / 2, top: GROUND - ICON - y, width: ICON, height: ICON, zIndex: 5,
          transform: `scale(${(sx * press * cover).toFixed(4)}, ${(sy * press * cover).toFixed(4)})`, transformOrigin: open > 0 ? '50% 50%' : '50% 100%',
          borderRadius: ICON * 0.225, boxShadow: softShadow(10 + lift * 40, { color: '#000', strength: 2 }),
        }}>
          <AppIcon size={ICON} />
          {open > 0 && <div style={{ position: 'absolute', inset: 0, borderRadius: ICON * 0.225, background: C.page, opacity: seg(open, 0.25, 0.7) }} />}
          {badge > 0 && open === 0 && (
            <div style={{ position: 'absolute', right: -28, top: -28, width: 88, height: 88, borderRadius: 44, background: '#ff3b30', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 50, fontWeight: 600, transform: `scale(${badge})` }}>1</div>
          )}
        </div>
      </AbsoluteFill>
      {/* banner de notificação do iOS */}
      {banner > 0 && open < 0.5 && (
        <div style={{
          position: 'absolute', left: 960 - 420, top: 70, width: 840, height: 150, borderRadius: 44, display: 'flex', alignItems: 'center', gap: 28, padding: '0 34px', boxSizing: 'border-box',
          background: 'rgba(40,40,46,0.72)', backdropFilter: 'blur(40px)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 20px 50px rgba(0,0,0,0.4)',
          transform: `translateY(${(1 - banner) * -260}px) scale(${mix(0.9, 1, banner)})`, opacity: 1 - seg(open, 0, 0.5),
        }}>
          <div style={{ position: 'relative', width: 84, height: 84, flex: 'none' }}><AppIcon size={84} /></div>
          <div style={{ flex: 1, fontFamily: FONT, color: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30, fontWeight: 600 }}><span>Finance Hand</span><span style={{ color: 'rgba(235,235,245,0.6)', fontWeight: 400 }}>agora</span></div>
            <div style={{ fontSize: 34, marginTop: 6, color: 'rgba(255,255,255,0.92)' }}>Nova versão disponível.</div>
          </div>
        </div>
      )}
      {open > 0 && <AbsoluteFill style={{ background: C.page, opacity: seg(open, 0.55, 0.95) }} />}
    </AbsoluteFill>
  );
};

// ───────── 4 · Câmera rasante sobre a Visão geral; blocos pairam e pousam (graze-face-tour) ─────────
export const GRAZE_DUR = 154;
const SC = 2.4; // px de vídeo por px CSS da captura
const PIECES_D = [
  { x: 8, y: 8, w: 374, h: 546, fill: '#efeff1', land: 0.25 },
  { x: 8, y: 554, w: 374, h: 218, fill: '#efeff1', land: 0.5 },
  { x: 8, y: 772, w: 374, h: 324, fill: '#efeff1', land: 0.75 },
];
const PIECES_P = [
  { x: 8, y: 8, w: 374, h: 546, fill: '#efeff1', land: 0.25 },
  { x: 8, y: 554, w: 374, h: 200, fill: '#efeff1', land: 0.5 },
  { x: 8, y: 754, w: 374, h: 324, fill: '#efeff1', land: 0.75 },
];
const easeFall = bezier(0.5, 0.05, 0.6, 1);
const liftOf = (t: number, land: number, H = 150) => (1 - easeFall(clamp01((t - (land - 0.3)) / 0.3))) * H;
export const SceneGraze: React.FC<{ f: number }> = ({ f }) => {
  const t = f / GRAZE_DUR;
  const PIECES = V.pos ? PIECES_P : PIECES_D;
  const IW = 390 * SC, IH = (V.pos ? 1196 : 1214) * SC;
  const fadeIn = 1 - ramp(f, 0, 10, EASE.out);
  const travel = ramp(f, 0, GRAZE_DUR, bezier(0.35, 0, 0.45, 1));
  const camY = mix(180, 940, travel) * SC / 2.4; // centro do quadro desce pela tela
  const rx = mix(30, 22, travel), ry = mix(-24, -18, travel), rz = mix(5, 3, travel);
  const crop = (p: (typeof PIECES_D)[number]) => (
    <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(${staticFile(T('claro-inicio-full.png'))})`, backgroundSize: `${IW}px ${IH}px`, backgroundPosition: `${-p.x * SC}px ${-p.y * SC}px` }} />
  );
  return (
    <AbsoluteFill style={{ background: C.page, overflow: 'hidden' }}>
      <AbsoluteFill style={{ perspective: 1300, perspectiveOrigin: '70% 45%' }}>
        <div style={{ position: 'absolute', left: 1360, top: 540, width: 0, height: 0, transformStyle: 'preserve-3d', transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)` }}>
          <div style={{ position: 'absolute', left: -IW / 2, top: -camY * 2.4, width: IW, height: IH, transformStyle: 'preserve-3d' }}>
            <Img src={staticFile(T('claro-inicio-full.png'))} style={{ position: 'absolute', inset: 0, width: IW, height: IH, borderRadius: 60, boxShadow: '0 60px 120px -40px rgba(20,20,40,0.35)' }} />
            {PIECES.map((p, i) => {
              const h = liftOf(t, p.land);
              const W = p.w * SC, H = p.h * SC;
              return (
                <div key={i} style={{ position: 'absolute', left: p.x * SC, top: p.y * SC, width: W, height: H }}>
                  {h > 1 && <div style={{ position: 'absolute', inset: 0, background: p.fill }} />}
                  {h > 1.5 && (
                    <div style={{ position: 'absolute', inset: 0, transform: `translate(${h * 0.22}px, ${h * 0.42}px) scale(${1 + h * 0.0011})`, background: 'rgba(0,0,0,1)', filter: `blur(${4 + h * 0.12}px)`, opacity: Math.min(0.28, 0.1 + h * 0.0026), borderRadius: 24 }} />
                  )}
                  <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', transform: `translate(${-h * 0.34}px, ${-h * 0.78}px)`, filter: h > 2 ? `brightness(${1 + 0.12 * (h / 150)})` : undefined }}>{crop(p)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
      {/* profundidade: longe fica mais claro (névoa da página) */}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.page} 0%, rgba(239,239,241,0) 26%, rgba(239,239,241,0) 80%, ${C.page} 100%)` }} />
      <Say f={f} at={14} x={120} y={380} size={64} color={C.ink} subColor={C.ink2} width={600} text="Recursos livres no topo da tela." sub={V.pos ? 'Com quanto subiram no mês.' : 'Com quanto o déficit subiu no mês.'} />
      <AbsoluteFill style={{ background: C.page, opacity: fadeIn }} />
    </AbsoluteFill>
  );
};

// ───────── 5 · Telas do Financeiro em pilha, depois em leque (card-stack) ─────────
export const STACK_DUR = 154;
const STACK = ['claro-arrecadacao', 'claro-fila', 'claro-execucao', 'claro-financeiro', 'claro-indices', 'claro-projecao', 'escuro-financeiro'];
const N = 7, CW = 300, CH = CW * PHONE_RATIO, CX = 960, CY = 660, FEAT = 3;
const START = Array.from({ length: N }, (_, i) => EASE.out(i / (N - 1)) * 36 - 4);
const inAt = (f: number, i: number) => (f < START[i] ? 0 : springAt(f, START[i], { damping: 13, stiffness: 150 }));
export const SceneStack: React.FC<{ f: number }> = ({ f }) => {
  const dip = START.reduce((d, s) => d + Math.sin(clamp01((f - s - 6) / 9) * Math.PI) * 5, 0);
  const squeeze = 1 - 0.02 * Math.sin(clamp01((f - 58) / 10) * Math.PI);
  const fan = f < 64 ? 0 : springAt(f, 64, { damping: 20, stiffness: 95 });
  const cam = mix(mix(1, 1.04, ramp(f, 0, 64, EASE.smooth)), 0.84, ramp(f, 64, 42, EASE.smooth)) * mix(1, 1.017, ramp(f, 122, 34, EASE.smooth));
  const lift = ramp(f, 103, 18, EASE.overshoot);
  return (
    <AbsoluteFill style={{ background: C.page, overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 10%, #ffffff 0%, rgba(255,255,255,0) 70%)' }} />
      <Say f={f} at={103} x={90} y={80} size={72} color={C.ink} align="center" text="O Financeiro inteiro numa aba só." />
      <AbsoluteFill style={{ transform: `scale(${cam})`, transformOrigin: `${CX}px ${CY + 160}px` }}>
        <div style={{ position: 'absolute', left: CX - mix(240, 860, fan) / 2, top: CY + CH / 2 - 30 + dip, width: mix(240, 860, fan), height: 70, borderRadius: '50%', background: 'radial-gradient(ellipse at center, rgba(20,20,40,0.22) 0%, rgba(20,20,40,0) 70%)' }} />
        {STACK.map((src, i) => {
          if (f < START[i]) return null;
          const p = inAt(f, i), y = (1 - p) * 900;
          const k = i - (N - 1) / 2;
          const jitR = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 6.4, jitX = (Math.sin(i * 78.233) * 43758.5453 % 1) * 22;
          const tilt = (i % 2 ? 1 : -1) * 9 * (y / 900);
          const rot = mix(jitR + tilt, k * 6.5, fan), tx = mix(jitX, k * 190, fan);
          const feat = i === FEAT, ly = feat ? -90 * lift : 0;
          const elev = 6 + (y / 900) * 50 + (feat ? 30 * lift : 0);
          return (
            <div key={i} style={{ position: 'absolute', left: CX - CW / 2, top: CY - CH / 2, width: CW, height: CH, zIndex: feat && lift > 0 ? 20 : i, transformOrigin: '50% 130%', transform: `translate(${tx}px, ${y + dip + ly}px) rotate(${rot}deg) scale(${squeeze})` }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: 40, overflow: 'hidden', boxShadow: `0 0 0 1px rgba(20,20,40,0.08), ${softShadow(elev, { strength: 1.2 })}` }}>
                <Img src={staticFile(T(`${src}.png`))} style={{ width: CW, height: CH, display: 'block' }} />
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
      <Grain opacity={0.03} />
    </AbsoluteFill>
  );
};

// ───────── 6 · Etiquetas das secretarias passeiam sobre a tela (collab-cursor-moves, cast-ensemble) ─────────
export const CURSOR_DUR = 154;
const CAST = [
  { name: 'Gabinete', color: '#6a4cff', delay: 0, from: [-560, -320], home: [-300, -270], phase: 0.3, gather: [-270, -190] },
  { name: 'Finanças', color: '#2fb867', delay: 13, from: [560, -320], home: [300, -220], phase: 1.7, gather: [270, -140] },
  { name: 'Saúde', color: '#ff5a4e', delay: 26, from: [-560, 380], home: [-300, 220], phase: 3.1, gather: [-270, 140] },
  { name: 'Educação', color: '#ff9f0a', delay: 39, from: [560, 380], home: [300, 260], phase: 4.4, gather: [270, 180] },
];
const Pointer: React.FC<{ color: string }> = ({ color }) => (
  <svg width={44} height={50} viewBox="0 0 22 25" style={{ position: 'absolute', left: -4, top: -4, filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.25))' }}>
    <path d="M2 2 L2 20 L7 15.5 L10.5 23 L13.5 21.6 L10.2 14.4 L17 14 Z" fill={color} stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
  </svg>
);
export const SceneCursors: React.FC<{ f: number }> = ({ f }) => {
  const PX = 1340, PY = 540, W = 420, Hs = W * PHONE_RATIO;
  const enter = springAt(f, 0, { damping: 22, stiffness: 120 });
  const gather = ramp(f, 103, 28, EASE.smooth);
  const cam = 1 + 0.04 * ramp(f, 0, CURSOR_DUR, EASE.smooth);
  return (
    <AbsoluteFill style={{ background: C.page, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${cam})`, transformOrigin: `${PX}px ${PY}px` }}>
        <div style={{ transform: `translateY(${(1 - enter) * 200}px)`, opacity: enter }}>
          <Phone src={T('claro-secretarias.png')} w={W} style={{ left: PX - W / 2 - W * 0.035, top: PY - Hs / 2 - W * 0.035 }} />
        </div>
        {CAST.map((a, i) => {
          if (f < a.delay) return null;
          const s = springAt(f, a.delay, { damping: 15, stiffness: 80, mass: 0.9 });
          const amp = mix(1, 0.25, gather);
          const dX = (Math.sin(f * 0.055 + a.phase) * 22 + Math.sin(f * 0.021 + a.phase * 2) * 14) * amp;
          const dY = (Math.cos(f * 0.047 + a.phase) * 30 + Math.sin(f * 0.018 + a.phase * 3) * 20) * amp;
          const hx = mix(a.home[0], a.gather[0], gather), hy = mix(a.home[1], a.gather[1], gather);
          const x = PX + a.from[0] + (hx - a.from[0]) * s + dX * s, y = PY + a.from[1] + (hy - a.from[1]) * s + dY * s;
          const tag = ramp(f, a.delay + 10, 12, EASE.out);
          return (
            <div key={i} style={{ position: 'absolute', left: x, top: y, zIndex: 10 }}>
              <Pointer color={a.color} />
              <div style={{ position: 'absolute', ...(a.home[0] < 0 ? { right: 16 } : { left: 30 }), top: 34, padding: '8px 18px', borderRadius: 22, background: a.color, color: '#fff', fontFamily: FONT, fontSize: 30, fontWeight: 600, whiteSpace: 'nowrap', opacity: tag, transform: `translateY(${(1 - tag) * 12}px)`, boxShadow: `0 6px 16px ${a.color}55` }}>{a.name}</div>
            </div>
          );
        })}
      </AbsoluteFill>
      <Say f={f} at={20} x={120} y={400} size={64} color={C.ink} subColor={C.ink2} width={620} text="Quanto cada secretaria já empenhou, lado a lado." />
    </AbsoluteFill>
  );
};

// ───────── 7 · Assistente: as mensagens entram de cima para baixo como no iMessage ─────────
export const AI2_DUR = 154;
export const SceneAssistant2: React.FC<{ f: number }> = ({ f }) => {
  const W = 430, Hs = W * PHONE_RATIO, PX = 1240;
  const enter = springAt(f, 0, { damping: 22, stiffness: 120 });
  const q = f >= 35 ? springAt(f, 35, { damping: 18, stiffness: 180 }) : 0;
  const a = f >= 60 ? springAt(f, 60, { damping: 18, stiffness: 140 }) : 0;
  const rest = f >= 86 ? springAt(f, 86, { damping: 24, stiffness: 120 }) : 0;
  const bottom = 0.355 + 0.06 * q + 0.24 * a + 0.345 * rest; // fração da tela revelada
  return (
    <AbsoluteFill style={{ background: '#0a0a0e', overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 40% 55% at 64% 50%, rgba(106,76,255,${0.35 * enter}) 0%, rgba(56,163,255,0.08) 45%, rgba(0,0,0,0) 75%)` }} />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - enter) * 160}px)`, opacity: enter }}>
        <Phone src={T('claro-assistente.png')} w={W} style={{ left: PX - W / 2 - W * 0.035, top: 540 - Hs / 2 - W * 0.035 }}>
          {f >= 35 && (
            <div style={{ position: 'absolute', inset: 0, clipPath: `inset(0 0 ${(1 - Math.min(1, bottom)) * 100}% 0)` }}>
              <Img src={staticFile(T('claro-assistente-resposta.png'))} style={{ width: W, height: Hs, display: 'block' }} />
            </div>
          )}
        </Phone>
      </div>
      <Say f={f} at={16} x={150} y={380} size={70} width={720} text="Pergunte em português." sub="A resposta já traz os valores." />
    </AbsoluteFill>
  );
};

// ───────── Closes: gravações reais do protótipo, câmera perto, indicador de toque do iOS ─────────
export const CLOSE_DUR = 154;
type Meta = { taps: { t: number; x: number; y: number }[] };
const Close: React.FC<{ f: number; clip: string; meta: Meta; from: number; text: string; sub?: string; dark?: boolean }> = ({ f, clip, meta, from, text, sub, dark }) => {
  const W = 500, Hs = W * PHONE_RATIO, B = W * 0.035, PX = 1270, PY = 560;
  const t = from + f / 30;
  const enter = springAt(f, 0, { damping: 24, stiffness: 140 });
  // câmera vai suavemente até o último toque
  const past = meta.taps.filter((p) => p.t <= t + 0.25);
  const tgt = past.length ? past[past.length - 1] : { x: 0.5, y: 0.35 };
  const prev = past.length > 1 ? past[past.length - 2] : { x: 0.5, y: 0.35 };
  const k = past.length ? ramp(t, past[past.length - 1].t - 0.25, 0.6, EASE.smooth) : 1;
  const fx = mix(prev.x, tgt.x, k), fy = mix(prev.y, tgt.y, k);
  const z = 1.12 + 0.04 * ramp(f, 0, CLOSE_DUR, EASE.smooth);
  const ox = (0.5 - fx) * W * 0.35, oy = (0.42 - fy) * Hs * 0.45;
  return (
    <AbsoluteFill style={{ background: dark ? '#0a0a0e' : C.page, overflow: 'hidden' }}>
      {dark && <AbsoluteFill style={{ background: 'radial-gradient(ellipse 40% 55% at 66% 50%, rgba(106,76,255,0.3) 0%, rgba(0,0,0,0) 75%)' }} />}
      <div style={{ position: 'absolute', left: PX - W / 2 - B, top: PY - Hs / 2 - B, transform: `translate(${ox}px, ${oy + (1 - enter) * 200}px) scale(${z})`, transformOrigin: '50% 40%', opacity: enter }}>
        <Phone src={T('claro-inicio.png')} w={W} style={{ left: 0, top: 0 }}>
          <OffthreadVideo src={staticFile(`${CLIPES()}/${clip}.mp4`)} startFrom={Math.round(from * 30)} muted style={{ position: 'absolute', inset: 0, width: W, height: Hs }} />
          {meta.taps.map((p, i) => {
            const d = (t - p.t) * 30;
            if (d < -4 || d > 18) return null;
            const a = d < 0 ? ramp(d, -4, 4, EASE.out) : 1 - ramp(d, 4, 14, EASE.out);
            const s = d < 0 ? mix(1.4, 1, ramp(d, -4, 4, EASE.out)) : mix(1, 0.85, ramp(d, 0, 4, EASE.out)) + 0.4 * ramp(d, 4, 14, EASE.out);
            return <div key={i} style={{ position: 'absolute', left: p.x * W - 34, top: p.y * Hs - 34, width: 68, height: 68, borderRadius: 34, background: 'rgba(120,120,128,0.42)', border: '2px solid rgba(255,255,255,0.7)', opacity: a, transform: `scale(${s})` }} />;
          })}
        </Phone>
      </div>
      <Say f={f} at={10} x={120} y={400} size={64} width={620} color={dark ? '#fff' : C.ink} subColor={dark ? undefined : C.ink2} text={text} sub={sub} />
    </AbsoluteFill>
  );
};
export const CloseFin: React.FC<{ f: number }> = ({ f }) => <Close f={f} clip="financeiro" meta={(V.pos ? metaFinP : metaFin) as Meta} from={4.9} text="Arrecadação por dia, mês ou ano." sub="Um toque troca o gráfico." />;
export const CloseUni: React.FC<{ f: number }> = ({ f }) => <Close f={f} clip="unidade" meta={(V.pos ? metaUniP : metaUni) as Meta} from={4.5} text="Troque a unidade." sub="Os números acompanham." />;
export const CloseAi: React.FC<{ f: number }> = ({ f }) => <Close f={f} clip="assistente" meta={(V.pos ? metaAiP : metaAi) as Meta} from={4.9} dark text="Pergunte em português." sub="A resposta já traz os valores." />;
