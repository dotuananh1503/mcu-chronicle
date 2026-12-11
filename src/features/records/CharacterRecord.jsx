import React, { useEffect, useState } from 'react';
import { CharacterArtwork } from '../../shared/components/Artwork.jsx';
import { Icon } from '../../shared/components/Icon.jsx';
import { OrganizationLinks, RecordFacts, RecordSection, RecordSources, RelatedEvents } from './RecordSections.jsx';
import { imageSearch } from './image-search.js';

let expandedProfiles;

function CharacterDetails({ character }) {
  const [profiles, setProfiles] = useState(expandedProfiles);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    if (profiles) return;
    let mounted = true;
    import('../../data/characters/details.js').then(({ detailsByCharacter }) => {
      expandedProfiles = detailsByCharacter;
      if (mounted) setProfiles(detailsByCharacter);
    }, () => {
      if (mounted) setUnavailable(true);
    });
    return () => { mounted = false; };
  }, [profiles]);

  const detail = profiles?.[character.id];
  return <>
    <RecordSection icon="book" title="Tiểu sử">
      {detail ? <ol className="event-steps" role="list">{detail.journey.map(paragraph => <li key={paragraph}>{paragraph}</li>)}</ol>
        : <p role="status">{unavailable ? 'Tạm thời chưa tải được tiểu sử đầy đủ.' : 'Đang tải tiểu sử…'}</p>}
    </RecordSection>
    <RecordSection icon="spark" title="Năng lực, kỹ năng & trang bị">
      {detail ? <ul className="record-detail-list">{detail.abilities.map(ability => <li key={ability}>{ability}</li>)}</ul>
        : <p role="status">{unavailable ? character.powers : 'Đang tải thông tin chi tiết…'}</p>}
    </RecordSection>
  </>;
}

export function CharacterRecord({ character, favorite, onFavorite, openEvent, openOrganization }) {
  const { name, real, universe, actor, team, powers, status, events } = character;
  return <>
    <header className="character-record-header">
      <div className="record-portrait-frame"><CharacterArtwork character={character} kind="record-portrait" sizes="(max-width: 580px) 180px, 320px" eager /></div>
      <div className="record-heading">
        <p className="eyebrow"><Icon name="orbit" />{universe}</p>
        <h2>{name}</h2><p className="record-subtitle">{real}</p>
        <button className="button secondary toggle" aria-pressed={favorite} onClick={onFavorite}><Icon name="star" />{favorite ? 'Đã yêu thích' : 'Thêm yêu thích'}</button>
      </div>
    </header>
    <div className="record-body">
      <p className="record-lede">{character.bio}</p>
      <RecordFacts facts={[[ 'film', 'Diễn viên', actor ], [ 'users', 'Phe phái', team ], [ 'spark', 'Năng lực', powers ]]} />
      <div className="record-columns">
        <div className="record-stack">
          <CharacterDetails character={character} />
          <RecordSection icon="orbit" title="Tình trạng / Liên hệ Doomsday" className="record-panel-accent"><p>{status}</p></RecordSection>
          <div className="record-footer">
            {character.imageSource ? <p className="image-note"><Icon name="image" /> <span>Nguồn ảnh</span>
              {[character.imageSource, character.imageSource.alternate].filter(Boolean).map(({ source, credit }) => <a key={source} href={source} target="_blank" rel="noreferrer">{credit} <Icon name="arrowUpRight" /></a>)}
            </p>
              : <p className="image-note"><Icon name="image" />Chưa có ảnh riêng cho nhân vật này.</p>}
            <a className="button secondary" href={imageSearch(`${name} ${actor} Marvel movie character`)} target="_blank" rel="noreferrer">Xem thêm ảnh nhân vật <Icon name="arrowUpRight" /></a>
          </div>
        </div>
        <div className="record-stack">
          <OrganizationLinks organizations={character.organizations} characterId={character.id} openOrganization={openOrganization} />
          <RecordSection icon="timeline" title={`Sự kiện liên quan (${events.length})`}><RelatedEvents ids={events} openEvent={openEvent} /></RecordSection>
          {character.sources && <RecordSources links={character.sources} />}
        </div>
      </div>
    </div>
  </>;
}
