import React, { useDeferredValue, useMemo, useState } from 'react';
import { characterById, characters } from '../../data/characters/index.js';
import { characterGroups, getCharacterGroup } from '../../data/characters/groups.js';
import { CharacterArtwork } from '../../shared/components/Artwork.jsx';
import { Empty } from '../../shared/components/Empty.jsx';
import { Icon } from '../../shared/components/Icon.jsx';
import { SearchField } from '../../shared/components/SearchField.jsx';
import { normalize } from '../../shared/lib/normalize.js';
import { scrollToElement } from '../../shared/lib/scroll.js';
import './character-archive.css';

const allGroups = 'all';
const previewSize = 4;
const bannerCast = ['tony', 'sue', 'wolverine', 'tchalla'];
const archiveEntries = characters.map(character => {
  const group = getCharacterGroup(character);
  const search = normalize([
    character.name, character.real, character.actor, character.team, character.universe, character.powers,
    group.name, ...character.organizations.flatMap(organization => [organization.name, ...organization.aliases]),
  ].join(' '));
  return { character, groupId: group.id, search };
});

function CharacterBanner() {
  return <header className="character-banner">
    <div className="character-banner-art" aria-hidden="true">
      {bannerCast.map(id => <CharacterArtwork key={id} character={characterById[id]} kind="character-banner-portrait"
        sizes="(max-width: 680px) 130px, 255px" eager decorative />)}
    </div>
    <div className="character-banner-copy">
      <h1>Hồ sơ <span>nhân vật</span></h1>
      <p><Icon name="users" /> {characters.length} nhân vật <span aria-hidden="true" /> {characterGroups.length} nhóm</p>
    </div>
  </header>;
}

function GroupPicker({ activeGroup, groups, total, onSelect }) {
  return <>
    <div className="character-group-picker">
      <label htmlFor="character-group">Nhóm nhân vật</label>
      <div className="filter-select">
        <select id="character-group" value={activeGroup} onChange={event => onSelect(event.target.value)}>
          <option value={allGroups}>Tất cả nhóm ({total})</option>
          {groups.map(({ group, members }) => <option key={group.id} value={group.id}>{group.name} ({members.length})</option>)}
        </select><Icon name="chevron" />
      </div>
    </div>
    <aside className="character-sidebar" aria-label="Lọc nhóm nhân vật">
      <p>Nhóm nhân vật</p>
      <button className="character-group-option" aria-pressed={activeGroup === allGroups} onClick={() => onSelect(allGroups)}>
        <Icon name="users" /><span>Tất cả nhóm</span><span className="character-option-count">{total}</span>
      </button>
      {groups.map(({ group, members }) => <button className="character-group-option" key={group.id} style={{ '--group-color': group.color }}
        aria-pressed={activeGroup === group.id} onClick={() => onSelect(group.id)}>
        <Icon name={group.icon} /><span>{group.name}</span><span className="character-option-count">{members.length}</span>
      </button>)}
    </aside>
  </>;
}

function CharacterCard({ character, favorite, onOpen }) {
  return <button className="character-card" onClick={() => onOpen(character.id)}>
    <div className="character-visual">
      <CharacterArtwork character={character} kind="character-art" sizes="(max-width: 679px) 45vw, 240px" decorative />
      <div className="character-tags">
        <span className="character-universe"><Icon name="orbit" />{character.universe}</span>
        {favorite && <span className="card-favorite" role="img" aria-label="Đã yêu thích"><Icon name="star" /></span>}
      </div>
    </div>
    <div className="character-copy">
      <strong>{character.name}</strong>
      {normalize(character.real) !== normalize(character.name) && <span className="character-real">{character.real}</span>}
      <span className="character-card-footer">
        <span>{character.team}</span><span className="card-arrow" aria-hidden="true"><Icon name="arrowUpRight" /></span>
      </span>
    </div>
  </button>;
}

