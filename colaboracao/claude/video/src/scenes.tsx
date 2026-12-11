// Cenas do vídeo do Finance Hand. Cada cena recebe o frame local (0 = início da cena).
// Cartões de referência (video-shotcraft): typewriter-moves A, tear-streak glitch-displace, fui-hud reticle-lock-on,
// crash-zoom-punch (rebote), page-waterfall-wall, theme-switch-moves A, outro-group-photo-launch.
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from 'remotion';
import { EASE, Grain, Vignette, bezier, mix, ramp } from './lib/Polish';
import { VerticalTicker } from './lib/VerticalTicker';
import { C, Caption, Corner, FONT, MONO, PHONE_RATIO, Phone, Stage, Wordmark } from './parts';
import { Say } from './scenes2';
import { T } from './versao';

const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const h = (n: number) => { const s = Math.sin(n * 127.3) * 43758.5453; return s - Math.floor(s); };

// ───────── 1 · O app antigo + a piada do "conhecia" (typewriter error-retype) ─────────
export const OLD_DUR = 170;
const T_TEXT1 = 'o app que você já conhece';
const T_KEEP = 18; // "o app que você já "
const T_TEXT2 = 'conhecia.';
const T1 = 24, PAUSE = T1 + (T_TEXT1.length - 1) * 2, DS = PAUSE + 16, RS = DS + 14, T2END = RS + (T_TEXT2.length - 1) * 1.5, CUR_OFF = T2END + 20;
const TW = 64, CW = TW * 0.6;
const cursorOn = (f: number) => {
  if (f >= CUR_OFF) return false;
  if (f >= T2END) return Math.floor((f - T2END) / 5) % 2 === 0;
  if (f >= DS) return true;
  if (f >= PAUSE) return Math.floor((f - PAUSE) / 4) % 2 === 0;
  return true;
};
export const SceneOld: React.FC<{ f: number }> = ({ f }) => {
  const n1 = f < T1 ? 0 : Math.min(T_TEXT1.length, Math.floor((f - T1) / 2) + 1);
  const del = f < DS ? 0 : Math.min(T_TEXT1.length - T_KEEP, Math.floor((f - DS) / 1.5) + 1);
  const n2 = f < RS ? 0 : Math.min(T_TEXT2.length, Math.floor((f - RS) / 1.5) + 1);
  const shown = T_TEXT1.slice(0, Math.max(T_KEEP, n1 - del)).slice(0, n1) + T_TEXT2.slice(0, n2);
  const cam = 1 + 0.03 * ramp(f, 0, OLD_DUR, EASE.smooth);
  const stamp = ramp(f, T2END + 8, 8, bezier(0.34, 1.5, 0.64, 1));
  return (
    <AbsoluteFill style={{ background: '#e8e4dc', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${cam})` }}>
        <Phone src="telas/antigo-inicio.webp" w={400} ratio={678 / 390} style={{ left: 230, top: 540 - (400 * 678 / 390) / 2 - 14, filter: 'saturate(0.75)' }} />
        <div style={{ position: 'absolute', left: 760, top: 372, fontFamily: MONO, fontSize: 30, fontWeight: 600, letterSpacing: '0.12em', color: '#7d776b', opacity: ramp(f, 0, 12, EASE.out) }}>FINANCE HAND · ANTES</div>
        <div style={{ position: 'absolute', left: 760, top: 430, display: 'flex', alignItems: 'center', height: TW * 1.2 }}>
          {shown.split('').map((c, i) => (
            <span key={i} style={{ display: 'inline-block', width: CW, textAlign: 'center', fontFamily: MONO, fontSize: TW, fontWeight: 600, color: '#2b2822' }}>{c === ' ' ? ' ' : c}</span>
          ))}
          {cursorOn(f) && <span style={{ display: 'inline-block', width: 6, height: TW, marginLeft: 4, background: '#2b2822' }} />}
        </div>
        {stamp > 0 && (
          <div style={{
            position: 'absolute', left: 766, top: 572, padding: '10px 18px', border: `4px solid ${C.loss}`, color: C.loss,
            fontFamily: MONO, fontSize: 34, fontWeight: 700, letterSpacing: '0.1em',
            transform: `rotate(-4deg) scale(${mix(1.6, 1, stamp)})`, transformOrigin: '0 50%', opacity: Math.min(1, stamp * 2),
          }}>VERSÃO ANTIGA · DESCONTINUADA</div>
        )}
      </div>
      <Grain opacity={0.05} />
    </AbsoluteFill>
  );
};

// ───────── 2 · Rasgo em faixas: o antigo sai, o palco escuro entra (glitch-displace) ─────────
export const GLITCH_DUR = 40;
const STRIPS = 16, AMP = 70, GHOST = 12, PRE = [8, 9], TEAR_IN = 14, CUT = 24, TEAR_OUT = 30;
const BANDS = (() => {
  const w = Array.from({ length: STRIPS }, (_, i) => 0.45 + h(i * 13 + 5) * 0.9);
  const sum = w.reduce((a, b) => a + b, 0);
  let top = 0;
  return w.map((wi, i) => { const hh = i === STRIPS - 1 ? 1080 - top : Math.round((wi / sum) * 1080); const b = { top, h: hh }; top += hh; return b; });
})();
const ENERGY = BANDS.map((_, i) => { const r = h(i * 7 + 101); return r < 0.2 ? 0 : r > 0.68 ? 1 : 0.18 + r * 0.35; });
export const SceneGlitch: React.FC<{ f: number }> = ({ f }) => {
  const after = f >= CUT;
  const Page: React.FC<{ tint?: string }> = ({ tint }) => (
    <div style={{ position: 'absolute', inset: 0, filter: tint }}>{after ? <Stage /> : <SceneOld f={OLD_DUR - 1} />}</div>
  );
  const pre = PRE.includes(f);
  const tearing = f >= TEAR_IN && f < TEAR_OUT;
  const rise = ramp(f, TEAR_IN, 3, (t) => 1 - Math.pow(1 - t, 3));
  const decay = 1 - ramp(f, CUT, TEAR_OUT - CUT, EASE.linear);
  const env = tearing ? Math.min(rise, decay) : 0;
  const exposure = f === CUT ? 1.28 : f === CUT + 1 ? 1.12 : 1;
  const zoom = 1 + (f >= CUT ? 0.016 * (1 - ramp(f, CUT, 6, EASE.out)) : 0.006 * ramp(f, TEAR_IN, CUT - TEAR_IN, EASE.exit));
  const strips = BANDS.map((b, i) => {
    let dx = 0;
    if (pre) dx = i === 5 || i === 12 ? (h(i * 31 + f * 7) > 0.5 ? 12 : -12) : 0;
    else if (tearing) { const r = h(i * 31 + f * 7) * 2 - 1; dx = Math.sign(r) * Math.pow(Math.abs(r), 0.6) * AMP * ENERGY[i] * env; }
    return { ...b, dx, ghost: tearing ? Math.min(1, Math.abs(dx) / 36) * env : 0 };
  });
  const scans = tearing ? [0, 1].map((k) => ({ y: Math.floor(h(f * 13 + k * 71) * 1080), a: (0.25 + 0.55 * h(f * 5 + k)) * env, w: 1 + Math.floor(h(f + k * 9) * 3) })) : [];
  // Em fundo claro a sombra colorida precisa de multiply; no escuro, screen.
  const blend = after ? 'screen' : 'multiply';
  return (
    <AbsoluteFill style={{ background: C.stage, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, filter: exposure > 1 ? `brightness(${exposure})` : undefined }}>
        <Page />
        {(pre || tearing) && strips.map((st, i) => Math.abs(st.dx) < 0.5 ? null : (
          <div key={i} style={{ position: 'absolute', top: st.top, left: 0, width: 1920, height: st.h, overflow: 'hidden' }}>
            <div style={{ position: 'absolute', left: 0, top: -st.top, width: 1920, height: 1080, transform: `translateX(${st.dx.toFixed(1)}px)` }}>
              <Page />
              {st.ghost > 0.04 && (
                <>
                  <div style={{ position: 'absolute', inset: 0, transform: `translateX(${GHOST}px)`, opacity: (after ? 0.5 : 0.2) * st.ghost, mixBlendMode: blend }}>
                    <Page tint="grayscale(1) sepia(1) saturate(8) hue-rotate(175deg)" />
                  </div>
                  <div style={{ position: 'absolute', inset: 0, transform: `translateX(${-GHOST}px)`, opacity: (after ? 0.55 : 0.2) * st.ghost, mixBlendMode: blend }}>
                    <Page tint="grayscale(1) sepia(1) saturate(8) hue-rotate(220deg)" />
                  </div>
                </>
              )}
            </div>
            <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1.5, background: 'rgba(223,232,255,0.6)', opacity: Math.max(0, Math.min(1, (Math.abs(st.dx) - 25) / 30)) }} />
            <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 3, background: 'linear-gradient(180deg, rgba(0,2,10,0), rgba(0,2,10,0.7))', opacity: Math.min(1, Math.abs(st.dx) / 30) }} />
          </div>
        ))}
        {scans.map((sc, k) => (
          <div key={k} style={{ position: 'absolute', left: 0, right: 0, top: sc.y, height: sc.w, background: `linear-gradient(90deg, rgba(56,163,255,0) 0%, rgba(56,163,255,${sc.a}) 30%, rgba(255,255,255,${sc.a}) 60%, rgba(106,76,255,0) 100%)` }} />
        ))}
      </div>
      <Grain opacity={0.05 + 0.14 * env} step={tearing ? 1 : 2} blend="soft-light" />
    </AbsoluteFill>
  );
};

// ───────── 3 · Marca: mira em L trava, o letreiro se desenha (reticle-lock-on) ─────────
export const BRAND_DUR = 137;
export const SceneBrand: React.FC<{ f: number; tagline?: string; label?: boolean; fadeAt?: number }> = ({ f, tagline = '', label: showLabel = true, fadeAt }) => {
  const W = 1100, H = W * (35 / 263.6), CX = 960, CY = 500;
  const FLY0 = 2, FLY1 = 12, SH0 = 8, UNDER = 28, LOCK = 34;
  const ft = interpolate(f, [FLY0, FLY1], [0, 1], { easing: Easing.out(Easing.cubic), ...clamp });
  const fx = (1 - ft) * 1100, fy = (1 - ft) * 620;
  const shrink = f < UNDER ? mix(2.2, 0.94, ramp(f, SH0, UNDER - SH0, EASE.swift)) : mix(0.94, 1, ramp(f, UNDER, LOCK - UNDER, EASE.out));
  const bite = interpolate(f, [LOCK, LOCK + 1, LOCK + 5], [0, 1, 0], clamp);
  const hw = (W / 2 + 56) * shrink - 8 * bite, hh = (H / 2 + 52) * shrink - 8 * bite;
  const draw = ramp(f, LOCK - 2, 44, EASE.linear);
  const flash = interpolate(f, [LOCK, LOCK + 2, LOCK + 12], [0, 0.22, 0], clamp);
  const label = ramp(f, LOCK + 2, 12, bezier(0.34, 1.6, 0.64, 1));
  const tag = ramp(f, 80, 20, EASE.snappy);
  const cam = 1 + 0.03 * ramp(f, 0, BRAND_DUR, EASE.smooth);
  const corners = [[-1, -1, 1, 1], [1, -1, -1, 1], [-1, 1, 1, -1], [1, 1, -1, -1]];
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Stage light={{ x: 50, y: 46 }} />
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${cam})` }}>
        <Wordmark w={W} p={draw} style={{ left: CX - W / 2, top: CY - H / 2, filter: `drop-shadow(0 0 ${18 * flash * 4}px rgba(120,150,255,0.6))` }} />
        {f >= FLY0 && (
          <div style={{ position: 'absolute', inset: 0, transform: `translate(${fx}px, ${fy}px)`, opacity: ramp(f, FLY0, 3, EASE.linear) }}>
            {corners.map(([dx, dy, sx, sy], i) => <Corner key={i} x={CX + dx * hw} y={CY + dy * hh} sx={sx} sy={sy} arm={64} t={6} />)}
          </div>
        )}
        {showLabel && f >= LOCK + 2 && (
          <div style={{
            position: 'absolute', left: CX - hw, top: CY - hh - 66, transform: `scale(${label})`, transformOrigin: '0 100%',
            display: 'flex', gap: 14, alignItems: 'center', padding: '10px 16px', background: '#15151a', border: '1px solid rgba(255,255,255,0.12)',
            fontFamily: MONO, fontSize: 24, fontWeight: 600, letterSpacing: '0.12em', color: C.on,
          }}>
            <span style={{ width: 12, height: 12, background: C.gain }} />NOVA VERSÃO<span style={{ color: C.on2 }}>· 2026</span>
          </div>
        )}
        {tagline && <div style={{ position: 'absolute', left: 0, right: 0, top: CY + hh + 70, textAlign: 'center', overflow: 'hidden', height: 96 }}>
          <div style={{ fontFamily: FONT, fontSize: 58, fontWeight: 600, letterSpacing: '-0.02em', color: C.on, transform: `translateY(${(1 - tag) * 80}px)` }}>
            {tagline}
          </div>
        </div>}
      </div>
      <AbsoluteFill style={{ background: '#b9c6ff', opacity: flash, mixBlendMode: 'screen' }} />
      <Vignette strength={0.45} />
      <Grain opacity={0.06} blend="soft-light" />
      {fadeAt !== undefined && <AbsoluteFill style={{ background: '#000', opacity: ramp(f, fadeAt, 10, EASE.linear) }} />}
    </AbsoluteFill>
  );
};

