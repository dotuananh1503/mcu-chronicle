import React from 'react';
import { themes } from '../../data/events/themes.js';
import { Icon } from '../../shared/components/Icon.jsx';
import { Image } from '../../shared/components/Image.jsx';
import { themeIcons } from '../../shared/components/artwork-icons.js';

export function Hero({ theme, count, total, people, onExplore, nextEvent, onContinue }) {
  const saga = themes[theme];
  const title = saga.title.split(' ');
  return <section className="shell hero" aria-labelledby="hero-title">
    <div className="hero-stage">
      <div className="hero-art"><Image urls={saga.heroes} label={saga.title} kind="hero-image" sizes="(max-width: 640px) 96vw, (max-width: 1180px) 75vw, 940px" eager decorative fallback={themeIcons[theme]} /></div>
      <div className="hero-shade" />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow"><Icon name={themeIcons[theme]} />{saga.eyebrow}</p>
          <h1 id="hero-title">{title.slice(0, -1).join(' ')} <em>{title.at(-1)}</em></h1>
          <p className="hero-description">{saga.description}</p>
          <div className="hero-actions">
            <button className="button primary" onClick={onExplore}>Khám phá timeline <Icon name="arrowDown" /></button>
            {nextEvent && <button className="button secondary hero-continue" onClick={() => onContinue(nextEvent.id)}>
              <Icon name="play" /><span>Tiếp tục xem<small>{nextEvent.title}</small></span>
            </button>}
          </div>
        </div>
      </div>
      <dl className="hero-stats">
        <div><dt><Icon name="timeline" /> Sự kiện</dt><dd>{total}</dd></div>
        <div><dt><Icon name="users" /> Nhân vật</dt><dd>{people}</dd></div>
        <div><dt><Icon name="check" /> Đã xem</dt><dd>{count}<span> / {total}</span></dd></div>
      </dl>
    </div>
  </section>;
}
