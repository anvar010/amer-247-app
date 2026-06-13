'use client';
import React, { useState, useRef } from 'react';
import { I, haptic } from './helpers';

function LoginScreen({ onBack, onDone, toast }) {
  const [tab, setTab] = useState('signin');     // signin | register
  const [method, setMethod] = useState('phone'); // phone | email
  const [stage, setStage] = useState('form');    // form | otp
  const [showPw, setShowPw] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  const finish = (nm) => onDone(nm || name || 'Ahmed Al Mansoori');

  const submit = (e) => {
    e.preventDefault();
    haptic();
    if (method === 'phone') { setStage('otp'); setTimeout(() => otpRefs[0].current && otpRefs[0].current.focus(), 60); }
    else { toast(tab === 'signin' ? 'Signed in successfully' : 'Account created'); setTimeout(() => finish(), 850); }
  };
  const onOtp = (i, v) => { if (!/^\d?$/.test(v)) return; const n = otp.slice(); n[i] = v; setOtp(n); if (v && i < 3) otpRefs[i + 1].current && otpRefs[i + 1].current.focus(); };
  const onOtpKey = (i, e) => { if (e.key === 'Backspace' && !otp[i] && i > 0) otpRefs[i - 1].current && otpRefs[i - 1].current.focus(); };
  const verify = (e) => { e.preventDefault(); haptic(); toast('Verified — welcome back'); setTimeout(() => finish(), 850); };

  const title = stage === 'otp' ? 'Verify your number' : tab === 'signin' ? 'Welcome back' : 'Create account';
  const sub = stage === 'otp' ? 'Enter the 4-digit code we sent' : tab === 'signin' ? 'Sign in to manage your applications' : 'Join AMER 24/7 to apply & track online';

  return (
    <div className="login fade">
      <div className="login-hero">
        <div className="lh-bg" />
        <div className="lh-top">
          <button className="lh-back" onClick={() => { haptic(); onBack(); }}>{I('ArrowLeft', { size: 18 })}</button>
          <button className="lh-skip" onClick={() => { haptic(); finish('Guest'); }}>Skip</button>
        </div>
        <div className="lh-brand">
          <img src="/assets/logos/amer.webp" alt="AMER 24/7" />
          <h1>Government services,<br /><span className="gold">around the clock.</span></h1>
          <p>One secure account for visa, residency &amp; Emirates ID applications.</p>
        </div>
      </div>

      <div className="login-sheet">
        <div className="ls-grip" />
        <h2>{title}</h2>
        <p className="ls-sub">{sub}</p>

        {stage === 'form' ? (
          <React.Fragment>
            <div className="amr-seg" style={{ marginBottom: 20 }}>
              <button className={tab === 'signin' ? 'on' : ''} onClick={() => { haptic(); setTab('signin'); }}>Sign In</button>
              <button className={tab === 'register' ? 'on' : ''} onClick={() => { haptic(); setTab('register'); }}>Register</button>
            </div>

            <form onSubmit={submit}>
              {tab === 'register' && (
                <div className="amr-field">
                  <label>Full name</label>
                  <div className="amr-iw">{I('User', { size: 18, className: 'lead' })}<input className="amr-input has-icon" type="text" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} required /></div>
                </div>
              )}

              <div className="amr-seg" style={{ marginBottom: 16 }}>
                <button type="button" className={method === 'phone' ? 'on' : ''} onClick={() => { haptic(); setMethod('phone'); }}>Phone</button>
                <button type="button" className={method === 'email' ? 'on' : ''} onClick={() => { haptic(); setMethod('email'); }}>Email</button>
              </div>

              {method === 'phone' ? (
                <div className="amr-field">
                  <label>Mobile number</label>
                  <div className="phone-row">
                    <span className="phone-code"><img src="https://flagcdn.com/w80/ae.png" alt="UAE" /> +971</span>
                    <div className="amr-iw" style={{ flex: 1 }}><input className="amr-input" type="tel" inputMode="tel" placeholder="50 000 0000" value={phone} onChange={(e) => setPhone(e.target.value)} required /></div>
                  </div>
                </div>
              ) : (
                <React.Fragment>
                  <div className="amr-field">
                    <label>Email address</label>
                    <div className="amr-iw">{I('Mail', { size: 18, className: 'lead' })}<input className="amr-input has-icon" type="email" placeholder="you@example.com" required /></div>
                  </div>
                  <div className="amr-field">
                    <label>Password</label>
                    <div className="amr-iw">
                      {I('Lock', { size: 18, className: 'lead' })}
                      <input className="amr-input has-icon" type={showPw ? 'text' : 'password'} placeholder="••••••••" required />
                      <button type="button" className="eye" onClick={() => setShowPw(!showPw)}>{showPw ? I('EyeOff', { size: 18 }) : I('Eye', { size: 18 })}</button>
                    </div>
                  </div>
                </React.Fragment>
              )}

              {tab === 'signin' && method === 'email' && (
                <div className="row-between">
                  <label className="check"><input type="checkbox" /><span className="box">{I('Check', { size: 13 })}</span> Remember me</label>
                  <a className="link-gold" href="#" onClick={(e) => e.preventDefault()}>Forgot?</a>
                </div>
              )}
              {(method === 'phone' || tab === 'register') && <div style={{ height: 6 }} />}

              <button type="submit" className="amr-btn amr-btn--primary amr-btn--block" style={{ height: 54 }}>
                {method === 'phone' ? 'Send OTP' : tab === 'signin' ? 'Sign In' : 'Create Account'} {I('ArrowRight', { size: 18 })}
              </button>
            </form>

            <div className="divider-or">or continue with</div>

            <button className="uae-pass" onClick={() => toast('Redirecting to UAE PASS…')}>
              {I('Fingerprint', { size: 20 })}<span className="up">UAE <b>PASS</b></span>
            </button>
            <div className="oauth-row">
              <button className="oauth" onClick={() => toast('Google sign-in (demo)')}>
                <svg width="17" height="17" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35 24 35c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.5 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.5 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-2.6-11.3-7l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.1 5.5l6.2 5.2C39.9 36.7 44 31 44 24c0-1.3-.1-2.3-.4-3.5z"/></svg>
                Google
              </button>
              <button className="oauth" onClick={() => toast('Apple sign-in (demo)')}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#000"><path d="M16.4 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.8zM14.2 5.9c.6-.8 1-1.9.9-3-.9.1-2 .6-2.7 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2-.5 2.7-1.3z"/></svg>
                Apple
              </button>
            </div>

            <p className="login-foot">
              {tab === 'signin' ? "Don't have an account? " : 'Already have an account? '}
              <a href="#" onClick={(e) => { e.preventDefault(); setTab(tab === 'signin' ? 'register' : 'signin'); }}>{tab === 'signin' ? 'Register' : 'Sign in'}</a>
            </p>
          </React.Fragment>
        ) : (
          <form onSubmit={verify}>
            <p className="otp-note">Sent to <b>+971 {phone || '50 000 0000'}</b></p>
            <div className="otp-row">
              {otp.map((d, i) => (
                <input key={i} ref={otpRefs[i]} className="otp-cell" inputMode="numeric" maxLength={1} value={d} onChange={(e) => onOtp(i, e.target.value)} onKeyDown={(e) => onOtpKey(i, e)} />
              ))}
            </div>
            <button type="submit" className="amr-btn amr-btn--primary amr-btn--block" style={{ height: 54 }}>Verify &amp; Continue {I('ArrowRight', { size: 18 })}</button>
            <p className="login-foot">
              Didn't get a code? <a href="#" onClick={(e) => { e.preventDefault(); toast('Code resent'); }}>Resend</a>{'  ·  '}
              <a href="#" onClick={(e) => { e.preventDefault(); setStage('form'); }}>Change</a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

/* Application tracker (Home → Your activity) */
function ApplicationTracker({ userName, onApply, onLogin }) {
  const [open, setOpen] = useState(false);
  const steps = [
    { k: 'Submitted', t: 'Mar 02 · 09:14', icon: 'Check' },
    { k: 'Under Review', t: 'In progress', icon: 'FileText' },
    { k: 'Medical Test', t: 'Awaiting', icon: 'Stethoscope' },
    { k: 'Approved', t: 'Pending', icon: 'ShieldCheck' },
  ];
  const active = 1;

  if (!userName || userName === 'Guest') {
    return (
      <div className="tracker tracker-empty" onClick={() => { haptic(); (onLogin || onApply)(); }}>
        <div className="tk-spark">{I('MousePointerClick', { size: 20 })}</div>
        <div className="tk-empty-body">
          <h3>Start your first application</h3>
          <p>Sign in to track every step here — live, 24/7.</p>
        </div>
        {I('ArrowRight', { size: 18 })}
      </div>
    );
  }

  return (
    <div className={'tracker ' + (open ? 'open' : '')}>
      <button className="tk-head" onClick={() => { haptic(); setOpen(!open); }}>
        <div className="tk-badge">{I('Gem', { size: 18 })}</div>
        <div className="tk-head-txt">
          <span className="tk-kind">Golden Visa · 10-Year</span>
          <span className="tk-id">Application #AMR-48213</span>
        </div>
        <span className="tk-status">In review</span>
        {I('ChevronDown', { size: 18, className: 'tk-chev' })}
      </button>
      <div className="tk-rail">
        {steps.map((s, i) => (
          <div className={'tk-node ' + (i < active ? 'done ' : '') + (i === active ? 'now' : '')} key={i}>
            <span className="tk-dot">{I(s.icon, { size: 13 })}</span>
            {i < steps.length - 1 && <span className="tk-line" />}
          </div>
        ))}
      </div>
      <div className="tk-detail">
        {steps.map((s, i) => (
          <div className={'tk-row ' + (i === active ? 'now ' : '') + (i < active ? 'done' : '')} key={i}>
            <span className="tk-row-k">{s.k}</span>
            <span className="tk-row-t">{s.t}</span>
          </div>
        ))}
        <div className="tk-eta">{I('Clock', { size: 14 })} Estimated approval in <b>3–5 days</b></div>
      </div>
    </div>
  );
}

export { LoginScreen, ApplicationTracker };
