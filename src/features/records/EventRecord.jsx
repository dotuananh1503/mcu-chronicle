import React from 'react';
import { organizationsByEvent } from '../../data/organizations/index.js';
import { EventArtwork } from '../../shared/components/Artwork.jsx';
import { Icon } from '../../shared/components/Icon.jsx';
import { People } from '../../shared/components/People.jsx';
import { WatchedButton } from '../../shared/components/WatchedButton.jsx';
import { Gallery } from './Gallery.jsx';
import { OrganizationLinks, RecordFacts, RecordSection, RelatedEvents } from './RecordSections.jsx';
import { imageSearch } from './image-search.js';

export function EventRecord({ event, openCharacter, openEvent, openOrganization, jump, watched, toggle }) {
  return <>
    <header className="event-record-header">
      <EventArtwork event={event} eager sizes="(max-width: 580px) 96vw, 620px" className="record-art" />
      <div className="record-heading">
        <p className="eyebrow"><Icon name="calendar" />{event.date}</p>
        <h2>{event.title}</h2>
        <p className="record-subtitle">{event.work}</p>
        <p className="record-summary">{event.summary}</p>
        <div className="record-actions">
          <button className="button primary" onClick={() => jump(event.id)}>Đến mốc timeline <Icon name="arrowDown" /></button>
          <WatchedButton watched={watched} toggle={toggle} />
        </div>
      </div>
    </header>
    <div className="record-body">
      <RecordFacts facts={[[ 'film', event.branch === 'Tương lai' ? 'Dự kiến phát hành' : 'Phát hành', event.year ], [ 'orbit', 'Thực tại', event.universe ], [ 'timeline', 'Giai đoạn', event.branch ]]} />
      <div className="record-columns">
        <div className="record-stack">
          <RecordSection icon="book" title="Bối cảnh & ý nghĩa"><p>{event.context}</p></RecordSection>
          <RecordSection icon="timeline" title="Diễn biến chính"><ol className="event-steps" role="list">{event.details.map(detail => <li key={detail}>{detail}</li>)}</ol></RecordSection>
          <RecordSection icon="spark" title="Hệ quả & liên kết" className="record-panel-accent"><p>{event.impact}</p></RecordSection>
        </div>
        <div className="record-stack">
          <RecordSection icon="users" title="Nhân vật"><People ids={event.people} openCharacter={openCharacter} /></RecordSection>
          <OrganizationLinks organizations={organizationsByEvent[event.id]} openOrganization={openOrganization} />
          <RecordSection icon="orbit" title="Mốc liên quan"><RelatedEvents ids={event.related} openEvent={openEvent} /></RecordSection>
        </div>
      </div>
      <Gallery event={event} />
      <footer className="record-footer">
        <a className="button secondary" href={event.source} target="_blank" rel="noreferrer"><Icon name="book" /> Nguồn tham khảo <Icon name="arrowUpRight" /></a>
        <a className="button secondary" href={imageSearch(`${event.work} ${event.title} movie still`)} target="_blank" rel="noreferrer"><Icon name="image" /> Tìm thêm ảnh <Icon name="arrowUpRight" /></a>
      </footer>
    </div>
  </>;
}