function CharacterGroup({ group, members, preview, onSelect, favoriteIds, openCharacter }) {
  const hasMore = preview && members.length > previewSize;
  const visibleMembers = hasMore ? members.slice(0, previewSize) : members;

  return <section className="character-group" style={{ '--group-color': group.color }} aria-labelledby={`character-heading-${group.id}`}>
    <div className="character-group-heading">
      <span className="character-group-icon"><Icon name={group.icon} /></span>
      <div>
        <h2 id={`character-heading-${group.id}`}>{group.name}</h2>
        <p>{members.length} nhân vật</p>
      </div>
      {hasMore && <button className="character-group-more" onClick={() => onSelect(group.id, true)} aria-label={`Xem cả nhóm ${group.name}`}>
        Xem cả nhóm <Icon name="arrowRight" />
      </button>}
    </div>
    <div className="character-grid">
      {visibleMembers.map(character => <CharacterCard key={character.id} character={character} favorite={favoriteIds.has(character.id)} onOpen={openCharacter} />)}
    </div>
  </section>;
}

export default function CharacterArchive({ favorites, openCharacter }) {
  const [query, setQuery] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);
  const [activeGroup, setActiveGroup] = useState(allGroups);
  const deferredQuery = useDeferredValue(query);
  const needle = normalize(deferredQuery.trim());
  const favoriteIds = useMemo(() => new Set(favorites), [favorites]);
  const { groups, total } = useMemo(() => {
    const membersByGroup = new Map(characterGroups.map(({ id }) => [id, []]));
    let total = 0;
    for (const { character, groupId, search } of archiveEntries) {
      if ((showFavorites && !favoriteIds.has(character.id)) || !search.includes(needle)) continue;
      membersByGroup.get(groupId).push(character);
      total++;
    }
    return { groups: characterGroups.map(group => ({ group, members: membersByGroup.get(group.id) })), total };
  }, [needle, showFavorites, favoriteIds]);
  const visibleGroups = groups.filter(({ group, members }) => members.length && (activeGroup === allGroups || activeGroup === group.id));
  const count = activeGroup === allGroups ? total : visibleGroups[0]?.members.length ?? 0;
  const preview = activeGroup === allGroups && !needle && !showFavorites;

  function selectGroup(id, fromGroup = false) {
    if (id === activeGroup) return;
    setActiveGroup(id);
    const results = document.getElementById('character-results');
    const topOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      + parseFloat(getComputedStyle(results).scrollMarginTop);
    if (fromGroup || results.getBoundingClientRect().top < topOffset) scrollToElement('character-results', true);
  }

  function reset() {
    setQuery('');
    setShowFavorites(false);
    setActiveGroup(allGroups);
    document.querySelector('.character-controls input')?.focus();
  }

  return <div className="shell character-archive">
    <CharacterBanner />
    <div className="character-controls">
      <SearchField label="Tìm nhân vật" placeholder="Tìm tên, diễn viên, phe phái…" value={query} onChange={setQuery} />
      <button className="button secondary toggle" onClick={() => setShowFavorites(value => !value)} aria-pressed={showFavorites}><Icon name="star" />Yêu thích</button>
      <span className="character-result-count" role="status">{count} nhân vật</span>
    </div>
    <div className="character-layout">
      <GroupPicker activeGroup={activeGroup} groups={groups} total={total} onSelect={selectGroup} />
      <section className="character-results" id="character-results" tabIndex={-1} aria-label="Danh sách nhân vật" aria-busy={query !== deferredQuery}>
        {visibleGroups.length ? visibleGroups.map(({ group, members }) => <CharacterGroup key={group.id} group={group} members={members}
          preview={preview} onSelect={selectGroup} favoriteIds={favoriteIds} openCharacter={openCharacter} />)
          : <Empty onReset={reset}>{showFavorites && !needle && !favorites.length ? 'Bạn chưa lưu nhân vật yêu thích.' : 'Không tìm thấy nhân vật phù hợp.'}</Empty>}
      </section>
    </div>
  </div>;
}
