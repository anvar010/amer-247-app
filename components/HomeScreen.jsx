'use client';
import React, { useState, useRef, useEffect } from 'react';
import { AmerIcons as Ic } from './icons';
import { AmerButton as Button } from './ui';
import { AMER as CAT } from './catalog';
import { I, haptic, greet } from './helpers';
import { ApplicationTracker } from './login';
import { VisaChecker, LiveStats } from './sections';

/* ============================================================
   HOME
   ============================================================ */
function HomeScreen({ userName, onHub, onApply, onLogin, toast, scrollerRef, onTrack, onBook, onSupport }) {
  const quick = [
    { icon: 'MousePointerClick', lbl: 'Apply', tone: 'gold', on: onApply },
    { icon: 'FileText', lbl: 'Track', tone: 'primary', on: onTrack },
    { icon: 'CalendarCheck', lbl: 'Book', tone: 'default', on: onBook },
    { icon: 'Headset', lbl: 'Support', tone: 'default', on: onSupport },
  ];
  const [cat, setCat] = useState('All');
  const EXPLORE = [
    { t: 'Golden Visa', d: 'Long-term UAE residency.', icon: 'Gem', cat: 'Visa', hub: 'golden' },
    { t: 'Tourist Visa', d: 'Fast entry permits.', icon: 'Plane', cat: 'Visa', hub: 'tourist' },
    { t: 'Emirates ID', d: 'New & renewals.', icon: 'IdCard', cat: 'ID', hub: 'emirates-id' },
    { t: 'Residency', d: 'Stamping & status.', icon: 'FileText', cat: 'Visa', hub: 'residency' },
    { t: 'Medical Test', d: 'Fitness scheduling.', icon: 'Stethoscope', cat: 'Medical', hub: 'medical' },
    { t: 'Health Insurance', d: 'Plans for family.', icon: 'ShieldPlus', cat: 'Medical', hub: 'insurance' },
    { t: 'Business Setup', d: 'Dubai Economy.', icon: 'TrendingUp', cat: 'Business', hub: 'amer-business' },
    { t: 'Entry Permits', d: 'Apply & track.', icon: 'Stamp', cat: 'Visa', hub: 'residency' },
  ];
  const CATS = ['All', 'Visa', 'ID', 'Medical', 'Business'];
  const COUNTRIES = [
    { code: 'us', name: 'United States', s: 'free' }, { code: 'gb', name: 'United Kingdom', s: 'free' },
    { code: 'ca', name: 'Canada', s: 'free' }, { code: 'au', name: 'Australia', s: 'free' },
    { code: 'de', name: 'Germany', s: 'free' }, { code: 'fr', name: 'France', s: 'free' },
    { code: 'jp', name: 'Japan', s: 'free' }, { code: 'sg', name: 'Singapore', s: 'free' },
    { code: 'in', name: 'India', s: 'evisa' }, { code: 'pk', name: 'Pakistan', s: 'evisa' },
    { code: 'ph', name: 'Philippines', s: 'evisa' }, { code: 'lk', name: 'Sri Lanka', s: 'evisa' },
    { code: 'eg', name: 'Egypt', s: 'required' }, { code: 'ng', name: 'Nigeria', s: 'required' },
    { code: 'bd', name: 'Bangladesh', s: 'required' },
  ];
  const STATUS = { free: 'Visa on Arrival', evisa: 'E-Visa', required: 'Visa Required' };
  const PICKUP = [
    'The only government services centre open 24 hours in the UAE.',
    'Open on Fridays & public holidays — when others are closed.',
    'Ample parking available right across the area.',
    'One-stop shop — finish every transaction in a single visit.',
  ];
  const explore = EXPLORE.filter((e) => cat === 'All' || e.cat === cat);
  return (
    <div className="home fade">
      <div className="home-head">
        <div className="home-head-bg" />
        <div className="home-head-img" style={{ backgroundImage: "url('/assets/images/dubai.jpg')" }} />
        <div className="app-greet">
          <div>
            <div className="g-hi">{greet()}</div>
            <div className="g-name">{userName && userName !== 'Guest' ? userName.split(' ')[0] : 'Welcome'} 👋</div>
          </div>
          <button className="g-avatar" onClick={() => { haptic(); onLogin(); }}>
            {userName && userName !== 'Guest' ? userName[0].toUpperCase() : I('User', { size: 19 })}<span className="bell-dot" />
          </button>
        </div>
        <img className="home-brand" src="/assets/logos/amer.webp" alt="AMER 24/7" />
        <p className="home-tagline">The UAE's only <b>24/7</b> government services centre — visas, residency &amp; Emirates ID, from your phone.</p>
      </div>

      <button className="searchbar" onClick={() => toast('Search services')}>
        {I('Search', { size: 18 })}
        <span className="sb-txt">Search "Golden Visa", "Emirates ID"…</span>
        <span className="mic">{I('Mic', { size: 17 })}</span>
      </button>

      <div className="qa-grid">
        {quick.map((q, i) => (
          <button className="amr-tile" key={i} onClick={() => { haptic(); q.on(); }}>
            <span className={'amr-tile__ico' + (q.tone !== 'default' ? ' amr-tile__ico--' + q.tone : '')}>{I(q.icon, { size: 23 })}</span>
            <span className="amr-tile__lbl">{q.lbl}</span>
          </button>
        ))}
      </div>

      <div className="sec"><div className="sec-head"><h2>Your activity</h2></div></div>
      <ApplicationTracker userName={userName} onApply={onApply} onLogin={onLogin} />

      <div className="sec"><div className="sec-head"><h2>Explore Services</h2><span className="more" onClick={() => { haptic(); onApply(); }}>See all {I('ChevronRight', { size: 14 })}</span></div></div>
      <div className="chips">
        {CATS.map((c) => (
          <button className={'chip ' + (cat === c ? 'on' : '')} key={c} onClick={() => { haptic(); setCat(c); }}>{c}</button>
        ))}
      </div>
      <div className="hub-grid" key={cat}>
        {explore.map((e) => (
          <button className="hub-card" key={e.t} onClick={() => { haptic(); onHub(e.hub); }}>
            <span className="hub-card__ico primary">{I(e.icon, { size: 24 })}</span>
            <span className="hub-card__t">{e.t}</span>
            <span className="hub-card__d">{e.d}</span>
          </button>
        ))}
      </div>

      <div className="promo" onClick={() => { haptic(); onApply(); }}>
        <h3>Apply online in <span className="gold">minutes</span></h3>
        <p>Start any visa, residency or Emirates ID application — 24/7, from your phone.</p>
        <div className="p-btn"><Button variant="gold" iconRight={I('ArrowRight', { size: 16 })} onClick={(e) => { e.stopPropagation(); haptic(); onApply(); }}>Get Started</Button></div>
      </div>

      <div style={{ height: 20 }} />
      <div className="country-marquee">
        <div className="country-track">
          {[...COUNTRIES, ...COUNTRIES].map((c, i) => (
            <div className="flag-chip" key={i}>
              <img src={'https://flagcdn.com/w80/' + c.code + '.png'} alt={c.name} loading="lazy" />
              <span className="fn">{c.name}</span>
              <span className={'fs ' + c.s}>{STATUS[c.s]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="sec"><div className="sec-head"><h2>24/7 Courier</h2></div></div>
      <div className="pickup">
        <div className="pk-img">
          <img src="/assets/images/document-pickup-delivery.png" alt="Document pick-up & delivery" />
          <div className="pk-badge"><span className="clk">{I('Clock', { size: 18 })}</span><div><b>24/7</b><span>Courier</span></div></div>
        </div>
        <div className="pk-body">
          <h3>Document <span className="gold">pick-up &amp; drop-off</span></h3>
          <ol className="pk-points">
            {PICKUP.map((p, i) => (<li key={i}><span className="pn">{String(i + 1).padStart(2, '0')}</span><p>{p}</p></li>))}
          </ol>
          <button className="amr-btn amr-btn--primary amr-btn--block" onClick={() => { haptic(); onApply(); }}>Learn More {I('ArrowRight', { size: 16 })}</button>
        </div>
      </div>

      <LiveStats scrollerRef={scrollerRef} />

      <div className="sec"><div className="sec-head"><h2>Our Partners</h2></div></div>
      <div className="partner-marquee">
        <div className="partner-mtrack">
          {[
            { src: '/assets/images/DHA.svg', n: 'DHA' },
            { src: '/assets/images/DubaiEconomy.webp', n: 'Dubai Economy' },
            { src: '/assets/images/FAIC.webp', n: 'FAIC' },
            { src: '/assets/images/GRDRFA.webp', n: 'GDRFA' },
          ].concat([
            { src: '/assets/images/DHA.svg', n: 'DHA' },
            { src: '/assets/images/DubaiEconomy.webp', n: 'Dubai Economy' },
            { src: '/assets/images/FAIC.webp', n: 'FAIC' },
            { src: '/assets/images/GRDRFA.webp', n: 'GDRFA' },
          ]).map((p, i) => (
            <div className="partner-chip" key={i}><img src={p.src} alt={p.n} onError={(e) => { e.currentTarget.style.display = 'none'; }} /></div>
          ))}
        </div>
      </div>

      <div className="foot-card">
        <img src="/assets/logos/amer.webp" alt="AMER 24/7" />
        <div className="fc-tag">We are open 24 hours, all days.</div>
        <div className="fc-rows">
          <div className="fc-row">{I('MapPin', { size: 16 })}<span>17 A Street – Al Khabaisi, Deira – Dubai, UAE. P.O. Box 81143</span></div>
          <div className="fc-row">{I('Mail', { size: 16 })}<span>info@amer247.com</span></div>
          <div className="fc-row">{I('Phone', { size: 16 })}<span>+971 4 2300500</span></div>
        </div>
        <div className="foot-socials">
          {['Facebook', 'Instagram', 'Youtube', 'Twitter'].map((s) => <a key={s} onClick={(e) => e.preventDefault()}>{I(s, { size: 16 })}</a>)}
        </div>
      </div>
      <div className="foot-legal">© 2026 AMER 24/7 · All rights reserved.</div>
    </div>
  );
}

export default HomeScreen;
