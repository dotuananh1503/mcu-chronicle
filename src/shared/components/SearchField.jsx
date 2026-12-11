import React, { useRef } from 'react';
import { Icon } from './Icon.jsx';

export function SearchField({ label, placeholder, value, onChange }) {
  const input = useRef(null);
  return <div className="search-field">
    <Icon name="search" />
    <input ref={input} type="search" aria-label={label} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} />
    {value && <button type="button" className="search-clear" onClick={() => { onChange(''); input.current?.focus(); }} aria-label="Xóa tìm kiếm"><Icon name="close" /></button>}
  </div>;
}
