import React from 'react';
import { events } from '../../data/events/index.js';
import { themes } from '../../data/events/themes.js';
import { Icon } from '../../shared/components/Icon.jsx';
import { themeIcons } from '../../shared/components/artwork-icons.js';

const sagaEvents = Object.fromEntries(Object.keys(themes).map(id => [id, events.filter(event => event.theme === id)]));

export function ThemeSwitch({ theme, choose, watched }) {
  return <div className="theme-switch" role="group" aria-label="Chọn dòng thời gian">
    {Object.entries(themes).map(([id, saga]) => {
      const total = sagaEvents[id].length;
      const seen = sagaEvents[id].filter(event => watched.includes(event.id)).length;
      return <button key={id} className={`saga-option saga-${id}`} aria-pressed={theme === id} onClick={() => choose(id)}>
        <span className="theme-symbol"><Icon name={themeIcons[id]} /></span>
        <span className="theme-copy"><span className="theme-name">{saga.title}</span><small>Đã xem {seen}/{total} mốc</small>
          <progress className="saga-progress" value={seen} max={total} aria-hidden="true" />
        </span>
        <Icon className="theme-arrow" name={theme === id ? 'check' : 'arrowUpRight'} />
      </button>;
    })}
  </div>;
}
