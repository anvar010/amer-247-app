'use client';
import React, { useState } from 'react';
import { I, haptic } from './helpers';

/* ---------- shared mock data ---------- */
const STEPS = [
  { k: 'Submitted', icon: 'Check' },
  { k: 'Under Review', icon: 'FileText' },
  { k: 'Medical Test', icon: 'Stethoscope' },
  { k: 'Approved', icon: 'ShieldCheck' },
];
const APPLICATIONS = [
  { id: 'AMR-48213', kind: 'Golden Visa · 10-Year', icon: 'Gem', status: 'In review', tone: 'review', date: 'Mar 02, 2026', step: 1, eta: '3–5 days', fee: 4250, times: ['Mar 02 · 09:14', 'In progress', 'Awaiting', 'Pending'] },
  { id: 'AMR-47980', kind: 'Medical Fitness Test', icon: 'Stethoscope', status: 'Scheduled', tone: 'review', date: 'Feb 24, 2026', step: 2, eta: 'Appt. Mar 04', fee: 320, times: ['Feb 24 · 10:02', 'Feb 26 · 14:20', 'Mar 04 · 11:30', 'Pending'] },
  { id: 'AMR-47120', kind: 'Emirates ID · Renewal', icon: 'IdCard', status: 'Approved', tone: 'done', date: 'Feb 09, 2026', step: 3, eta: 'Ready for pickup', fee: 370, times: ['Feb 09 · 08:40', 'Feb 11 · 12:00', 'Feb 12 · 16:10', 'Feb 14 · 09:30'] },
];

/* ---------- detail screen header ---------- */
function DHead({ title, sub, onBack }) {
  return (
    <div className="dhead">
      <button className="dh-back" onClick={() => { haptic(); onBack(); }}>{I('ArrowLeft', { size: 18 })}</button>
      <div>
        <div className="dh-title">{title}</div>
        {sub && <div className="dh-sub">{sub}</div>}
      </div>
    </div>
  );
}

/* ---------- timeline rail (reused) ---------- */
function Rail({ step }) {
  return (
    <div className="tk-rail" style={{ padding: '4px 20px 14px' }}>
      {STEPS.map((s, i) => (
        <div className={'tk-node ' + (i < step ? 'done ' : '') + (i === step ? 'now' : '')} key={i}>
          <span className="tk-dot">{I(s.icon, { size: 13 })}</span>
          {i < STEPS.length - 1 && <span className="tk-line" />}
        </div>
      ))}
    </div>
  );
}

/* ============================================================
   TRACK — live status of every application
   ============================================================ */
