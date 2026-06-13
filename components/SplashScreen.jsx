'use client';
import React, { useRef, useEffect } from 'react';
import { I } from './helpers';

const FRAME_COUNT = 363;
const SCREEN_H = 844;
const REGION_MULT = 3.2;
const framePath = (i) => '/hero-bg-fr/frame_' + String(i).padStart(3, '0') + '.webp';
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (f, a, b) => clamp01((f - a) / (b - a));
const easeIO = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

/* Launch SPLASH — a faithful port of the production scroll-scrubbed hero.
   The user scrolls to scrub the 363-frame cinematic; beats reveal in sequence,
   and the "UAE Visa & Immigration" final state + CTA appears at the end of scroll.
   Apply Online / Explore Services / Skip enter the app. */
function SplashScreen({ scrollerRef, onApply, onExplore }) {
  const regionRef = useRef(null), pinRef = useRef(null), canvasRef = useRef(null), cloneRef = useRef(null);
  const overlineRef = useRef(null), midRef = useRef(null), finalRef = useRef(null), hintRef = useRef(null);
  const finalImgRef = useRef(null), progRef = useRef(null), skipRef = useRef(null);

  useEffect(() => {
    const scroller = scrollerRef.current, canvas = canvasRef.current, pin = pinRef.current;
    if (!scroller || !canvas || !pin) return;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let W = pin.clientWidth, H = pin.clientHeight, logoW = 110;
    const sizeCanvas = () => { W = pin.clientWidth; H = pin.clientHeight; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); };
    sizeCanvas();

    if (regionRef.current) regionRef.current.style.height = SCREEN_H * REGION_MULT + 'px';
    const range = SCREEN_H * REGION_MULT - SCREEN_H;

    const imgs = new Array(FRAME_COUNT + 1);
    const srcFor = (i) => imgs[i];
    const dims = (s) => [s.naturalWidth, s.naturalHeight];

    const drawFrame = (f) => {
      const i1 = Math.floor(f), i2 = Math.min(Math.ceil(f), FRAME_COUNT), blend = f % 1;
      let idx = i1, s = srcFor(idx);
      while (idx > 1 && !s) { idx--; s = srcFor(idx); }
      if (!s) return;
      const d = dims(s), iw = d[0], ih = d[1], r = Math.max(canvas.width / iw, canvas.height / ih);
      ctx.globalAlpha = 1;
      ctx.drawImage(s, 0, 0, iw, ih, (canvas.width - iw * r) / 2, (canvas.height - ih * r) / 2, iw * r, ih * r);
      const s2 = srcFor(i2);
      if (blend > 0.01 && s2 && i1 !== i2) {
        const d2 = dims(s2), iw2 = d2[0], ih2 = d2[1], r2 = Math.max(canvas.width / iw2, canvas.height / ih2);
        ctx.globalAlpha = blend;
        ctx.drawImage(s2, 0, 0, iw2, ih2, (canvas.width - iw2 * r2) / 2, (canvas.height - ih2 * r2) / 2, iw2 * r2, ih2 * r2);
        ctx.globalAlpha = 1;
      }
    };

    const paintBeats = (f) => {
      if (cloneRef.current) {
        logoW = cloneRef.current.offsetWidth || logoW;
        const cx0 = 20 + logoW / 2, cy0 = 74, cx1 = W / 2, cy1 = H * 0.40;
        let cx, cy, s;
        if (f <= 104) { const e = easeIO(seg(f, 1, 104)); cx = lerp(cx0, cx1, e); cy = lerp(cy0, cy1, e); s = lerp(1, 2.6, e); }
        else if (f <= 149) { const e = easeIO(seg(f, 104, 149)); cx = lerp(cx1, cx0, e); cy = lerp(cy1, cy0, e); s = lerp(2.6, 1, e); }
        else { cx = cx0; cy = cy0; s = 1; }
        cloneRef.current.style.transform = 'translate(' + (cx - logoW / 2) + 'px, ' + (cy - 21) + 'px) scale(' + s + ')';
      }
      if (overlineRef.current) {
        overlineRef.current.style.opacity = String(Math.min(seg(f, 64, 100), 1 - seg(f, 119, 149)));
        overlineRef.current.style.transform = 'translateY(' + lerp(14, 0, smooth(seg(f, 64, 100))) + 'px)';
      }
      if (midRef.current) {
        midRef.current.style.opacity = String(Math.min(seg(f, 149, 168), 1 - seg(f, 205, 225)));
        midRef.current.style.transform = 'translateY(calc(-50% + ' + lerp(26, 0, smooth(seg(f, 149, 172))) + 'px))';
      }
      if (finalRef.current) {
        const e = smooth(seg(f, 326, 353));
        finalRef.current.style.opacity = String(e);
        finalRef.current.style.transform = 'translateY(' + lerp(38, 0, e) + 'px)';
      }
      if (hintRef.current) hintRef.current.style.opacity = String(1 - seg(f, 150, 175));
      if (finalImgRef.current) finalImgRef.current.style.opacity = String(seg(f, 351, 363));
      if (progRef.current) progRef.current.style.transform = 'scaleX(' + clamp01((f - 1) / (FRAME_COUNT - 1)) + ')';
      if (skipRef.current) {
        const vis = 1 - seg(f, 300, 340);
        skipRef.current.style.opacity = String(vis);
        skipRef.current.style.pointerEvents = vis < 0.1 ? 'none' : 'auto';
      }
    };

    // ---- Scrub (verbatim from the production Hero) ----
    let curFrame = 1, targetFrame = 1;
    // loader — streams all 363 frames in (lighter than the repo's bitmap path to
    // avoid memory pressure, but otherwise identical behaviour)
    let nextIdx = 1; const CONC = 8;
    const loadOne = (i) => new Promise((resolve) => {
      const im = new Image(); im.decoding = 'async';
      im.onload = () => { imgs[i] = im; if (Math.abs(curFrame - i) < 2) drawFrame(curFrame); resolve(); };
      im.onerror = () => resolve();
      im.src = framePath(i);
    });
    const pump = () => { if (nextIdx > FRAME_COUNT) return; const i = nextIdx++; loadOne(i).then(pump); };
    for (let c = 0; c < CONC; c++) pump();

    let raf = 0, running = false;
    const tick = () => {
      const d = targetFrame - curFrame;
      curFrame += d * 0.15;
      if (Math.abs(d) < 0.03) { curFrame = targetFrame; running = false; }
      drawFrame(curFrame); paintBeats(curFrame);
      if (running) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!running) { running = true; raf = requestAnimationFrame(tick); } };

    const onScroll = () => { targetFrame = 1 + clamp01(scroller.scrollTop / range) * (FRAME_COUNT - 1); kick(); };
    scroller.addEventListener('scroll', onScroll, { passive: true });

    const onResize = () => { sizeCanvas(); drawFrame(curFrame); paintBeats(curFrame); };
    window.addEventListener('resize', onResize);

    onScroll();
    drawFrame(curFrame); paintBeats(curFrame);

    let glideRAF = 0;
    const glideTo = (frame, dur) => {
      cancelAnimationFrame(glideRAF);
      const to = clamp01((frame - 1) / (FRAME_COUNT - 1)) * range, start = scroller.scrollTop, t0 = performance.now();
      const step = (now) => { const k = clamp01((now - t0) / dur), e = 1 - Math.pow(1 - k, 3); scroller.scrollTop = lerp(start, to, e); if (k < 1) glideRAF = requestAnimationFrame(step); };
      glideRAF = requestAnimationFrame(step);
    };

    // Intro auto-glide + Skip — verbatim from the production Hero.
    const introTimer = setTimeout(() => glideTo(92, 1900), 700);
    const onSkip = () => { clearTimeout(introTimer); glideTo(FRAME_COUNT, 900); };
    const skipEl = skipRef.current;
    if (skipEl) skipEl.addEventListener('click', onSkip);

    return () => {
      clearTimeout(introTimer); cancelAnimationFrame(raf); cancelAnimationFrame(glideRAF);
      scroller.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize);
      if (skipEl) skipEl.removeEventListener('click', onSkip);
    };
  }, [scrollerRef]);

  return (
    <div ref={regionRef} className="hero-region">
      <div ref={pinRef} className="hero-pin">
        <canvas ref={canvasRef} className="hero-cv" />
        <img ref={finalImgRef} src={framePath(FRAME_COUNT)} alt="" className="hero-final" />
        <div className="hero-ov" />

        <button ref={skipRef} className="hero-skip" type="button">Skip {I('ArrowRight', { size: 13 })}</button>

        <img ref={cloneRef} src="/assets/logos/amer.webp" className="hero-clone" alt="" />
        <div ref={overlineRef} className="hero-overline">24/7 Immigration &amp; Visa Services</div>

        <div ref={midRef} className="hero-mid">Your Trusted Partner for<br />UAE Visa &amp; Immigration</div>

        <div ref={finalRef} className="hero-final-content">
          <h1 className="hero-title">UAE Visa &amp; <span className="gold">Immigration</span></h1>
          <p className="hero-sub">Government services, around the clock — the only AMER centre open 24 hours, every day.</p>
          <div className="hero-cta">
            <button className="amr-btn amr-btn--gold amr-btn--block" onClick={onApply}>Apply Online {I('ArrowRight', { size: 17 })}</button>
            <button className="amr-btn amr-btn--glass amr-btn--block" onClick={onExplore}>Explore Services</button>
          </div>
          <div className="hero-trust">
            <span className="ti">{I('Clock', { size: 13 })} Open 24/7</span><span className="dot" />
            <span className="ti">{I('ShieldCheck', { size: 13 })} Govt. Backed</span><span className="dot" />
            <span className="ti">{I('Award', { size: 13 })} Since 2017</span>
          </div>
        </div>

        <div ref={hintRef} className="hero-scrollhint" aria-hidden="true">
          <div className="hero-mouse"><div className="hero-wheel" /></div>
          <span>Scroll</span>
        </div>

        <div className="hero-prog" aria-hidden="true"><div ref={progRef} className="hero-prog-fill" /></div>
      </div>
    </div>
  );
}

export default SplashScreen;
