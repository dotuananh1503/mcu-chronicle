import React from 'react';
import { Icon } from './Icon.jsx';

export function Empty({ children, onReset }) {
  return <div className="empty"><Icon name="search" /><p>{children}</p>{onReset && <button className="button secondary" onClick={onReset}>Xóa bộ lọc</button>}</div>;
}