function TrackScreen({ onBack, userName, onLogin, onApply, toast }) {
  const signedIn = userName && userName !== 'Guest';
  if (!signedIn) {
    return (
      <div className="dscreen fade">
        <DHead title="Track applications" onBack={onBack} />
        <div className="dbody">
          <div className="empty-state">
            <div className="es-ico">{I('FileText', { size: 26 })}</div>
            <h3>Sign in to track</h3>
            <p>Your applications and their live status appear here once you sign in.</p>
            <button className="amr-btn amr-btn--primary amr-btn--block" style={{ height: 52, marginTop: 18 }} onClick={() => { haptic(); onLogin(); }}>Sign in or register {I('ArrowRight', { size: 17 })}</button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="dscreen fade">
      <DHead title="Track applications" sub={APPLICATIONS.length + ' active applications'} onBack={onBack} />
      <div className="dbody">
        <TrackList toast={toast} />
        <div className="px" style={{ marginTop: 16 }}>
          <button className="amr-btn amr-btn--primary amr-btn--block" style={{ height: 52 }} onClick={() => { haptic(); onApply(); }}>{I('MousePointerClick', { size: 17 })} Start a new application</button>
        </div>
      </div>
    </div>
  );
}

function TrackList({ toast }) {
  const [openId, setOpenId] = useState(APPLICATIONS[0].id);
  return (
    <div className="track-list">
      {APPLICATIONS.map((a) => {
        const open = openId === a.id;
        return (
          <div className={'track-card ' + (open ? 'open' : '')} key={a.id}>
            <button className="tk-head" onClick={() => { haptic(); setOpenId(open ? null : a.id); }}>
              <div className="tk-badge">{I(a.icon, { size: 18 })}</div>
              <div className="tk-head-txt">
                <span className="tk-kind">{a.kind}</span>
                <span className="tk-id">Application #{a.id}</span>
              </div>
              <span className={'tk-status ' + (a.tone === 'done' ? 'ok' : '')}>{a.status}</span>
              {I('ChevronDown', { size: 18, className: 'tk-chev' })}
            </button>
            <Rail step={a.step} />
            <div className="tk-detail">
              {STEPS.map((s, i) => (
                <div className={'tk-row ' + (i === a.step ? 'now ' : '') + (i < a.step ? 'done' : '')} key={i}>
                  <span className="tk-row-k">{s.k}</span>
                  <span className="tk-row-t">{a.times[i]}</span>
                </div>
              ))}
              <div className="tk-eta">{I('Clock', { size: 14 })} {a.tone === 'done' ? a.eta : <React.Fragment>Estimated completion in <b>{a.eta}</b></React.Fragment>}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================
   BOOK — appointment booking
   ============================================================ */
function BookScreen({ onBack, onApply, toast }) {
  const SERVICES = [
    { id: 'golden', l: 'Golden Visa consultation', icon: 'Gem', d: 'In-person eligibility review' },
    { id: 'medical', l: 'Medical fitness test', icon: 'Stethoscope', d: 'On-site at our centre' },
    { id: 'eid', l: 'Emirates ID biometrics', icon: 'IdCard', d: 'Fingerprints & photo' },
    { id: 'general', l: 'General enquiry', icon: 'Headset', d: 'Speak to a consultant' },
  ];
  const DAYS = [
    { d: 'Today', n: '13', m: 'Jun' },
    { d: 'Sat', n: '14', m: 'Jun' },
    { d: 'Sun', n: '15', m: 'Jun' },
    { d: 'Mon', n: '16', m: 'Jun' },
    { d: 'Tue', n: '17', m: 'Jun' },
  ];
  const SLOTS = ['09:00', '11:30', '14:00', '16:30', '19:00', '22:00'];
  const [svc, setSvc] = useState('golden');
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState('11:30');

  return (
    <div className="dscreen fade">
      <DHead title="Book an appointment" sub="Visit the only 24/7 centre" onBack={onBack} />
      <div className="dbody">
        <div className="sec" style={{ paddingTop: 8 }}><div className="sec-head"><h2>Service</h2></div></div>
        <div className="book-svcs">
          {SERVICES.map((s) => (
            <button key={s.id} className={'book-svc ' + (svc === s.id ? 'on' : '')} onClick={() => { haptic(); setSvc(s.id); }}>
              <span className="book-svc__ico">{I(s.icon, { size: 19 })}</span>
              <span className="book-svc__txt"><b>{s.l}</b><span>{s.d}</span></span>
              <span className="book-svc__check">{svc === s.id && I('Check', { size: 15 })}</span>
            </button>
          ))}
        </div>

        <div className="book-branch px">
          <span className="bb-ico">{I('MapPin', { size: 17 })}</span>
          <div className="bb-body">
            <b>AMER 24/7 · Al Khabaisi, Deira</b>
            <span>17 A Street, Dubai · Open 24 hours</span>
          </div>
        </div>

        <div className="sec"><div className="sec-head"><h2>Date</h2></div></div>
        <div className="book-days">
          {DAYS.map((d, i) => (
            <button key={i} className={'book-day ' + (day === i ? 'on' : '')} onClick={() => { haptic(); setDay(i); }}>
              <span className="bd-d">{d.d}</span>
              <span className="bd-n">{d.n}</span>
              <span className="bd-m">{d.m}</span>
            </button>
          ))}
        </div>

        <div className="sec"><div className="sec-head"><h2>Time slot</h2></div></div>
        <div className="book-slots px">
          {SLOTS.map((t) => (
            <button key={t} className={'book-slot ' + (slot === t ? 'on' : '')} onClick={() => { haptic(); setSlot(t); }}>{t}</button>
          ))}
        </div>

        <div className="px" style={{ marginTop: 22 }}>
          <button className="amr-btn amr-btn--primary amr-btn--block" style={{ height: 54 }} onClick={() => { haptic(); toast('Appointment booked · ' + DAYS[day].d + ' ' + slot); setTimeout(onBack, 700); }}>
            {I('CalendarCheck', { size: 18 })} Confirm booking
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   ACCOUNT DETAIL — applications / personal / payments / notifications
   ============================================================ */
function MyApplications({ toast }) {
  return <TrackList toast={toast} />;
}

function PersonalInfo({ userName, toast }) {
  const baseName = userName && userName !== 'Guest' ? userName : 'Ahmed Al Mansoori';
  const FIELDS = [
    { key: 'name', l: 'Full name', type: 'text' },
    { key: 'eid', l: 'Emirates ID', type: 'text' },
    { key: 'nat', l: 'Nationality', type: 'text' },
    { key: 'dob', l: 'Date of birth', type: 'text' },
    { key: 'mobile', l: 'Mobile', type: 'tel' },
    { key: 'email', l: 'Email', type: 'email' },
    { key: 'address', l: 'Address', type: 'text' },
  ];
  const initial = {
    name: baseName, eid: '784-1990-1234567-8', nat: 'United Arab Emirates',
    dob: '14 Mar 1990', mobile: '+971 50 123 4567', email: 'ahmed.m@example.com',
    address: 'Al Wasl Road, Jumeirah 1, Dubai',
  };
  const [vals, setVals] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [editing, setEditing] = useState(false);

  const startEdit = () => { haptic(); setDraft(vals); setEditing(true); };
  const cancel = () => { haptic(); setDraft(vals); setEditing(false); };
  const save = (e) => { e.preventDefault(); haptic(); setVals(draft); setEditing(false); toast && toast('Profile updated'); };
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }));

  return (
    <div className="px">
      <div className="info-prof">
        <div className="info-avatar">{(vals.name || 'A')[0].toUpperCase()}</div>
        <div>
          <b>{vals.name}</b>
          <span className="info-verif">{I('ShieldCheck', { size: 13 })} Verified · UAE PASS</span>
        </div>
      </div>

      {editing ? (
        <form onSubmit={save} style={{ marginTop: 14 }}>
          {FIELDS.map((f) => (
            <div className="amr-field" key={f.key}>
              <label>{f.l}</label>
              <div className="amr-iw">
                <input className="amr-input" type={f.type} value={draft[f.key]} onChange={(e) => set(f.key, e.target.value)} required />
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            <button type="button" className="amr-btn amr-btn--ghost" style={{ flex: 1 }} onClick={cancel}>Cancel</button>
            <button type="submit" className="amr-btn amr-btn--primary" style={{ flex: 2 }}>{I('Check', { size: 16 })} Save changes</button>
          </div>
        </form>
      ) : (
        <React.Fragment>
          <div className="review" style={{ marginTop: 14 }}>
            {FIELDS.map((f) => (
              <div className="rv-row" key={f.key}>
                <span>{f.l}</span>
                <b>{vals[f.key]}</b>
              </div>
            ))}
          </div>
          <button className="amr-btn amr-btn--ghost amr-btn--block" style={{ marginTop: 14 }} onClick={startEdit}>{I('User', { size: 16 })} Edit profile</button>
        </React.Fragment>
      )}
    </div>
  );
}

/* ---------- Documents ---------- */
function DocumentsScreen({ toast }) {
  const [docs, setDocs] = useState([
    { id: 1, ic: 'Plane', name: 'Passport', file: 'passport_scan.pdf', size: '1.8 MB', status: 'Verified' },
    { id: 2, ic: 'IdCard', name: 'Emirates ID', file: 'emirates_id.pdf', size: '0.9 MB', status: 'Verified' },
    { id: 3, ic: 'User', name: 'Photograph', file: 'photo.jpg', size: '0.4 MB', status: 'Verified' },
    { id: 4, ic: 'Stethoscope', name: 'Medical report', file: 'medical_fitness.pdf', size: '1.2 MB', status: 'Pending' },
  ]);
  const POOL = [
    { ic: 'FileText', name: 'Tenancy contract', file: 'ejari_contract.pdf', size: '2.1 MB' },
    { ic: 'Stamp', name: 'Entry permit', file: 'entry_permit.pdf', size: '0.7 MB' },
    { ic: 'FileText', name: 'Bank statement', file: 'statement_q1.pdf', size: '1.5 MB' },
  ];
  const add = () => {
    haptic();
    const next = POOL[docs.length % POOL.length];
    setDocs((d) => [...d, { ...next, id: Date.now(), status: 'Uploaded' }]);
    toast && toast('Document uploaded');
  };
  const remove = (id) => { haptic(); setDocs((d) => d.filter((x) => x.id !== id)); toast && toast('Document removed'); };
  const toneFor = (s) => (s === 'Verified' ? 'ok' : s === 'Pending' ? 'pending' : 'new');
  return (
    <div className="px">
      <div className="doc-list">
        {docs.map((d) => (
          <div className="doc-row" key={d.id}>
            <span className="doc-ico">{I(d.ic, { size: 19 })}</span>
            <div className="doc-body">
              <b>{d.name}</b>
              <span>{d.file} · {d.size}</span>
            </div>
            <span className={'doc-status ' + toneFor(d.status)}>{d.status === 'Verified' && I('Check', { size: 11 })} {d.status}</span>
            <button className="doc-remove" onClick={() => remove(d.id)} aria-label="Remove">{I('X', { size: 15 })}</button>
          </div>
        ))}
        {!docs.length && <div className="empty-note">No documents uploaded yet.</div>}
      </div>
      <button className="pm-add" onClick={add}>{I('Upload', { size: 18 })} Upload document</button>
      <div className="pm-note">{I('ShieldCheck', { size: 13 })} Documents are stored securely and shared only with the relevant authority.</div>
    </div>
  );
}

function PaymentMethods({ toast }) {
  const [cards, setCards] = useState([
    { id: 1, brand: 'Visa', last4: '4291', exp: '08/27', tone: 'visa' },
    { id: 2, brand: 'Mastercard', last4: '7733', exp: '11/26', tone: 'mc' },
  ]);
  const addCard = () => {
    haptic();
    const pool = [
      { brand: 'Visa', last4: '1180', exp: '03/29', tone: 'visa' },
      { brand: 'Mastercard', last4: '9042', exp: '06/28', tone: 'mc' },
      { brand: 'Visa', last4: '6657', exp: '12/27', tone: 'visa' },
    ];
    const next = pool[cards.length % pool.length];
    setCards((c) => [...c, { ...next, id: Date.now() }]);
    toast('Card added');
  };
  const remove = (id) => { haptic(); setCards((c) => c.filter((x) => x.id !== id)); toast('Card removed'); };
  return (
    <div className="px">
      <div className="pm-list">
        {cards.map((c) => (
          <div className={'pm-card ' + c.tone} key={c.id}>
            <div className="pm-top">
              <span className="pm-brand">{c.brand}</span>
              <button className="pm-remove" onClick={() => remove(c.id)} aria-label="Remove">{I('X', { size: 15 })}</button>
            </div>
            <div className="pm-num">•••• •••• •••• {c.last4}</div>
            <div className="pm-exp">Expires {c.exp}</div>
          </div>
        ))}
        {!cards.length && <div className="empty-note">No payment methods saved.</div>}
      </div>
      <button className="pm-add" onClick={addCard}>{I('CreditCard', { size: 18 })} Add payment method</button>
      <div className="pm-note">{I('Lock', { size: 13 })} We accept Visa &amp; Mastercard. Payments are secured and processed in AED.</div>
    </div>
  );
}

function Notifications() {
  const [items, setItems] = useState([
    { id: 1, ic: 'ShieldCheck', tone: 'ok', t: 'Emirates ID approved', b: 'Your renewal #AMR-47120 is ready for pickup.', time: '2h ago', unread: true },
    { id: 2, ic: 'Stethoscope', tone: 'primary', t: 'Medical appointment confirmed', b: 'Mar 04, 11:30 · Al Khabaisi centre.', time: 'Yesterday', unread: true },
    { id: 3, ic: 'FileText', tone: 'primary', t: 'Golden Visa under review', b: 'Application #AMR-48213 is being processed.', time: '2 days ago', unread: false },
    { id: 4, ic: 'CreditCard', tone: 'gold', t: 'Payment received', b: 'AED 4,250 for Golden Visa application.', time: 'Mar 02', unread: false },
    { id: 5, ic: 'Sparkles', tone: 'gold', t: 'Welcome to AMER 24/7', b: 'Government services, around the clock.', time: 'Feb 28', unread: false },
  ]);
  const markAll = () => { haptic(); setItems((x) => x.map((n) => ({ ...n, unread: false }))); };
  return (
    <div>
      <div className="px" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 4 }}>
        <button className="notif-markall" onClick={markAll}>{I('Check', { size: 14 })} Mark all read</button>
      </div>
      <div className="notif-list">
        {items.map((n) => (
          <div className={'notif-row ' + (n.unread ? 'unread' : '')} key={n.id}>
            <span className={'notif-ico ' + n.tone}>{I(n.ic, { size: 17 })}</span>
            <div className="notif-body">
              <b>{n.t}</b>
              <span>{n.b}</span>
              <span className="notif-time">{n.time}</span>
            </div>
            {n.unread && <span className="notif-dot" />}
          </div>
        ))}
      </div>
    </div>
  );
}

const VIEW_META = {
  applications: { title: 'My applications', sub: '3 applications' },
  personal: { title: 'Personal information', sub: 'Profile & contact details' },
  documents: { title: 'Documents', sub: 'Your uploaded files' },
  payments: { title: 'Payment methods', sub: 'Saved cards' },
  notifications: { title: 'Notifications', sub: 'Updates & alerts' },
};

function AccountDetail({ view, userName, onBack, onApply, toast }) {
  const meta = VIEW_META[view] || { title: 'Account' };
  return (
    <div className="dscreen fade">
      <DHead title={meta.title} sub={meta.sub} onBack={onBack} />
      <div className="dbody">
        {view === 'applications' && <MyApplications toast={toast} />}
        {view === 'personal' && <PersonalInfo userName={userName} toast={toast} />}
        {view === 'documents' && <DocumentsScreen toast={toast} />}
        {view === 'payments' && <PaymentMethods toast={toast} />}
        {view === 'notifications' && <Notifications />}
      </div>
    </div>
  );
}

export { TrackScreen, BookScreen, AccountDetail };
