// Peças compartilhadas: tokens do produto, fonte, celular, letreiro animável, legenda e palco.
// Tudo é função do frame (renderização determinística, sem Math.random/Date).
import React, { useEffect, useState } from 'react';
import { Img, continueRender, delayRender, staticFile } from 'remotion';
import { EASE, mix, ramp } from './lib/Polish';

// Tokens tirados da nova direção (colaboracao/claude/direcao/index.html)
export const C = {
  page: '#efeff1', ink: '#161618', ink2: '#6c6c72', dark: '#1f1f21', dark2: '#2c2c2f',
  stage: '#0b0b0d', on: '#ffffff', on2: '#a1a1a8', gain: '#2fb867', loss: '#ff5a4e',
  orbA: '#6a4cff', orbB: '#38a3ff',
};
export const FONT = '"Inter FH", -apple-system, "SF Pro Display", Arial, sans-serif';
export const MONO = '"JetBrains Mono", "SF Mono", Consolas, monospace';

let fontReady: Promise<void> | null = null;
export const useFonts = () => {
  const [h] = useState(() => delayRender('fonte Inter'));
  useEffect(() => {
    fontReady ??= new FontFace('Inter FH', `url(${staticFile('fontes/inter-variable.woff2')})`, { weight: '100 900' })
      .load().then((f) => { document.fonts.add(f); });
    fontReady.then(() => continueRender(h));
  }, [h]);
};

// Celular: captura 1170×2532 (390×844 @3x) dentro de um aparelho simples.
export const PHONE_RATIO = 2532 / 1170;
export const Phone: React.FC<{ src: string; w: number; style?: React.CSSProperties; children?: React.ReactNode; dim?: number; ratio?: number }> = ({ src, w, style, children, dim = 0, ratio = PHONE_RATIO }) => {
  const h = w * ratio;
  const bez = w * 0.035;
  return (
    <div style={{
      position: 'absolute', width: w + bez * 2, height: h + bez * 2, padding: bez, borderRadius: w * 0.15,
      background: 'linear-gradient(160deg, #3a3a3f 0%, #141416 45%, #26262a 100%)',
      boxShadow: '0 0 0 1.5px rgba(255,255,255,0.10), 0 40px 90px -30px rgba(0,0,0,0.75), 0 12px 30px -12px rgba(0,0,0,0.5)',
      ...style,
    }}>
      <div style={{ position: 'relative', width: w, height: h, borderRadius: w * 0.12, overflow: 'hidden', background: '#000' }}>
        <Img src={staticFile(src)} style={{ width: w, height: h, display: 'block', objectFit: 'cover', objectPosition: 'top' }} />
        {children}
        {dim > 0 && <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${dim})` }} />}
      </div>
    </div>
  );
};

// Letreiro "finance hand": 13 traços desenhados por stroke-dashoffset + o ponto quadrado do i.
let markSvg: string | null = null;
export const useMark = (file = 'marca/finance-hand-letreiro-branca.svg') => {
  const [svg, setSvg] = useState<string | null>(markSvg);
  const [h] = useState(() => (markSvg ? null : delayRender('letreiro')));
  useEffect(() => {
    if (markSvg) return;
    fetch(staticFile(file)).then((r) => r.text()).then((t) => {
      let i = 0;
      markSvg = t.replace(/<\?xml[^>]*>/, '').replace(/<!--[^>]*-->/, '')
        .replace(/<path /g, () => `<path pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:var(--o${i},0);opacity:var(--a${i++},1)" `)
        .replace('<rect ', '<rect style="opacity:var(--dot,1)" ')
        .replace('<svg ', '<svg width="100%" height="100%" ');
      setSvg(markSvg);
      if (h !== null) continueRender(h);
    });
  }, [h, file]);
  return svg;
};

