import React from 'react';
import { Icon } from './Icon.jsx';

export function WatchedButton({ watched, toggle }) {
  return <button className="button secondary toggle" aria-pressed={watched} onClick={toggle}><Icon name={watched ? 'check' : 'plus'} />{watched ? 'Đã xem' : 'Đánh dấu đã xem'}</button>;
}