// ───────── 4 · Visão geral: o celular sobe, puxão rápido no saldo (crash-zoom-punch, rebote) ─────────
export const HOME_DUR = 180;
const PW = 380, PB = PW * 0.035;
// Alvo: saldo + chip de déficit (CSS 22..368 × 135..230 na tela de 390 px)
const TGT = { x: PB + (195 / 390) * PW, y: PB + (182 / 390) * PW };
const zoomAt = (f: number) => {
  if (f < 60) return 1 + 0.02 * ramp(f, 28, 32, EASE.smooth);
  if (f < 66) return mix(1.02, 0.98, ramp(f, 60, 6, EASE.smooth));
  if (f < 72) return Math.exp(mix(Math.log(0.98), Math.log(2.5), ramp(f, 66, 6, (t) => t * t * t)));
  const t = (f - 72) / 10; // rebote amortecido 2.5 → ~2.38
  return f < 82 ? 2.38 + 0.12 * Math.cos(t * Math.PI) * Math.exp(-2.2 * t) * (1 - t) + 0.0 : 2.38 + 0.03 * ramp(f, 82, 98, EASE.smooth);
};
export const SceneHome: React.FC<{ f: number }> = ({ f }) => {
  const enter = ramp(f, 0, 28, EASE.snappy);
  const pre = ramp(f, 66, 6, (t) => t * t * t);
  const phoneLeft = 960 - (PW + PB * 2) / 2, phoneTop = 540 - (PW * PHONE_RATIO + PB * 2) / 2;
  // ponto do alvo no mundo
  const wx = phoneLeft + TGT.x, wy = phoneTop + TGT.y;
  // durante o puxão, o alvo migra para (640, 470) na tela, abrindo espaço à direita
  const sx = mix(wx, 640, f < 66 ? 0 : f < 72 ? pre : 1), sy = mix(wy, 470, f < 66 ? 0 : f < 72 ? pre : 1);
  const dim = ramp(f, 72, 16, EASE.out);
  const render = (z: number, x: number, y: number, o: number, k: number) => (
    <div key={k} style={{ position: 'absolute', inset: 0, opacity: o, transformOrigin: '0 0', transform: `translate(${x - wx * z}px, ${y - wy * z}px) scale(${z})` }}>
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${(1 - enter) * 760}px) perspective(1600px) rotateX(${(1 - enter) * 22}deg)`, transformOrigin: '50% 100%' }}>
        <Phone src="telas/claro-inicio.png" w={PW} style={{ left: phoneLeft, top: phoneTop }} />
      </div>
    </div>
  );
  // desfoque de movimento por subamostras só nos 6 quadros do puxão
  const crash = f >= 66 && f < 72;
  const samples = crash ? 6 : 1;
  const layers = [];
  for (let i = samples - 1; i >= 0; i--) {
    const ff = f - i * 0.16;
    const pp = ramp(ff, 66, 6, (t) => t * t * t);
    layers.push(render(zoomAt(ff), mix(wx, 640, crash ? pp : f >= 72 ? 1 : 0), mix(wy, 470, crash ? pp : f >= 72 ? 1 : 0), i === 0 ? 1 : 1 / (i + 1), i));
  }
  void sx; void sy;
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Stage light={{ x: 40, y: 45 }} />
      {layers}
      <AbsoluteFill style={{ background: `linear-gradient(90deg, rgba(11,11,13,0) 52%, rgba(11,11,13,${0.92 * dim}) 64%)` }} />
      <Caption f={f} at={84} x={1250} y={330} kicker="VISÃO GERAL" lines={['O que sobra no caixa', 'aparece primeiro.', 'Sem precisar procurar.']} size={58} />
      <Vignette strength={0.4} />
      <Grain opacity={0.05} blend="soft-light" />
    </AbsoluteFill>
  );
};

// ───────── 5 · Mural de telas em cascata (page-waterfall-wall) ─────────
export const WALL_DUR = 165;
const Shot: React.FC<{ src: string; w: number }> = ({ src, w }) => (
  <div style={{ width: w, height: w * PHONE_RATIO, overflow: 'hidden', borderRadius: 36, boxShadow: '0 0 0 2px rgba(255,255,255,0.08), 0 20px 50px -20px rgba(0,0,0,0.8)' }}>
    <Img src={staticFile(src)} style={{ width: w, height: w * PHONE_RATIO, display: 'block' }} />
  </div>
);
export const SceneWall: React.FC<{ f: number }> = ({ f }) => {
  const CW = 400;
  const col = (list: string[]) => list.map((s, i) => <Shot key={i} src={`telas/${s}.png`} w={CW} />);
  const push = 1 + 0.06 * (f / WALL_DUR);
  const inT = ramp(f, 0, 18, EASE.snappy);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: C.stage }}>
      <div style={{ position: 'absolute', inset: 0, zoom: push, opacity: inT } as React.CSSProperties}>
        <VerticalTicker backgroundColor={C.stage} columnWidth={CW} gap={44} tiltDeg={20} scale={1.2} maskHeight={220} columns={[
          { items: col(['claro-financeiro', 'claro-fila', 'claro-indices', 'claro-notificacoes']), durationInSeconds: 12, direction: -1 },
          { items: col(['claro-arrecadacao', 'claro-projecao', 'escuro-secretarias', 'claro-busca']), durationInSeconds: 9, direction: 1 },
          { items: col(['claro-execucao', 'escuro-financeiro', 'claro-secretarias', 'escuro-assistente-resposta']), durationInSeconds: 14, direction: -1 },
        ]} />
      </div>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(11,11,13,0) 46%, rgba(11,11,13,0.97) 72%)' }} />
      <Caption f={f} at={20} x={180} y={812} kicker="FINANCEIRO" lines={['Arrecadação, fila, execução e muito mais.']} size={60} />
      <Grain opacity={0.05} blend="soft-light" />
    </AbsoluteFill>
  );
};

// ───────── 6 · Assistente: pergunta e resposta com os números ─────────
export const AI_DUR = 180;
export const SceneAssistant: React.FC<{ f: number }> = ({ f }) => {
  const W = 400, B = W * 0.035;
  const enter = ramp(f, 0, 30, EASE.snappy);
  const ry = mix(-34, -10, enter) + 4 * ramp(f, 30, AI_DUR - 30, EASE.smooth);
  const x = mix(1400, 1180, enter);
  // varredura diagonal (cantos retos) que troca a pergunta pela resposta
  const WIPE = 74;
  const p = ramp(f, WIPE, 16, bezier(0.3, 0, 0.35, 1));
  const Hs = W * PHONE_RATIO;
  const yLine = mix(Hs + 120, -160, p);
  const glow = 0.6 + 0.4 * ramp(f, 0, 40, EASE.out);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Stage light={{ x: 66, y: 48 }} />
      <div style={{ position: 'absolute', left: x - 380, top: 140, width: 760, height: 760, background: `radial-gradient(circle at 50% 50%, rgba(106,76,255,${0.42 * glow}) 0%, rgba(56,163,255,${0.16 * glow}) 40%, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', inset: 0, perspective: 1800 }}>
        <div style={{ position: 'absolute', left: x - W / 2 - B, top: 540 - Hs / 2 - B, width: W + 2 * B, height: Hs + 2 * B, transform: `translateY(${(1 - enter) * 80}px) rotateY(${ry}deg)`, transformStyle: 'preserve-3d' }}>
          <Phone src="telas/claro-assistente.png" w={W} style={{ left: 0, top: 0 }}>
            {f >= WIPE && (
              <div style={{ position: 'absolute', inset: 0, clipPath: `polygon(0 ${yLine + 90}px, 100% ${yLine - 90}px, 100% 100%, 0 100%)` }}>
                <Img src={staticFile('telas/claro-assistente-resposta.png')} style={{ width: W, height: Hs, display: 'block' }} />
              </div>
            )}
            {f >= WIPE && p < 1 && (
              <div style={{ position: 'absolute', left: -20, top: yLine - 2, width: W + 40, height: 4, background: '#fff', transform: `rotate(${-Math.atan2(180, W) * 180 / Math.PI}deg)`, boxShadow: '0 0 18px 4px rgba(120,140,255,0.8)' }} />
            )}
          </Phone>
        </div>
      </div>
      <Caption f={f} at={16} x={220} y={360} kicker="ASSISTENTE" lines={['Pergunte do seu jeito.', 'A resposta já vem', 'com os números.']} size={62} />
      <Vignette strength={0.4} />
      <Grain opacity={0.05} blend="soft-light" />
    </AbsoluteFill>
  );
};

