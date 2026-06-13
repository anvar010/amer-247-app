'use client';
import React, { useState, useRef } from 'react';
import { I as If, money as moneyF, haptic as hapticF } from './helpers';
import { AMER as CATf } from './catalog';
import { AmerUI as DSf } from './ui';
const useStateForm = useState;
const useRefForm = useRef;

const APPTYPES = [
  { value: 'Normal 24hrs', label: 'Normal' },
  { value: 'VIP 06 Hours', label: 'VIP' },
  { value: 'VVIP 02 Hours', label: 'VVIP' },
];
const APPTYPE_HINT = { 'Normal 24hrs': '24-hour processing', 'VIP 06 Hours': '06-hour processing', 'VVIP 02 Hours': '02-hour processing' };

function computeFee(item, v) {
  if (!item) return null;
  if (item.price != null) return item.price;
  if (item.inside != null || item.outside != null) {
    if (v.location === 'outside' && item.outside != null) return item.outside;
    if (item.inside != null) return item.inside;
    return item.outside;
  }
  if (item.tiers) {
    const idx = APPTYPES.findIndex((a) => a.value === v.apptype);
    if (item.tiers.length === 3 && idx >= 0) return item.tiers[idx].price;
    return item.tiers[0].price;
  }
  return null;
}

/* ============================================================
   FORM SCREEN — renders form A/B/C/D for the picked service
   ============================================================ */
