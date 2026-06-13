'use client';
import React, { useState } from 'react';
import { I as Ih, money as moneyH, haptic as hapticH } from './helpers';
import { AMER as CATh } from './catalog';
const useStateHub = useState;

/* price display for a catalog item (left-aligned in boxes) */
function PriceBlock({ item }) {
  if (item.note) return <span style={{ fontSize: 11, fontStyle: 'italic', color: 'var(--muted)' }}>{item.note}</span>;
  if (item.tiers) {
    return (
      <div className="svc-tiers">
        {item.tiers.map((t, i) => (
          <span className="amr-price" key={i} title={t.label}><b>{moneyH(t.price)}</b></span>
        ))}
      </div>
    );
  }
  if (item.price != null) return <span className="amr-price amr-price--in"><b>{moneyH(item.price)}</b> AED</span>;
  return (
    <div className="svc-tiers">
      {item.inside != null && <span className="amr-price amr-price--in"><b>{moneyH(item.inside)}</b> in</span>}
      {item.outside != null && <span className="amr-price amr-price--out"><b>{moneyH(item.outside)}</b> out</span>}
    </div>
  );
}

/* one service box frame */
function ServiceBox({ hub, group, item, onPick }) {
  return (
    <button className={'svc-box' + (hub.accent === 'gold' ? ' gold' : '')} onClick={() => { hapticH(); onPick(hub, group, item); }}>
      <div className="svc-box__top">
        <span className="svc-box__ico">{Ih(group.icon, { size: 19 })}</span>
        {item.badge && <span className={'amr-badge amr-badge--' + (item.badge === 'Express' ? 'gold' : 'success')}>{item.badge}</span>}
      </div>
      <span className="svc-box__name">{item.name}</span>
      {item.meta && item.meta[0] && <span className="svc-box__meta">{Ih('Clock', { size: 11 })} {item.meta[0]}</span>}
      <span className="svc-box__price"><PriceBlock item={item} /></span>
    </button>
  );
}

/* ============================================================
   SERVICE HUB  (category → 6-per-scroll boxes → form)
   ============================================================ */
function HubScreen({ hub, onBack, onPick }) {
  const [q, setQ] = useStateHub('');
  const hasDual = hub.groups.some((g) => g.items.some((it) => it.inside != null || it.outside != null));

  const groups = hub.groups
    .map((g) => ({ ...g, items: g.items.filter((it) => it.name.toLowerCase().includes(q.toLowerCase())) }))
    .filter((g) => g.items.length);

  return (
    <div className="hub-scr fade">
      <div className="hub-top">
        <div className={'hub-top-bg ' + hub.accent} />
        <button className="hub-back" onClick={() => { hapticH(); onBack(); }}>{Ih('ArrowLeft', { size: 18 })}</button>
        <h1>{hub.title}</h1>
        <p>{hub.blurb}</p>
      </div>

      <div className="hub-body">
        <div className="ck-search">
          {Ih('Search', { size: 17 })}
          <input placeholder={'Search ' + hub.title.toLowerCase() + '…'} value={q} onChange={(e) => setQ(e.target.value)} />
          {q && <button className="ck-clear" onClick={() => setQ('')}>{Ih('X', { size: 15 })}</button>}
        </div>

        {groups.map((g) => (
          <div key={g.id}>
            <div className="cat-label">
              <span className="ci">{Ih(g.icon, { size: 16 })}</span>
              <span className="ct">{g.group}</span>
              <span className="cc">{g.items.length}</span>
            </div>
            <div className="svc-grid">
              {g.items.map((it) => <ServiceBox key={it.name} hub={hub} group={g} item={it} onPick={onPick} />)}
            </div>
          </div>
        ))}
        {!groups.length && <div className="empty-note">No services match "{q}".</div>}

        {hasDual && (
          <div className="hub-legend"><span><b>in</b> = applicant inside UAE</span><span><b>out</b> = outside UAE</span></div>
        )}
      </div>
    </div>
  );
}

/* ============================================================
   SERVICES tab — browse all hubs as rows
   ============================================================ */
