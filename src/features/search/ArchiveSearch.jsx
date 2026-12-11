import React, { useLayoutEffect, useRef, useState } from 'react';
import { characterById, characters } from '../../data/characters/index.js';
import { getCharacterGroup } from '../../data/characters/groups.js';
import { events } from '../../data/events/index.js';
import { themes } from '../../data/events/themes.js';
import { glossary, glossaryId } from '../../data/glossary.js';
import { organizations } from '../../data/organizations/index.js';
import { Empty } from '../../shared/components/Empty.jsx';
import { Icon } from '../../shared/components/Icon.jsx';
import { SearchField } from '../../shared/components/SearchField.jsx';
import { normalize } from '../../shared/lib/normalize.js';
import './archive-search.css';

const categories = {
  event: { title: 'Sự kiện', icon: 'timeline' },
  character: { title: 'Nhân vật', icon: 'person' },
  organization: { title: 'Tổ chức', icon: 'brand' },
  glossary: { title: 'Thuật ngữ', icon: 'book' },
};

const searchText = value => normalize(value).replace(/[^a-z0-9]+/g, ' ').trim();
const entries = [
  ...events.map(event => ({
    type: 'event', id: event.id, name: event.title, part: event.work,
    subtitle: `${event.work} · ${event.year} · ${themes[event.theme].title}`,
    details: [event.universe, event.branch, event.summary, ...event.people.map(id => characterById[id].name)],
  })),
  ...characters.map(character => ({
    type: 'character', id: character.id, name: character.name, part: character.real,
    subtitle: [...new Set([character.real, character.actor, character.universe])].join(' · '),
    details: [character.team, getCharacterGroup(character).name, character.powers],
  })),
  ...organizations.map(organization => ({
    type: 'organization', id: organization.id, name: organization.name, part: organization.fullName,
    subtitle: `${organization.kind} · ${organization.scope}`,
    details: [...organization.aliases, organization.summary],
  })),
  ...glossary.map(term => ({
    type: 'glossary', id: glossaryId(term.name), name: term.name, part: term.translation,
    subtitle: term.translation, details: [term.definition],
  })),
].map(({ details, ...entry }) => ({
  ...entry, lead: [searchText(entry.name), searchText(entry.part)],
  haystack: searchText([entry.name, entry.part, entry.subtitle, ...details].join(' ')),
}));

function findEntries(needle, category) {
  if (!needle) return [];
  const words = needle.split(' ');
  return entries.flatMap(entry => {
    if ((category !== 'all' && entry.type !== category) || !words.every(word => entry.haystack.includes(word))) return [];
    const score = entry.lead.some(text => text === needle) ? 3 : entry.lead.some(text => text.startsWith(needle)) ? 2 : Number(entry.haystack.includes(needle));
    return [{ entry, score }];
  }).sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name, 'vi'));
}

export default function ArchiveSearch({ onClose, onSelect }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [limit, setLimit] = useState(12);
  const dialog = useRef(null);
  const backdropPress = useRef(false);
  const needle = searchText(query);
  const results = findEntries(needle, category);

  useLayoutEffect(() => {
    dialog.current.showModal();
    dialog.current.querySelector('input').focus();
  }, []);

  return <dialog ref={dialog} className="modal archive-search" aria-labelledby="archive-search-title"
    onCancel={event => { event.preventDefault(); onClose(); }}
    onPointerDown={event => { backdropPress.current = event.target === event.currentTarget; }}
    onClick={event => { if (backdropPress.current && event.target === event.currentTarget) onClose(); }}>
    <header className="archive-search-heading">
      <h2 id="archive-search-title"><Icon name="search" />Tra cứu kho hồ sơ</h2>
      <button className="modal-close" onClick={onClose} aria-label="Đóng tra cứu"><Icon name="close" /></button>
    </header>
    <form className="archive-search-form" onSubmit={event => {
      event.preventDefault();
      if (results.length) onSelect(results[0].entry);
    }}>
      <SearchField label="Tìm trong toàn bộ kho hồ sơ" placeholder="Tên phim, diễn viên, thuật ngữ…" value={query} onChange={value => { setQuery(value); setLimit(12); }} />
    </form>
    <div className="archive-search-categories" role="group" aria-label="Loại kết quả">
      <button type="button" className="search-category" aria-pressed={category === 'all'} onClick={() => { setCategory('all'); setLimit(12); }}>Tất cả</button>
      {Object.entries(categories).map(([id, item]) => <button key={id} type="button" className="search-category" aria-pressed={category === id}
        onClick={() => { setCategory(id); setLimit(12); }}>{item.title}</button>)}
    </div>
    <div className="archive-search-results">
      {needle ? <>
        <p className="archive-search-count" role="status">{results.length > limit ? `${limit} / ${results.length}` : results.length} kết quả</p>
        {results.length > 0 ? <ul>{results.slice(0, limit).map(({ entry }) => <li key={`${entry.type}:${entry.id}`}>
          <button className="archive-search-result" onClick={() => onSelect(entry)}>
            <span className="search-result-icon"><Icon name={categories[entry.type].icon} /></span>
            <span><strong>{entry.name}</strong><small>{entry.subtitle}</small></span>
            <span className="search-result-type">{categories[entry.type].title}</span><Icon name="arrowUpRight" />
          </button>
        </li>)}</ul> : <Empty>Không tìm thấy kết quả phù hợp.</Empty>}
        {results.length > limit && <button className="button secondary related-more" onClick={() => setLimit(value => value + 12)}>Xem thêm kết quả</button>}
      </> : <p className="archive-search-count">Thử tìm “Loki”, “Earth-838” hoặc “Tâm hình thảo”.</p>}
    </div>
  </dialog>;
}
