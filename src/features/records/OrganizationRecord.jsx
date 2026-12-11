import React from 'react';
import { characterById } from '../../data/characters/index.js';
import { eventById } from '../../data/events/index.js';
import { CharacterArtwork, EventArtwork } from '../../shared/components/Artwork.jsx';
import { Icon } from '../../shared/components/Icon.jsx';
import { RecordFacts, RecordSection, RecordSources, RelatedEvents } from './RecordSections.jsx';

export function OrganizationRecord({ organization, openCharacter, openEvent }) {
  const { name, fullName, scope, kind, summary, history, methods, people, events, sources } = organization;
  return <>
    <header className="event-record-header">
      <EventArtwork event={eventById[events[0]]} eager sizes="(max-width: 580px) 96vw, 620px" className="record-art" />
      <div className="record-heading">
        <p className="eyebrow"><Icon name="brand" />{kind} · {scope}</p>
        <h2>{name}</h2>
        {fullName !== name && <p className="record-subtitle">{fullName}</p>}
        <p className="record-summary">{summary}</p>
      </div>
    </header>
    <div className="record-body">
      <RecordFacts facts={[[ 'orbit', 'Phạm vi', scope ], [ 'users', 'Nhân vật liên quan', Object.keys(people).length ], [ 'timeline', 'Mốc liên quan', events.length ]]} />
      <div className="record-columns">
        <div className="record-stack">
          <RecordSection icon="timeline" title="Lịch sử & các bước ngoặt">
            <ol className="event-steps" role="list">{history.map(detail => <li key={detail}>{detail}</li>)}</ol>
          </RecordSection>
          <RecordSection icon="spark" title="Hoạt động & nguồn lực" className="record-panel-accent">
            <ul className="record-detail-list">{methods.map(detail => <li key={detail}>{detail}</li>)}</ul>
          </RecordSection>
        </div>
        <div className="record-stack">
          <RecordSection icon="users" title="Nhân vật & vai trò">
            <ul className="related-list">{Object.entries(people).map(([id, role]) => <li key={id}>
              <button className="related" onClick={() => openCharacter(id)}>
                <CharacterArtwork character={characterById[id]} kind="avatar" sizes="32px" decorative />
                <span><strong>{characterById[id].name}</strong><small>{role}</small></span><Icon name="arrowUpRight" />
              </button>
            </li>)}</ul>
          </RecordSection>
          <RecordSection icon="calendar" title="Mốc trên timeline"><RelatedEvents ids={events} openEvent={openEvent} /></RecordSection>
        </div>
      </div>
      <RecordSources links={sources} />
    </div>
  </>;
}
