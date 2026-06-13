'use client';
import React, { useState, useEffect, useRef } from 'react';
import { I, haptic } from './helpers';

const COUNTRIES = [
  { code: 'us', name: 'United States', s: 'free' }, { code: 'gb', name: 'United Kingdom', s: 'free' },
  { code: 'ca', name: 'Canada', s: 'free' }, { code: 'au', name: 'Australia', s: 'free' },
  { code: 'de', name: 'Germany', s: 'free' }, { code: 'fr', name: 'France', s: 'free' },
  { code: 'jp', name: 'Japan', s: 'free' }, { code: 'sg', name: 'Singapore', s: 'free' },
  { code: 'kr', name: 'South Korea', s: 'free' }, { code: 'it', name: 'Italy', s: 'free' },
  { code: 'in', name: 'India', s: 'evisa' }, { code: 'pk', name: 'Pakistan', s: 'evisa' },
  { code: 'ph', name: 'Philippines', s: 'evisa' }, { code: 'lk', name: 'Sri Lanka', s: 'evisa' },
  { code: 'id', name: 'Indonesia', s: 'evisa' },
  { code: 'eg', name: 'Egypt', s: 'required' }, { code: 'ng', name: 'Nigeria', s: 'required' },
  { code: 'bd', name: 'Bangladesh', s: 'required' },
];
const META = {
  free: { label: 'Visa on Arrival', icon: 'Check', note: 'Visa-free entry — stamped on arrival.' },
  evisa: { label: 'E-Visa', icon: 'FileText', note: "Apply online before you travel — we'll handle it." },
  required: { label: 'Visa Required', icon: 'Clock', note: 'A pre-approved entry permit is required. Start with us, 24/7.' },
};

/* ---------- Visa checker (nationality → status) ---------- */
function VisaChecker() {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(null);
  const filtered = COUNTRIES.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));
  const list = (q ? filtered : COUNTRIES).slice(0, 10);
  const m = sel ? META[sel.s] : null;
  return (
    <div className="checker">
      <div className="ck-search">
        {I('Globe', { size: 17 })}
        <input placeholder="Your nationality…" value={q} onChange={(e) => setQ(e.target.value)} />
        {q && <button className="ck-clear" onClick={() => setQ('')}>{I('X', { size: 15 })}</button>}
      </div>
      <div className="ck-chips">
        {list.map((c) => (
          <button key={c.code} className={'ck-chip ' + (sel && sel.code === c.code ? 'on' : '')} onClick={() => { haptic(); setSel(c); }}>
            <img src={'https://flagcdn.com/w80/' + c.code + '.png'} alt="" loading="lazy" />{c.name}
          </button>
        ))}
        {q && filtered.length === 0 && <span className="ck-none">No match — tap Support to ask.</span>}
      </div>
      <div className={'ck-result ' + (sel ? 'show' : '')}>
        {sel && m && (
          <React.Fragment>
            <div className={'ck-flag ' + sel.s}><img src={'https://flagcdn.com/w80/' + sel.code + '.png'} alt="" /></div>
            <div className="ck-body">
              <span className="ck-country">{sel.name}</span>
              <span className={'ck-badge ' + sel.s}>{I(m.icon, { size: 13 })} {m.label}</span>
              <span className="ck-note">{m.note}</span>
            </div>
          </React.Fragment>
        )}
      </div>
    </div>
  );
}

/* ---------- Count-up stat ---------- */
function useCountUp(scrollerRef, end, opts) {
  opts = opts || {};
  const { dur = 1300, suffix = '', prefix = '' } = opts;
  const ref = useRef(null);
  const fmt = (n) => prefix + Math.round(n).toLocaleString('en-US') + suffix;
  const [txt, setTxt] = useState(fmt(end)); // resting state = final value (safe if rAF is throttled)
  useEffect(() => {
    const el = ref.current;
    const root = scrollerRef && scrollerRef.current;
    if (!el) return;
    let started = false;
    const run = () => {
      if (started) return; started = true;
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min((now - t0) / dur, 1);
        const e = 1 - Math.pow(1 - k, 3);
        setTxt(fmt(end * e));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!root) { run(); return; }
    const io = new IntersectionObserver((es) => es.forEach((x) => x.isIntersecting && run()), { root: root, threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [end]);
  return [ref, txt];
}

function LiveStats({ scrollerRef }) {
  const [r1, t1] = useCountUp(scrollerRef, 120, { suffix: 'K+' });
  const [r2, t2] = useCountUp(scrollerRef, 15, { suffix: ' min' });
  const [r3, t3] = useCountUp(scrollerRef, 49, { prefix: '4.' });
  const items = [
    { ref: r1, v: t1, l: 'Customers served' },
    { ref: r2, v: t2, l: 'Avg. processing', gold: true },
    { ref: r3, v: t3, l: 'App Store rating' },
    { ref: null, v: '24/7', l: 'Always open', gold: true },
  ];
  return (
    <div className="stats">
      <div className="stats-grid">
        {items.map((s, i) => (
          <div className="stat" key={i}>
            <div className="v"><span ref={s.ref} className={s.gold ? 'gold' : ''}>{s.v}</span></div>
            <div className="l">{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export { VisaChecker, LiveStats };