// p: 0→1 desenho; os traços entram escalonados da esquerda para a direita.
export const Wordmark: React.FC<{ w: number; p: number; color?: string; style?: React.CSSProperties }> = ({ w, p, color, style }) => {
  const svg = useMark();
  const vars: Record<string, string | number> = {};
  for (let i = 0; i < 13; i++) {
    const t = Math.min(1, Math.max(0, (p - i * 0.045) / 0.42));
    vars[`--o${i}`] = (1 - EASE.out(t)).toFixed(4);
    vars[`--a${i}`] = Math.min(1, t * 3).toFixed(3);
  }
  vars['--dot'] = Math.min(1, Math.max(0, (p - 0.55) * 8)).toFixed(3);
  return (
    <div style={{ position: 'absolute', width: w, height: w * (35 / 263.6), filter: color ? undefined : undefined, ...vars, ...style } as React.CSSProperties}
      dangerouslySetInnerHTML={{ __html: svg ?? '' }} />
  );
};

// Legenda angular: barra de acento à esquerda + texto que sobe de baixo de uma linha (clip), sem cantos arredondados.
export const Caption: React.FC<{ f: number; at: number; lines: string[]; x: number; y: number; size?: number; color?: string; accent?: string; kicker?: string; align?: 'left' | 'right' }> = ({ f, at, lines, x, y, size = 64, color = C.on, accent = C.orbB, kicker, align = 'left' }) => {
  const bar = ramp(f, at, 12, EASE.snappy);
  return (
    <div style={{ position: 'absolute', left: x, top: y, textAlign: align }}>
      <div style={{ position: 'absolute', [align === 'left' ? 'left' : 'right']: -34, top: 6, width: 6, height: ((kicker ? 52 : 0) + lines.length * size * 1.12) * bar, opacity: f >= at ? 1 : 0, background: `linear-gradient(180deg, ${C.orbA}, ${accent})` }} />
      {kicker && (
        <div style={{ overflow: 'hidden', height: 48 }}>
          <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 600, letterSpacing: '0.12em', color: accent, transform: `translateY(${(1 - ramp(f, at + 2, 14, EASE.snappy)) * 48}px)` }}>{kicker}</div>
        </div>
      )}
      {lines.map((l, i) => {
        const t = ramp(f, at + 5 + i * 5, 18, EASE.snappy);
        return (
          <div key={i} style={{ overflow: 'hidden', height: size * 1.12, paddingTop: 2 }}>
            <div style={{ fontFamily: FONT, fontSize: size, fontWeight: 650, letterSpacing: '-0.03em', lineHeight: 1.08, color, whiteSpace: 'nowrap', transform: `translateY(${mix(size * 1.15, 0, t)}px)` }}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

// Palco escuro com grade técnica fina e uma luz fria; nada orgânico além da luz.
export const Stage: React.FC<{ light?: { x: number; y: number }; grid?: number; children?: React.ReactNode }> = ({ light = { x: 50, y: 40 }, grid = 1, children }) => (
  <div style={{ position: 'absolute', inset: 0, background: C.stage, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 55% 60% at ${light.x}% ${light.y}%, rgba(106,76,255,0.20) 0%, rgba(56,163,255,0.06) 45%, rgba(0,0,0,0) 75%)` }} />
    <div style={{
      position: 'absolute', inset: 0, opacity: 0.5 * grid,
      backgroundImage: 'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
      backgroundSize: '80px 80px', backgroundPosition: '0 20px',
      maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, #000 30%, transparent 100%)',
    }} />
    {children}
  </div>
);

// L de mira (cantos retos): usado na revelação da marca.
export const Corner: React.FC<{ x: number; y: number; sx: number; sy: number; arm?: number; t?: number; color?: string }> = ({ x, y, sx, sy, arm = 56, t = 5, color = C.orbB }) => (
  <div style={{ position: 'absolute', left: x, top: y, transform: `scale(${sx}, ${sy})`, transformOrigin: '0 0' }}>
    <div style={{ position: 'absolute', width: arm, height: t, background: color, boxShadow: `0 0 14px ${color}88` }} />
    <div style={{ position: 'absolute', width: t, height: arm, background: color, boxShadow: `0 0 14px ${color}88` }} />
  </div>
);
