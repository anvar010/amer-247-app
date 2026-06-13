'use client';
import React, { useState, useRef, useEffect } from 'react';
import { I, haptic } from '../components/helpers';
import { AMER } from '../components/catalog';
import StatusBar from '../components/StatusBar';
import SplashScreen from '../components/SplashScreen';
import HomeScreen from '../components/HomeScreen';
import { LoginScreen } from '../components/login';
import { HubScreen, ServicesScreen, SupportScreen, AccountScreen } from '../components/hub';
import { FormScreen, DoneScreen } from '../components/FormScreen';
import { TrackScreen, BookScreen, AccountDetail } from '../components/account';

function TabBar({ tab, onTab, onApply }) {
  const Item = ({ id, icon, label }) => (
    <button className={'tab ' + (tab === id ? 'on' : '')} onClick={() => onTab(id)}>
      <span className="tab-ico">{I(icon, { size: 22, sw: tab === id ? 2.2 : 1.9 })}</span>
      <span>{label}</span>
    </button>
  );
  return (
    <div className="tabbar">
      <Item id="home" icon="Home" label="Home" />
      <Item id="services" icon="Compass" label="Services" />
      <button className="tab-apply" onClick={onApply}>{I('MousePointerClick', { size: 24 })}</button>
      <Item id="account" icon="User" label="Account" />
      <Item id="support" icon="Headset" label="Support" />
    </div>
  );
}

function App() {
  const scalerRef = useRef(null);
  const screenRef = useRef(null);
  const [screen, setScreen] = useState('splash'); // splash | main | hub | form | done | login
  const [tab, setTab] = useState('home');
  const [userName, setUserName] = useState(null);
  const [hubId, setHubId] = useState(null);
  const [backTo, setBackTo] = useState('home');
  const [acctView, setAcctView] = useState(null);
  const [pick, setPick] = useState(null);
  const [result, setResult] = useState(null);
  const [statusLight, setStatusLight] = useState(true);
  const [toastMsg, setToastMsg] = useState(null);
  const toastTimer = useRef(null);

  const toast = (m) => { setToastMsg(m); if (toastTimer.current) clearTimeout(toastTimer.current); toastTimer.current = setTimeout(() => setToastMsg(null), 2400); };
  const hub = hubId ? AMER.hubs.find((h) => h.id === hubId) : null;

  useEffect(() => {
    const fit = () => {
      const s = Math.min((window.innerHeight - 28) / 844, (window.innerWidth - 20) / 390, 1.12);
      if (scalerRef.current) scalerRef.current.style.transform = 'scale(' + s + ')';
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => { if (screenRef.current) screenRef.current.scrollTop = 0; }, [screen, tab, hubId]);

  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const onScroll = () => {
      if (screen === 'splash') { setStatusLight(true); return; }
      if (screen === 'form' || screen === 'done' || screen === 'track' || screen === 'book' || screen === 'acct') { setStatusLight(false); return; }
      if (screen === 'login') { setStatusLight(el.scrollTop < 250); return; }
      setStatusLight(el.scrollTop < 150);
    };
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [screen, tab, hubId]);

  const openHub = (id) => { setHubId(id); setBackTo(tab); setScreen('hub'); };
  const pickService = (h, g, item) => { setPick({ hub: h, group: g, item: item }); setScreen('form'); };
  const onApply = () => { setScreen('main'); setTab('services'); };
  const onTrack = () => { setBackTo(tab); setScreen('track'); };
  const onBook = () => { setBackTo(tab); setScreen('book'); };
  const onSupport = () => { haptic(); setScreen('main'); setTab('support'); };
  const openAcctView = (v) => { setAcctView(v); setScreen('acct'); };
  const onTab = (id) => { haptic(); setScreen('main'); setTab(id); };
  const onLogin = () => setScreen('login');
  const onExplore = () => { setScreen('main'); setTab('home'); };
  const onDone = (name) => { setUserName(name); setScreen('main'); setTab('home'); toast(name === 'Guest' ? 'Continuing as guest' : 'Welcome, ' + name.split(' ')[0]); };
  const onSignOut = () => { setUserName(null); setScreen('main'); setTab('account'); toast('Signed out'); };

  let body, showTabs = false;
  if (screen === 'splash') {
    body = <SplashScreen scrollerRef={screenRef} onApply={() => { setScreen('main'); setTab('services'); }} onExplore={() => { setScreen('main'); setTab('home'); }} />;
  } else if (screen === 'login') {
    body = <LoginScreen onBack={() => { setScreen('main'); setTab('home'); }} onDone={onDone} toast={toast} />;
  } else if (screen === 'hub' && hub) {
    body = <HubScreen hub={hub} onBack={() => setScreen('main')} onPick={pickService} />;
  } else if (screen === 'track') {
    body = <TrackScreen userName={userName} onBack={() => { setScreen('main'); setTab(backTo); }} onLogin={onLogin} onApply={onApply} toast={toast} />;
  } else if (screen === 'book') {
    body = <BookScreen onBack={() => { setScreen('main'); setTab(backTo); }} onApply={onApply} toast={toast} />;
  } else if (screen === 'acct' && acctView) {
    body = <AccountDetail view={acctView} userName={userName} onBack={() => { setScreen('main'); setTab('account'); }} onApply={onApply} toast={toast} />;
  } else if (screen === 'form' && pick) {
    body = <FormScreen pick={pick} onClose={() => setScreen('hub')} onSubmit={(r) => { setResult(r); setScreen('done'); }} toast={toast} />;
  } else if (screen === 'done' && result) {
    body = <DoneScreen result={result} onHome={() => { setScreen('main'); setTab('home'); setHubId(null); }} />;
  } else {
    showTabs = true;
    if (tab === 'services') body = <ServicesScreen onHub={openHub} />;
    else if (tab === 'support') body = <SupportScreen toast={toast} />;
    else if (tab === 'account') body = <AccountScreen userName={userName} onLogin={onLogin} onSignOut={onSignOut} onApply={onApply} onOpenView={openAcctView} toast={toast} />;
    else body = <HomeScreen userName={userName} onHub={openHub} onApply={onApply} onLogin={onLogin} onTrack={onTrack} onBook={onBook} onSupport={onSupport} toast={toast} scrollerRef={screenRef} />;
  }
  return (
    <div className="stage">
      <div className="phone-scaler" ref={scalerRef}>
        <div className="phone">
          <div className="island" />
          <StatusBar light={statusLight} />
          <div className="phone-screen" ref={screenRef}>{body}</div>
          {showTabs && <TabBar tab={tab} onTab={onTab} onApply={onApply} />}
          <div className={'toast ' + (toastMsg ? 'show' : '')}>{toastMsg && <React.Fragment>{I('Sparkles', { size: 17 })} {toastMsg}</React.Fragment>}</div>
          <div className={'home-ind ' + (statusLight ? 'light' : 'dark')} />
        </div>
      </div>
      <div className="device-hint">{I('Compass', { size: 14 })} Cinematic splash — tap Apply Online or Explore Services to enter</div>
    </div>
  );
}

export default function Page() {
  return <App />;
}
