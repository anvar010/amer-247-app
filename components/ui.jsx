import React from 'react';

const h = React.createElement;

export function AmerButton({ variant = 'primary', size = 'md', block = false, icon = null, iconRight = null, disabled = false, className = '', children, ...rest }) {
  const cls = ['amr-btn', 'amr-btn--' + variant, size !== 'md' ? 'amr-btn--' + size : '', block ? 'amr-btn--block' : '', disabled ? 'is-off' : '', className].filter(Boolean).join(' ');
  return h('button', { className: cls, disabled: disabled, ...rest }, icon, children, iconRight);
}

export function AmerSegmentedControl({ options = [], value, onChange, size = 'md', className = '' }) {
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const cls = ['amr-seg', size === 'lg' ? 'amr-seg--lg' : '', className].filter(Boolean).join(' ');
  return h('div', { className: cls }, opts.map((o) => h('button', { key: o.value, className: value === o.value ? 'on' : '', onClick: () => onChange && onChange(o.value), type: 'button' }, o.label)));
}

export function AmerInput({ label, required = false, icon = null, as = 'input', children, className = '', ...rest }) {
  const inputCls = ['amr-input', icon ? 'has-icon' : '', as === 'select' ? 'select' : '', className].filter(Boolean).join(' ');
  let control;
  if (as === 'select') control = h('select', { className: inputCls, ...rest }, children);
  else if (as === 'textarea') control = h('textarea', { className: inputCls, style: { height: 'auto', minHeight: 88, padding: '14px' }, ...rest });
  else control = h('input', { className: inputCls, ...rest });
  const field = h('div', { className: 'amr-iw' }, icon, control);
  if (!label) return field;
  return h('div', { className: 'amr-field' }, h('label', null, label, required && h('span', { className: 'req' }, ' *')), field);
}

export const AmerUI = { Button: AmerButton, SegmentedControl: AmerSegmentedControl, Input: AmerInput };
export default AmerUI;