function FormScreen({ pick, onClose, onSubmit, toast }) {
  const { hub, item } = pick;
  const form = CATf.forms[hub.formType];
  const [v, setV] = useStateForm({ priority: 'Normal', location: 'inside', apptype: 'Normal 24hrs', emirates: 'Dubai' });
  const [docs, setDocs] = useStateForm({});
  const ref = useRefForm('AMR-' + Math.floor(40000 + Math.random() * 9999));
  const set = (k, val) => setV((s) => ({ ...s, [k]: val }));
  const toggleDoc = (k) => { hapticF(); setDocs((s) => ({ ...s, [k]: !s[k] })); };

  const fee = computeFee(item, v);
  const onlyOutside = item && item.inside == null && item.outside != null;
  const onlyInside = item && item.outside == null && item.inside != null;

  // validation
  const textOk = form.fields.filter((f) => (f.kind === 'text' || f.kind === 'email') && f.req).every((f) => (v[f.k] || '').trim().length > 1);
  const phoneOk = !form.fields.some((f) => f.kind === 'phone') || (v.phone || '').replace(/\D/g, '').length >= 7;
  const uploadsOk = form.fields.filter((f) => (f.kind === 'upload' || f.kind === 'uploadOne')).every((f) => f.req === false ? true : !!docs[f.k]);
  const canSubmit = textOk && phoneOk && uploadsOk;

  const submit = () => {
    if (!canSubmit) { toast('Please complete the required fields'); return; }
    hapticF();
    onSubmit({ pick, ref: ref.current, fee, location: v.location });
  };

  const iconFor = { applicant: 'User', sponsor: 'Users', email: 'Mail', address: 'MapPin' };

  const renderField = (f) => {
    switch (f.kind) {
      case 'text':
      case 'email':
        return (
          <DSf.Input key={f.k} label={f.label} required={f.req}
            as={f.k === 'address' ? 'textarea' : 'input'}
            type={f.kind === 'email' ? 'email' : 'text'}
            icon={iconFor[f.k] && f.k !== 'address' ? If(iconFor[f.k], { size: 18, className: 'lead' }) : null}
            placeholder={f.ph || ''} value={v[f.k] || ''} onChange={(e) => set(f.k, e.target.value)} />
        );
      case 'phone':
        return (
          <div className="amr-field" key={f.k}>
            <label>{f.label}{f.req && <span className="req"> *</span>}</label>
            <div className="phone-row">
              <span className="phone-code"><img src="https://flagcdn.com/w80/ae.png" alt="UAE" /> +971</span>
              <div className="amr-iw" style={{ flex: 1 }}>
                <input className="amr-input" type="tel" inputMode="tel" placeholder="50 000 0000" value={v.phone || ''} onChange={(e) => set('phone', e.target.value)} />
              </div>
            </div>
          </div>
        );
      case 'priority':
        return (
          <div className="amr-field" key={f.k}>
            <label>{f.label}</label>
            <DSf.SegmentedControl options={[{ value: 'Normal', label: 'Normal' }, { value: 'Urgent', label: 'Urgent' }]} value={v.priority} onChange={(val) => { hapticF(); set('priority', val); }} />
          </div>
        );
      case 'location':
        return (
          <div className="amr-field" key={f.k}>
            <label>{f.label}</label>
            <DSf.SegmentedControl size="lg" options={[{ value: 'inside', label: "Inside UAE" }, { value: 'outside', label: 'Outside UAE' }]} value={v.location} onChange={(val) => { hapticF(); set('location', val); }} />
          </div>
        );
      case 'apptype':
        return (
          <div className="amr-field" key={f.k}>
            <label>{f.label}</label>
            <DSf.SegmentedControl options={APPTYPES} value={v.apptype} onChange={(val) => { hapticF(); set('apptype', val); }} />
            <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 7 }}>{APPTYPE_HINT[v.apptype]}</div>
          </div>
        );
      case 'emirates':
        return (
          <DSf.Input key={f.k} label={f.label} as="select" value={v.emirates} onChange={(e) => set('emirates', e.target.value)}>
            {['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman'].map((em) => <option key={em} value={em}>{em}</option>)}
          </DSf.Input>
        );
      case 'upload':
      case 'uploadOne':
        return (
          <div className="amr-field" key={f.k} style={{ marginBottom: 0 }}>
            {f.kind === 'upload' && <label>{f.label}{f.req !== false && <span className="req"> *</span>}</label>}
            <button className={'upload ' + (docs[f.k] ? 'on' : '')} onClick={() => toggleDoc(f.k)}>
              <span className="up-ico">{docs[f.k] ? If('Check', { size: 20 }) : If('Upload', { size: 20 })}</span>
              <span className="up-txt"><b>{f.kind === 'uploadOne' ? f.label : 'Attach files'}</b><span>{docs[f.k] ? 'Attached · tap to remove' : (f.req === false ? 'Optional' : 'Required · tap to attach')}</span></span>
              <span className="up-act">{docs[f.k] ? '✓' : '+'}</span>
            </button>
          </div>
        );
      case 'textarea':
        return <DSf.Input key={f.k} label={f.label} as="textarea" placeholder={f.ph || ''} value={v[f.k] || ''} onChange={(e) => set(f.k, e.target.value)} />;
      default:
        return null;
    }
  };

  // group consecutive uploadOne fields under one heading (Form C)
  const hasUploadOne = form.fields.some((f) => f.kind === 'uploadOne');

  return (
    <div className="form-scr fade">
      <div className="form-top">
        <div className="form-nav">
          <button className="form-x" onClick={() => { hapticF(); onClose(); }}>{If('X', { size: 18 })}</button>
          <span className="form-title">New application</span>
          <span className="form-tag">Form {hub.formType}</span>
        </div>
      </div>

      <div className="form-body">
        <div className="form-svc">
          <span className="fs-ico">{If(hub.icon, { size: 20 })}</span>
          <div className="fs-body">
            <div className="fs-k">{hub.title}</div>
            <div className="fs-name">{item.name}</div>
            <div className="fs-fee">
              {fee != null
                ? <span>Government + service fee · <b>{moneyF(fee)} AED</b>{(item.inside != null && item.outside != null) ? ' (' + (v.location === 'outside' ? 'outside' : 'inside') + ' UAE)' : ''}</span>
                : <span>{item.note || 'Fee quoted after review'}</span>}
            </div>
          </div>
        </div>

        <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--ink)', margin: '4px 0 4px' }}>{form.title}</div>
        <p style={{ fontSize: 12.5, color: 'var(--muted)', margin: '0 0 18px', lineHeight: 1.5 }}>{form.desc}</p>

        {form.fields.filter((f) => f.kind !== 'uploadOne').map(renderField)}

        {hasUploadOne && (
          <div style={{ marginTop: 4 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink)', marginBottom: 9 }}>Upload required documents <span className="req">*</span></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {form.fields.filter((f) => f.kind === 'uploadOne').map(renderField)}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 14, fontSize: 11.5, color: 'var(--muted)' }}>
          {If('Lock', { size: 13 })} Your data is encrypted &amp; processed under UAE data-protection law.
        </div>
      </div>

      <div className="form-foot">
        <DSf.Button variant="gold" block disabled={!canSubmit} iconRight={If('ArrowRight', { size: 17 })} onClick={submit}>
          Submit application
        </DSf.Button>
      </div>
    </div>
  );
}

/* ============================================================
   SUCCESS
   ============================================================ */
function DoneScreen({ result, onHome }) {
  return (
    <div className="form-done fade">
      <div className="done-burst"><span className="done-check">{If('Check', { size: 40 })}</span></div>
      <h1>Application submitted</h1>
      <p>Your <b>{result.pick.item.name}</b> application is in. We'll review it and email you next steps — 24/7.</p>
      <div className="done-id"><span>Reference</span><b>{result.ref}</b></div>
      <div className="done-eta">{If('Clock', { size: 15 })} Estimated processing: <b style={{ marginLeft: 4 }}>2–4 days</b></div>
      <div className="done-cta">
        <DSf.Button variant="primary" block iconRight={If('ArrowRight', { size: 17 })} onClick={onHome}>Track application</DSf.Button>
        <DSf.Button variant="light" block onClick={onHome}>Back to home</DSf.Button>
      </div>
    </div>
  );
}

export { FormScreen, DoneScreen };
