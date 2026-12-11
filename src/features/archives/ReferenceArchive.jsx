import React, { useState } from 'react';
import { characterById } from '../../data/characters/index.js';
import { eventById } from '../../data/events/index.js';
import { organizations } from '../../data/organizations/index.js';
import { sources } from '../../data/sources.js';
import { EventArtwork } from '../../shared/components/Artwork.jsx';
import { Empty } from '../../shared/components/Empty.jsx';
import { Icon } from '../../shared/components/Icon.jsx';
import { SearchField } from '../../shared/components/SearchField.jsx';
import { normalize } from '../../shared/lib/normalize.js';

const organizationKinds = [...new Set(organizations.map(organization => organization.kind))];
const organizationSearch = Object.fromEntries(organizations.map(organization => [organization.id, normalize([
  organization.name, organization.fullName, organization.kind, organization.scope, organization.summary,
  ...organization.aliases, ...organization.history, ...organization.methods,
  ...Object.keys(organization.people).flatMap(id => [characterById[id].name, characterById[id].real]),
].join(' '))]));

function OrganizationArchive({ openOrganization }) {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('all');
  const needle = normalize(query.trim());
  const results = organizations.filter(organization => (kind === 'all' || organization.kind === kind)
    && organizationSearch[organization.id].includes(needle));

  return <>
    <div className="filters organization-filters">
      <SearchField label="Tìm tổ chức" placeholder="Tìm tổ chức, tên viết tắt, nhân vật…" value={query} onChange={setQuery} />
      <label className="filter-select"><select aria-label="Lọc loại tổ chức" value={kind} onChange={event => setKind(event.target.value)}>
        <option value="all">Tất cả loại tổ chức</option>
        {organizationKinds.map(label => <option key={label}>{label}</option>)}
      </select><Icon name="chevron" /></label>
      <span className="result-count" role="status">{results.length} tổ chức</span>
    </div>
    {results.length ? <div className="organization-grid">{results.map(organization => <button className="organization-card" key={organization.id} onClick={() => openOrganization(organization.id)}>
      <EventArtwork event={eventById[organization.events[0]]} sizes="(max-width: 580px) 92vw, 460px" className="organization-art" />
      <div className="organization-copy">
        <p className="eyebrow">{organization.kind} <span aria-hidden="true" /> {organization.scope}</p>
        <h2>{organization.name}</h2>
        <p>{organization.summary}</p>
        <div className="organization-stats"><span><Icon name="users" /> {Object.keys(organization.people).length} hồ sơ</span><span><Icon name="timeline" /> {organization.events.length} sự kiện</span></div>
        <span className="organization-link">Xem hồ sơ <Icon name="arrowUpRight" /></span>
      </div>
    </button>)}</div> : <Empty onReset={() => { setQuery(''); setKind('all'); }}>Không tìm thấy tổ chức phù hợp.</Empty>}
  </>;
}

const sourceNames = {
  official: ['Disney+', 'Danh sách phim và các phase MCU'], timeline: ['Disney+', 'MCU Complete Timeline'], cast: ['Disney+', 'Dàn nhân vật Avengers: Doomsday'],
  road: ['Disney+', 'Countdown to Doomsday'], fox: ['GamesRadar', 'Thứ tự xem phim Fox X-Men'], encore: ['TheWrap', 'Endgame Encore'],
  visionquest: ['TheWrap', 'VisionQuest'], jean: ['Disney', 'D23 2026'], posters: ['Rotten Tomatoes', 'Poster nhân vật Endgame'], tmdb: ['TMDB', 'Tài liệu hình ảnh'],
};

const sourceGroups = [
  ['Thứ tự xem & dòng thời gian', ['official', 'timeline', 'fox']],
  ['Nhân vật & tác phẩm', ['cast', 'road', 'encore', 'visionquest', 'jean']],
  ['Hình ảnh & dữ liệu', ['posters', 'tmdb']],
];

function Sources() {
  return <div className="sources-layout">
    <div className="sources-stack">{sourceGroups.map(([heading, keys]) => <section className="sources-panel" key={heading}>
      <h2>{heading}</h2>
      <div className="source-grid">{keys.map(key => {
        const [publisher, title] = sourceNames[key];
        return <a key={key} href={sources[key]} target="_blank" rel="noreferrer"><span className="source-icon"><Icon name="book" /></span><span><small>{publisher}</small><strong>{title}</strong></span><Icon name="arrowUpRight" /></a>;
      })}</div>
    </section>)}</div>
    <aside className="editorial-note"><span className="page-icon"><Icon name="film" /></span><h2>Phạm vi tư liệu</h2>
      <p>Timeline có hai cách duyệt theo niên đại trong truyện hoặc theo năm phát hành. Các mốc cùng năm giữ thứ tự trong hồ sơ. Infinity Saga có cả những sự kiện cổ đại được kể lại trong các phim sau Endgame.</p>
      <p>Fox X-Men có nhiều nhánh với các mốc liên tục chưa thống nhất. Hồ sơ của tác phẩm sắp phát hành dùng thông tin đã công bố.</p>
      <p>Ảnh phim và poster minh họa cho các mốc sự kiện. Hồ sơ nhân vật dùng ảnh riêng trong tạo hình trên phim.</p>
      <p lang="en">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
    </aside>
  </div>;
}

export default function ReferenceArchive({ page, openOrganization }) {
  return page === 'organizations' ? <OrganizationArchive openOrganization={openOrganization} /> : <Sources />;
}
