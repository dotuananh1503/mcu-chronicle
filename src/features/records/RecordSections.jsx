import React, { useState } from 'react';
import { eventById } from '../../data/events/index.js';
import { Icon } from '../../shared/components/Icon.jsx';

export function OrganizationLinks({ organizations, characterId, openOrganization }) {
  if (!organizations.length) return null;
  return <RecordSection icon="brand" title="Tổ chức liên quan">
    <ul className="related-list">{organizations.map(organization => <li key={organization.id}>
      <button className="related" onClick={() => openOrganization(organization.id)}>
        <span className="related-icon"><Icon name="brand" /></span>
        <span><strong>{organization.name}</strong><small>{characterId ? organization.people[characterId] : organization.kind}</small></span>
        <Icon name="arrowUpRight" />
      </button>
    </li>)}</ul>
  </RecordSection>;
}

export function RecordSources({ links }) {
  return <RecordSection icon="book" title="Nguồn tham khảo">
    <ul className="related-list record-source-list">{links.map(([title, url]) => <li key={url}>
      <a href={url} target="_blank" rel="noreferrer">{title} <Icon name="arrowUpRight" /></a>
    </li>)}</ul>
  </RecordSection>;
}

export function RecordFacts({ facts }) {
  return <dl className="record-facts">
    {facts.map(([icon, label, value]) => <div key={label}>
      <dt><span className="fact-icon"><Icon name={icon} /></span>{label}</dt><dd>{value}</dd>
    </div>)}
  </dl>;
}

export function RecordSection({ icon, title, className = '', children }) {
  return <section className={`record-panel ${className}`}>
    <h3><span className="record-section-icon"><Icon name={icon} /></span>{title}</h3>
    {children}
  </section>;
}

export function RelatedEvents({ ids, openEvent }) {
  const [expanded, setExpanded] = useState(false);
  if (!ids.length) return <p>Chưa có sự kiện liên quan.</p>;
  const shown = expanded ? ids : ids.slice(0, 5);
  return <><ul className="related-list">{shown.map(id => {
    const related = eventById[id];
    return <li key={id}><button className="related" onClick={() => openEvent(id)}>
      <span className="related-icon"><Icon name="calendar" /></span>
      <span><strong>{related.title}</strong><small>{related.work} · {related.year}</small></span><Icon name="arrowUpRight" />
    </button></li>;
  })}</ul>
    {ids.length > 5 && <button className="button secondary related-more" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
      {expanded ? 'Thu gọn' : `Xem cả ${ids.length} sự kiện`} <Icon name="chevron" />
    </button>}
  </>;
}
