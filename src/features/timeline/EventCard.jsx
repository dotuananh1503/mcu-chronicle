import React, { memo, useState } from 'react';
import { EventArtwork } from '../../shared/components/Artwork.jsx';
import { Icon } from '../../shared/components/Icon.jsx';
import { People } from '../../shared/components/People.jsx';
import { WatchedButton } from '../../shared/components/WatchedButton.jsx';
import { eventEmblems } from '../../shared/components/artwork-icons.js';

export const EventCard = memo(function EventCard({ event, openCharacter, openEvent, watched, toggle, position, byReleaseYear }) {
  const [castOpen, setCastOpen] = useState(false);
  const featuredCast = event.people.slice(0, 6);
  const remainingCast = event.people.slice(featuredCast.length);
  const extraCastId = `event-${event.id}-cast`;
  const release = `${event.branch === 'Tương lai' ? 'Dự kiến' : 'Phát hành'} · ${event.year}`;
  return <section id={`event-${event.id}`} className="timeline-item" data-position={position} data-active={position === 'active' || undefined} tabIndex={-1}>
    <div className="event-meta">
      <span className="rail-node" aria-hidden="true" />
      <span className="event-date"><span className="date-icon"><Icon name="calendar" /></span>{byReleaseYear ? release : event.date}</span>
      <span className="event-universe"><Icon name="orbit" />{event.universe}</span>
    </div>
    <article className="event-card">
      <button className="event-visual" onClick={() => openEvent(event.id)} aria-label={`Mở hồ sơ ${event.title}`}>
        <EventArtwork event={event} sizes="(max-width: 700px) 640px, (max-width: 880px) 90vw, 640px" />
        <div className="visual-caption"><span>{event.work}<small>{byReleaseYear ? event.date : release}</small></span><Icon name="arrowUpRight" /></div>
      </button>
      <div className="event-content">
        <div className="tags"><span><Icon name={eventEmblems[event.branch] || 'timeline'} />{event.branch}</span>{event.priority === 3 && <span className="important"><Icon name="star" />Trọng điểm</span>}</div>
        <h3>{event.title}</h3>
        <p>{event.summary}</p>
        <div className="impact"><h4><Icon name="spark" />Hệ quả & liên kết</h4><p>{event.impact}</p></div>
        <div className="event-cast">
          <People ids={featuredCast} openCharacter={openCharacter} />
          {remainingCast.length > 0 && <>
            <button className="cast-toggle" aria-expanded={castOpen} aria-controls={extraCastId} onClick={() => setCastOpen(value => !value)}>
              {castOpen ? 'Thu gọn' : `+${remainingCast.length} nhân vật`} <Icon name="chevron" />
            </button>
            <div id={extraCastId} className="extra-cast" hidden={!castOpen}>
              {castOpen && <People ids={remainingCast} openCharacter={openCharacter} />}
            </div>
          </>}
        </div>
        <div className="event-actions">
          <button className="button secondary open-record" onClick={() => openEvent(event.id)}>Xem diễn biến <Icon name="arrowUpRight" /></button>
          <WatchedButton watched={watched} toggle={() => toggle(event.id)} />
        </div>
      </div>
    </article>
  </section>;
});