function ServicesScreen({ onHub }) {
  const MAIN = ['amer-business', 'emirates-id', 'golden', 'tasheel', 'medical', 'insurance'];
  const mainHubs = MAIN.map((id) => CATh.hubs.find((h) => h.id === id)).filter(Boolean);
  return (
    <div className="scr fade">
      <div className="scr-head">
        <div className="scr-head-bg" />
        <img className="scr-head-logo" src="/assets/logos/amer.webp" alt="AMER 24/7" />
        <span className="scr-kicker">What we do</span>
        <h1>Services</h1>
        <p>Every visa, residency &amp; ID transaction — handled 24/7. Pick a category to begin.</p>
      </div>
      <div className="scr-body">
        <div className="menu">
          {mainHubs.map((hub) => {
            const count = hub.groups.reduce((a, g) => a + g.items.length, 0);
            return (
              <button className="amr-row" key={hub.id} onClick={() => { hapticH(); onHub(hub.id); }}>
                <span className="amr-row__ico" style={hub.accent === 'gold' ? { background: 'linear-gradient(155deg,var(--gold-light),var(--gold-dark))', color: '#2a1f00' } : {}}>{Ih(hub.icon, { size: 19 })}</span>
                <span className="amr-row__lbl">{hub.title}<span style={{ display: 'block', fontSize: 11.5, fontWeight: 500, color: 'var(--muted)', marginTop: 2 }}>{hub.sub} · {count} services</span></span>
                {Ih('ChevronRight', { size: 18, className: 'amr-row__chev' })}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   SUPPORT tab — contact, hours, FAQ, socials
   ============================================================ */
const FAQS = [
  { q: 'Are you open 24 hours?', a: 'Yes — AMER 24/7 is the only government services centre in the UAE operating 24 hours a day, every day including Fridays and public holidays.' },
  { q: 'Do I have to be inside the UAE to apply?', a: 'Many services can be started from inside or outside the UAE — fees differ (shown as "in" / "out"). Our consultants guide you through either route.' },
  { q: 'Are express services available?', a: 'Yes. Many applications, including medical tests and tourist visas, offer VIP / VVIP express processing for an added fee.' },
  { q: 'How can I pay?', a: 'We accept Visa and Mastercard credit/debit cards online, in AED.' },
];

function SupportScreen({ toast }) {
  const [open, setOpen] = useStateHub(0);
  const contacts = [
    { ic: 'Phone', l: 'Call us', v: '+971 4 2300500', on: () => toast('Calling +971 4 2300500') },
    { ic: 'MessageCircle', l: 'WhatsApp', v: 'Chat with a consultant', on: () => toast('Opening WhatsApp') },
    { ic: 'Mail', l: 'Email', v: 'info@amer247.com', on: () => toast('info@amer247.com') },
  ];
  return (
    <div className="scr fade">
      <div className="scr-head">
        <div className="scr-head-bg" />
        <img className="scr-head-logo" src="/assets/logos/amer.webp" alt="AMER 24/7" />
        <span className="scr-kicker">We're here, always</span>
        <h1>Support</h1>
        <p>Trained happiness consultants, ready 24/7 — call, chat or visit us.</p>
      </div>
      <div className="scr-body">
        <div className="menu">
          {contacts.map((c) => (
            <button className="amr-row" key={c.l} onClick={() => { hapticH(); c.on(); }}>
              <span className="amr-row__ico" style={{ background: 'linear-gradient(155deg,var(--amer-600),var(--amer-800))', color: '#fff' }}>{Ih(c.ic, { size: 18 })}</span>
              <span className="amr-row__lbl">{c.l}<span style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--muted)', marginTop: 2 }}>{c.v}</span></span>
              {Ih('ChevronRight', { size: 18, className: 'amr-row__chev' })}
            </button>
          ))}
        </div>

        <div className="sec"><div className="sec-head"><h2>Visit us · open 24/7</h2></div></div>
        <div className="foot-card" style={{ marginTop: 0 }}>
          <img src="/assets/logos/amer.webp" alt="AMER 24/7" />
          <div className="fc-tag">We are open 24 hours, all days.</div>
          <div className="fc-rows">
            <div className="fc-row">{Ih('MapPin', { size: 16 })}<span>17 A Street – Al Khabaisi, Deira – Dubai, UAE. P.O. Box 81143</span></div>
            <div className="fc-row">{Ih('Mail', { size: 16 })}<span>info@amer247.com</span></div>
            <div className="fc-row">{Ih('Phone', { size: 16 })}<span>+971 4 2300500</span></div>
          </div>
          <div className="foot-socials">
            {['Facebook', 'Instagram', 'Youtube', 'Twitter'].map((s) => <a key={s} onClick={(e) => { e.preventDefault(); toast(s); }}>{Ih(s, { size: 16 })}</a>)}
          </div>
        </div>

        <div className="sec"><div className="sec-head"><h2>Good to know</h2></div></div>
        <div className="px" style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {FAQS.map((f, i) => (
            <div className={'amr-card faq-item' + (open === i ? ' open' : '')} key={i} style={{ borderRadius: 'var(--r-md)' }}>
              <button className="faq-q" onClick={() => { hapticH(); setOpen(open === i ? -1 : i); }}>
                <span>{f.q}</span>{Ih('ChevronDown', { size: 17, className: 'faq-chev' })}
              </button>
              <div className="faq-a"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   ACCOUNT tab (light)
   ============================================================ */
function AccountScreen({ userName, onLogin, onSignOut, onApply, onOpenView, toast }) {
  const signedIn = userName && userName !== 'Guest';
  const menu = [
    { ic: 'User', l: 'Personal information', sub: 'Your profile & contact details', view: 'personal' },
    { ic: 'IdCard', l: 'Documents', sub: 'Passport, Emirates ID & more', view: 'documents' },
    { ic: 'FileText', l: 'My applications', sub: 'Track everything you\u2019ve applied for', view: 'applications' },
    { ic: 'CreditCard', l: 'Payment methods', sub: 'Saved cards & billing', view: 'payments' },
    { ic: 'Bell', l: 'Notifications', sub: 'Updates & alerts', view: 'notifications' },
  ];
  return (
    <div className="scr fade">
      <div className="acct-head">
        <div className="acct-avatar">{signedIn ? userName[0].toUpperCase() : 'G'}</div>
        <h2>{signedIn ? userName : 'Guest'}</h2>
        {signedIn
          ? <div className="acct-verif">{Ih('ShieldCheck', { size: 13 })} Verified · UAE PASS</div>
          : <button className="acct-verif" onClick={() => { hapticH(); onLogin(); }}>{Ih('ShieldCheck', { size: 13 })} Sign in to track applications</button>}
      </div>
      <div className="scr-body" style={{ marginTop: -20 }}>
        <div className="menu">
          {menu.map((m) => (
            <button className="amr-row" key={m.l} onClick={() => { hapticH(); signedIn ? onOpenView(m.view) : onLogin(); }}>
              <span className="amr-row__ico">{Ih(m.ic, { size: 18 })}</span>
              <span className="amr-row__lbl">{m.l}<span style={{ display: 'block', fontSize: 11.5, fontWeight: 500, color: 'var(--muted)', marginTop: 2 }}>{m.sub}</span></span>
              {Ih('ChevronRight', { size: 18, className: 'amr-row__chev' })}
            </button>
          ))}
          {signedIn ? (
            <React.Fragment>
              <button className="amr-btn amr-btn--primary amr-btn--block" style={{ marginTop: 4, height: 52 }} onClick={() => { hapticH(); onApply(); }}>{Ih('MousePointerClick', { size: 17 })} Start application</button>
              <button className="sign-out" onClick={() => { hapticH(); onSignOut(); }}>{Ih('LogOut', { size: 17 })} Sign out</button>
            </React.Fragment>
          ) : (
            <React.Fragment>
              <button className="amr-btn amr-btn--primary amr-btn--block" style={{ marginTop: 4, height: 52 }} onClick={() => { hapticH(); onApply(); }}>{Ih('MousePointerClick', { size: 17 })} Start application</button>
              <button className="amr-btn amr-btn--ghost amr-btn--block" onClick={() => { hapticH(); onLogin(); }}>Sign in or register</button>
            </React.Fragment>
          )}
        </div>
      </div>
    </div>
  );
}

export { HubScreen, ServicesScreen, SupportScreen, AccountScreen };
