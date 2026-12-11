import React from 'react';
import { Icon } from '../shared/components/Icon.jsx';

export function Brand({ onClick }) {
  return <button className="brand" onClick={onClick} aria-label="MCU Chronicle, về trang đầu">
    <span className="brand-icon"><Icon name="brand" /></span>
    <span>MCU <b>CHRONICLE</b></span>
  </button>;
}