// ───────── 7 · Claro → escuro: linha diagonal varre a tela (theme-switch-moves A) ─────────
export const THEME_DUR = 155;
const T15 = Math.tan((15 * Math.PI) / 180);
const World: React.FC<{ dark: boolean }> = ({ dark }) => (
  <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: dark ? '#000' : C.page }}>
    <div style={{
      position: 'absolute', inset: 0, opacity: 0.6,
      backgroundImage: `linear-gradient(${dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} 1px, transparent 1px), linear-gradient(90deg, ${dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} 1px, transparent 1px)`,
      backgroundSize: '80px 80px',
    }} />
    <Phone src={T(dark ? 'escuro-inicio.png' : 'claro-inicio.png')} w={380} style={{ left: 1250 - 203, top: 540 - 425 }} />
  </div>
);
export const SceneTheme: React.FC<{ f: number }> = ({ f }) => {
  const S0 = 22, S1 = 86;
  const camT = ramp(f, 4, 34, EASE.smooth);
  const z = mix(1.5, 1, camT) + 0.02 * ramp(f, 40, THEME_DUR - 40, EASE.swift);
  const cx = mix(1250, 960, camT), cy = mix(400, 540, camT);
  const pAt = (ff: number) => mix(2000, -480, ramp(ff, S0, S1 - S0, bezier(0.3, 0, 0.35, 1)));
  const pp = pAt(f);
  const streak = Math.min(1, Math.abs(pAt(f + 0.5) - pAt(f - 0.5)) / 110);
  const night = f >= S0, dayGone = f >= S1;
  const clip = `polygon(${pp - 400 * T15}px -400px, 2400px -400px, 2400px 1500px, ${pp + 1500 * T15}px 1500px)`;
  const edgeO = ramp(f, S0, 3, EASE.linear) * (1 - ramp(f, S1 - 8, 8, EASE.linear));
  const xc = pp + 540 * T15;
  const wA = 60 + 150 * streak;
  return (
    <AbsoluteFill style={{ background: '#000', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - cx * z}px, ${540 - cy * z}px) scale(${z})` }}>
        {!dayGone && <World dark={false} />}
        {night && <div style={{ position: 'absolute', inset: 0, clipPath: dayGone ? undefined : clip }}><World dark /></div>}
        {f >= S0 && f < S1 && (
          <div style={{ position: 'absolute', inset: 0, opacity: edgeO }}>
            <div style={{ position: 'absolute', left: xc - wA, top: -560, width: wA, height: 2200, transformOrigin: '100% 50%', transform: 'rotate(-15deg)', background: `linear-gradient(90deg, rgba(56,163,255,0) 0%, rgba(56,163,255,${0.1 + 0.12 * streak}) 80%, rgba(56,163,255,0.3) 100%)` }} />
            <div style={{ position: 'absolute', left: xc, top: -560, width: wA, height: 2200, transformOrigin: '0% 50%', transform: 'rotate(-15deg)', background: `linear-gradient(90deg, rgba(106,76,255,${0.35 + 0.1 * streak}) 0%, rgba(106,76,255,0.08) 35%, rgba(106,76,255,0) 100%)` }} />
            <div style={{ position: 'absolute', left: xc - 1.5, top: -560, width: 3, height: 2200, transformOrigin: '50% 50%', transform: 'rotate(-15deg)', background: '#fff', boxShadow: '0 0 10px 2px rgba(200,210,255,0.9), 0 0 30px 6px rgba(106,76,255,0.55)' }} />
          </div>
        )}
      </div>
      <Say f={f} at={S1 + 4} x={150} y={420} size={76} width={760} text="Claro, escuro ou automático." />
      <Grain opacity={0.05} blend="overlay" />
      <AbsoluteFill style={{ background: '#0a0a0e', opacity: 1 - ramp(f, 0, 6, EASE.out) }} />
    </AbsoluteFill>
  );
};

// ───────── 8 · Foto de família: telas voam e cercam o letreiro (outro-group-photo-launch) ─────────
export const OUTRO_DUR = 190;
const GROUP = [
  { src: 'claro-secretarias', x: 300, y: 600, r: -9, from: [-520, 160] },
  { src: 'escuro-financeiro', x: 630, y: 560, r: -4, from: [-240, 520] },
  { src: 'claro-inicio', x: 960, y: 540, r: 0, from: [0, 560] },
  { src: 'claro-assistente-resposta', x: 1290, y: 560, r: 4, from: [240, 520] },
  { src: 'claro-projecao', x: 1620, y: 600, r: 9, from: [520, 160] },
];
export const SceneOutro: React.FC<{ f: number }> = ({ f }) => {
  const W = 290, B = W * 0.035, Hs = W * PHONE_RATIO;
  const flyEase = bezier(0.34, 1.4, 0.44, 1);
  const crane = ramp(f, 0, 40, EASE.smooth);
  const camPush = 0.035 * ramp(f, 36, OUTRO_DUR - 36, EASE.smooth);
  const back = ramp(f, 40, 10, EASE.out);
  const draw = ramp(f, 44, 46, EASE.linear);
  const rule = ramp(f, 86, 14, EASE.snappy);
  const tag = ramp(f, 80, 16, EASE.snappy);
  const band = interpolate(f, [2, 8, 14], [0, 0.12, 0], clamp);
  const stage = interpolate(f, [42, 50, 58], [0, 0.5, 0.3], clamp);
  const fade = ramp(f, OUTRO_DUR - 8, 8, EASE.linear);
  const MW = 860, MH = MW * (35 / 263.6);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <Stage light={{ x: 50, y: 30 }} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 40% 30% at 50% 24%, rgba(150,170,255,${stage}) 0%, rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: 'absolute', inset: 0, perspective: 1400 }}>
        <div style={{ position: 'absolute', inset: 0, transform: `rotateX(${mix(4, 0, crane)}deg) scale(${mix(1.06, 1, crane) + camPush})`, transformOrigin: '50% 60%' }}>
          {GROUP.map((g, i) => {
            const cue = 4 + i * 3;
            const t = ramp(f, cue, 14, flyEase);
            const lt = ramp(f, cue, 14, EASE.linear);
            const x = g.x + g.from[0] * (1 - t), y = g.y + 220 + g.from[1] * (1 - t);
            const rot = g.r * mix(2, 1, lt);
            const sc = mix(1.12, 1, lt) * (i === 2 ? 1.08 : 1);
            const press = interpolate(f, [cue + 14, cue + 17, cue + 22], [1, 0.985, 1], clamp);
            return (
              <div key={i} style={{ position: 'absolute', left: x - W / 2 - B, top: y - B, opacity: Math.min(1, lt * 3) * (1 - 0.14 * back), filter: `saturate(${1 - 0.1 * back})`, transform: `rotate(${rot}deg) scale(${sc * press})`, zIndex: i === 2 ? 5 : 5 - Math.abs(i - 2) }}>
                <Phone src={`telas/${g.src}.png`} w={W} style={{ left: 0, top: 0 }} dim={0.12 * back} />
              </div>
            );
          })}
          <Wordmark w={MW} p={draw} style={{ left: 960 - MW / 2, top: 230 - MH / 2 }} />
          <div style={{ position: 'absolute', left: 960 - (MW / 2) * rule, top: 336, width: MW * rule, height: 3, background: `linear-gradient(90deg, ${C.orbA}, ${C.orbB})` }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', overflow: 'hidden', height: 60 }}>
            <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 600, letterSpacing: '0.16em', color: C.on2, transform: `translateY(${(1 - tag) * 60}px)` }}>GESTÃO FINANCEIRA MUNICIPAL</div>
          </div>
        </div>
      </div>
      <AbsoluteFill style={{ background: `linear-gradient(100deg, rgba(255,255,255,0) 30%, rgba(255,255,255,${band}) 50%, rgba(255,255,255,0) 70%)` }} />
      <Vignette strength={0.45} />
      <Grain opacity={0.06} blend="soft-light" />
      <AbsoluteFill style={{ background: '#000', opacity: fade }} />
    </AbsoluteFill>
  );
};

