import React, { useLayoutEffect } from 'react';
import { eventById } from '../../data/events/index.js';
import { glossary, glossaryId } from '../../data/glossary.js';
import { EventArtwork } from '../../shared/components/Artwork.jsx';
import { Icon } from '../../shared/components/Icon.jsx';
import { scrollToElement } from '../../shared/lib/scroll.js';

const atlasNodes = [
  ['Earth-616', 'MCU chính', 'Nơi Avengers đối đầu Thanos và thực hiện Time Heist.', 'endgame'],
  ['Earth-828', 'Fantastic Four', 'Quê nhà của Reed, Sue và Franklin trong First Steps.', 'ff'],
  ['Earth-10005', 'Deadpool & Wolverine', 'Dòng thời gian của Wade mà Paradox định xóa bằng Time Ripper.', 'deadpool3'],
  ['Earth-838', 'Illuminati', 'Nơi Strange gặp Illuminati và Wanda nhập vào biến thể của mình.', 'strange2'],
  ['Earth-96283 / Earth-120703', 'Spider-Man Raimi / Webb', 'Hai vũ trụ của các Peter Parker gặp nhau trong No Way Home.', 'nowayhome'],
  ['TVA và Void', 'Ngoài dòng thời gian', 'TVA theo dõi các nhánh. Void là nơi người và vật bị cắt bỏ có thể bị đẩy tới.', 'loki2'],
];

export default function Atlas({ jump, openEvent, termTarget }) {
  useLayoutEffect(() => {
    if (termTarget) scrollToElement(termTarget.id, true);
  }, [termTarget]);

  return <>
    <section className="atlas" aria-labelledby="atlas-title">
      <div className="atlas-header">
        <div className="atlas-core"><span><Icon name="orbit" /></span><h2 id="atlas-title">Các thực tại nổi bật</h2></div>
        <button className="button secondary" onClick={() => scrollToElement('glossary-title', true)}>Đến thuật ngữ <Icon name="arrowDown" /></button>
      </div>
      <div className="atlas-nodes">{atlasNodes.map(([name, subtitle, description, id]) => <button key={id} onClick={() => jump(id)}>
        <EventArtwork event={eventById[id]} sizes="(max-width: 600px) 50vw, 360px" />
        <span className="atlas-node-copy"><small>{subtitle}</small><b>{name}</b><span>{description}</span></span><Icon name="arrowUpRight" />
      </button>)}</div>
    </section>
    <section aria-labelledby="glossary-title">
      <div className="section-head glossary-heading"><h2 id="glossary-title" tabIndex={-1}>Thuật ngữ đa vũ trụ</h2></div>
      <div className="glossary">{glossary.map(({ name, translation, definition, example, event, source }) => <article key={name} id={glossaryId(name)} tabIndex={-1}>
        <header><h3 lang="en">{name}</h3><p>{translation}</p></header>
        <p>{definition}</p>
        <div className="glossary-example">
          <h4>Ví dụ trong <cite>{eventById[event].work}</cite></h4>
          <p>{example}</p>
          <div className="glossary-links">
            <button type="button" onClick={() => openEvent(event)} aria-label={`Mở sự kiện minh họa cho ${name}`}>Mở sự kiện <Icon name="arrowUpRight" /></button>
            <a href={source[1]} target="_blank" rel="noreferrer">{source[0]} <Icon name="arrowUpRight" /></a>
          </div>
        </div>
      </article>)}</div>
    </section>
  </>;
}
