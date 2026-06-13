import React from 'react';
  const h = React.createElement;
  const Svg = ({ size = 24, sw = 2, children, ...rest }) =>
    h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round', ...rest }, children);
  const mk = (paths) => (p) => h(Svg, p, paths.map((d, i) => {
    if (typeof d === 'string') return h('path', { key: i, d });
    return h(d.t, { key: i, ...d.a });
  }));

  const I = {
    Home: mk(['M3 11.5 12 4l9 7.5', 'M5 10v10h14V10', 'M9 20v-6h6v6']),
    Compass: mk([{ t: 'circle', a: { cx: 12, cy: 12, r: 9 } }, { t: 'polygon', a: { points: '16.2 7.8 13.5 13.5 7.8 16.2 10.5 10.5' } }]),
    MousePointerClick: mk(['m9 9 5 12 1.8-5.2L21 14z', 'M7.2 2.2 8 5.1', 'm5.1 8-2.9-.8', 'M14 4.1 12 6', 'm6 12-1.9 2']),
    Gauge: mk(['M12 14 16 9', 'M3.6 16A9 9 0 1 1 20.4 16', { t: 'circle', a: { cx: 12, cy: 14, r: 1.5 } }]),
    User: mk(['M20 21a8 8 0 0 0-16 0', { t: 'circle', a: { cx: 12, cy: 8, r: 4 } }]),
    Plane: mk(['M17.8 19.2 16 11l3.5-3.5a2 2 0 0 0-2.8-2.8L13 8.2 4.8 6.4a1 1 0 0 0-.9 1.7l4.6 3.1-2.1 2.2-2.5-.5a.8.8 0 0 0-.8 1.3l2.1 2.1 2.1 2.1a.8.8 0 0 0 1.3-.8l-.5-2.5 2.2-2.1 3.1 4.6a1 1 0 0 0 1.7-.9z']),
    Stamp: mk(['M5 21h14', 'M9 16h6', 'M12 3a3 3 0 0 0-3 3c0 1.4.6 2.3 1 3 .5.8 1 1.6 1 3h2c0-1.4.5-2.2 1-3 .4-.7 1-1.6 1-3a3 3 0 0 0-3-3z']),
    Gem: mk(['M6 3h12l4 6-10 12L2 9z', 'M2 9h20', 'M12 21 8.5 9 12 3l3.5 6L12 21z']),
    IdCard: mk([{ t: 'rect', a: { x: 2, y: 5, width: 20, height: 14, rx: 2 } }, { t: 'circle', a: { cx: 8, cy: 11, r: 2 } }, 'M5 16c.5-1.5 1.7-2 3-2s2.5.5 3 2', 'M15 10h4', 'M15 14h3']),
    Stethoscope: mk(['M4 3v6a4 4 0 0 0 8 0V3', 'M8 17a5 5 0 0 0 10 0v-2', { t: 'circle', a: { cx: 19, cy: 11, r: 2 } }]),
    Building2: mk(['M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18', 'M6 12H4a2 2 0 0 0-2 2v8h4', 'M18 9h2a2 2 0 0 1 2 2v11h-4', 'M10 6h4', 'M10 10h4', 'M10 14h4']),
    HeartPulse: mk(['M19 14c1.5-1.6 3-3.5 3-5.5A3.5 3.5 0 0 0 12 6 3.5 3.5 0 0 0 2 8.5c0 4 6 8.5 10 11', 'M3.5 12h3l2-3 2.5 5 1.5-2.5h3']),
    Printer: mk([{ t: 'polyline', a: { points: '6 9 6 2 18 2 18 9' } }, 'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2', { t: 'rect', a: { x: 6, y: 14, width: 12, height: 8 } }]),
    TrendingUp: mk([{ t: 'polyline', a: { points: '22 7 13.5 15.5 8.5 10.5 2 17' } }, { t: 'polyline', a: { points: '16 7 22 7 22 13' } }]),
    ShieldCheck: mk(['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', { t: 'polyline', a: { points: '9 12 11 14 15 10' } }]),
    ShieldPlus: mk(['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'M12 8v6', 'M9 11h6']),
    Users: mk(['M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2', { t: 'circle', a: { cx: 9, cy: 7, r: 4 } }, 'M22 21v-2a4 4 0 0 0-3-3.9', 'M16 3.1a4 4 0 0 1 0 7.8']),
    Globe: mk([{ t: 'circle', a: { cx: 12, cy: 12, r: 9 } }, 'M3 12h18', 'M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z']),
    FileText: mk(['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', { t: 'polyline', a: { points: '14 2 14 8 20 8' } }, 'M9 13h6', 'M9 17h4']),
    Landmark: mk(['M3 22h18', 'M6 18V11', 'M10 18V11', 'M14 18V11', 'M18 18V11', { t: 'polygon', a: { points: '12 2 20 7 4 7' } }]),
    CalendarCheck: mk([{ t: 'rect', a: { x: 3, y: 4, width: 18, height: 18, rx: 2 } }, 'M3 9h18', 'M8 2v4', 'M16 2v4', { t: 'polyline', a: { points: '9 15 11 17 15 13' } }]),
    ArrowRight: mk(['M5 12h14', { t: 'polyline', a: { points: '12 5 19 12 12 19' } }]),
    ArrowLeft: mk(['M19 12H5', { t: 'polyline', a: { points: '12 19 5 12 12 5' } }]),
    ChevronDown: mk([{ t: 'polyline', a: { points: '6 9 12 15 18 9' } }]),
    ChevronRight: mk([{ t: 'polyline', a: { points: '9 18 15 12 9 6' } }]),
    Check: mk([{ t: 'polyline', a: { points: '20 6 9 17 4 12' } }]),
    X: mk(['M18 6 6 18', 'M6 6l12 12']),
    Search: mk([{ t: 'circle', a: { cx: 11, cy: 11, r: 7 } }, 'M21 21l-4.35-4.35']),
    Mic: mk([{ t: 'rect', a: { x: 9, y: 2, width: 6, height: 11, rx: 3 } }, 'M5 10a7 7 0 0 0 14 0', 'M12 19v3']),
    Clock: mk([{ t: 'circle', a: { cx: 12, cy: 12, r: 9 } }, { t: 'polyline', a: { points: '12 7 12 12 15 14' } }]),
    Sparkles: mk(['M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z', 'M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8z']),
    Headset: mk(['M4 14v-2a8 8 0 0 1 16 0v2', 'M4 14a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2z', 'M20 14a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2z', 'M17 18a4 4 0 0 1-4 3h-1']),
    Upload: mk(['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', { t: 'polyline', a: { points: '17 8 12 3 7 8' } }, 'M12 3v12']),
    Bell: mk(['M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9', 'M13.7 21a2 2 0 0 1-3.4 0']),
    MapPin: mk(['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z', { t: 'circle', a: { cx: 12, cy: 10, r: 3 } }]),
    Mail: mk([{ t: 'rect', a: { x: 2, y: 4, width: 20, height: 16, rx: 2 } }, 'm2 7 10 6 10-6']),
    Phone: mk(['M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z']),
    CreditCard: mk([{ t: 'rect', a: { x: 2, y: 5, width: 20, height: 14, rx: 2 } }, 'M2 10h20']),
    HelpCircle: mk([{ t: 'circle', a: { cx: 12, cy: 12, r: 10 } }, 'M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3', 'M12 17h.01']),
    LogOut: mk(['M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4', { t: 'polyline', a: { points: '16 17 21 12 16 7' } }, 'M21 12H9']),
    Facebook: mk(['M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z']),
    Instagram: mk([{ t: 'rect', a: { x: 2, y: 2, width: 20, height: 20, rx: 5 } }, { t: 'circle', a: { cx: 12, cy: 12, r: 4 } }, { t: 'circle', a: { cx: 17.5, cy: 6.5, r: 1, fill: 'currentColor', stroke: 'none' } }]),
    Youtube: mk(['M22 8.2a3 3 0 0 0-2.1-2.1C18 5.5 12 5.5 12 5.5s-6 0-7.9.6A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.6 7.9.6 7.9.6s6 0 7.9-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22.4 12 31 31 0 0 0 22 8.2z', { t: 'polygon', a: { points: '10 9 15 12 10 15', fill: 'currentColor', stroke: 'none' } }]),
    Twitter: mk(['M4 4l7.5 10L4.5 20H7l5.5-6 4.5 6H21l-7.8-10.4L20 4h-2.5L13 9.3 9 4z']),
    Lock: mk([{ t: 'rect', a: { x: 3, y: 11, width: 18, height: 11, rx: 2 } }, 'M7 11V7a5 5 0 0 1 10 0v4']),
    MessageCircle: mk(['M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z']),
    Eye: mk(['M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z', { t: 'circle', a: { cx: 12, cy: 12, r: 3 } }]),
    EyeOff: mk(['M9.9 4.2A10.9 10.9 0 0 1 12 4c6 0 10 7 10 7a16.7 16.7 0 0 1-3 3.6', 'M6.6 6.6A16.4 16.4 0 0 0 2 11s4 7 10 7a10.8 10.8 0 0 0 4.4-.9', 'M2 2l20 20', 'M9.5 9.5a3 3 0 0 0 4.2 4.2']),
    Fingerprint: mk(['M12 10a2 2 0 0 0-2 2c0 2.5-.5 4.5-1.2 6', 'M5 13a7 7 0 0 1 12-5', 'M19 13c0 3-1 5.5-2 7', 'M8.5 4.5A8 8 0 0 1 20 12c0 1.5 0 3-.3 4.3', 'M14 12c0 4-1 6.5-2 8.5']),
    Award: mk([{ t: 'circle', a: { cx: 12, cy: 9, r: 6 } }, 'M9 14.5 7.5 22 12 19l4.5 3-1.5-7.5']),
  };
export const AmerIcons = I;
export default AmerIcons;
