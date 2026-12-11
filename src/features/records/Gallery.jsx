import React, { useState } from 'react';
import { Icon } from '../../shared/components/Icon.jsx';
import { Image } from '../../shared/components/Image.jsx';

function GalleryTile({ url, title, still }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  const label = still?.alt || title;
  return <figure className="gallery-tile">
    <a className="gallery-image" href={url} target="_blank" rel="noreferrer" aria-label={`Mở ảnh ${label} ở độ phân giải gốc`}>
      <Image urls={[url]} label={label} sizes="480px" onUnavailable={() => setFailed(true)} />
      <Icon name="arrowUpRight" />
    </a>
    {still && <figcaption>{still.alt}<a href={still.source} target="_blank" rel="noreferrer">{still.credit} <Icon name="arrowUpRight" /></a></figcaption>}
  </figure>;
}

export function Gallery({ event }) {
  const gallery = [...new Set([...event.images, event.poster].filter(Boolean))];
  return gallery.length > 0 && <section className="gallery-section record-panel"><h3><span className="record-section-icon"><Icon name="image" /></span>Thư viện ảnh</h3><div className="gallery">{gallery.map(url => <GalleryTile key={url} url={url} title={event.work} still={event.filmStills.find(still => still.url === url)} />)}</div></section>;
}
