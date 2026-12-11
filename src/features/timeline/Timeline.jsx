import React, { useEffect, useRef, useState } from 'react';
import { themes } from '../../data/events/themes.js';
import { Empty } from '../../shared/components/Empty.jsx';
import { Icon } from '../../shared/components/Icon.jsx';
import { SearchField } from '../../shared/components/SearchField.jsx';
import { themeIcons } from '../../shared/components/artwork-icons.js';
import { scrollToElement } from '../../shared/lib/scroll.js';
import { EventCard } from './EventCard.jsx';
import { useTimelinePosition } from './useTimelinePosition.js';

function ChapterIndex({ filtered, count, total, watched, activeIndex, byReleaseYear }) {
  const [expanded, setExpanded] = useState(false);
  const list = useRef(null);
  const disclosure = useRef(null);
  const panel = useRef(null);
  const active = filtered[activeIndex];

  useEffect(() => {
    const container = list.current;
    const row = container?.querySelector('[aria-current="location"]');
    if (!row || !container.clientHeight) return;
    const bounds = container.getBoundingClientRect();
    const current = row.getBoundingClientRect();
    if (current.top < bounds.top || current.bottom > bounds.bottom) {
      container.scrollBy({
        top: current.top - bounds.top - (bounds.height - current.height) / 2,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    }
  }, [active.id, expanded, filtered]);

  return <aside className="chapter-index" aria-label="Mục lục timeline" data-expanded={expanded || undefined}
    onKeyDown={event => {
      if (event.key === 'Escape' && expanded && disclosure.current?.offsetWidth) {
        setExpanded(false);
        disclosure.current.focus();
      }
    }}
    onBlur={event => {
      if (expanded && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
    }}>
    <button ref={disclosure} className="index-disclosure" aria-expanded={expanded} aria-controls="chapter-panel" onClick={event => {
      const button = event.currentTarget;
      button.focus({ preventScroll: true });
      setExpanded(!expanded);
      if (!expanded) {
        const bounds = button.getBoundingClientRect();
        const stickyTop = parseFloat(getComputedStyle(button.closest('.chapter-index')).top);
        if (bounds.bottom + panel.current.offsetHeight + 14 > window.innerHeight && bounds.top > stickyTop) {
          window.scrollBy({
            top: bounds.top - stickyTop,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          });
        }
      }
    }}>
      <span className="index-icon"><Icon name="timeline" /></span>
      <span className="index-disclosure-text"><strong>Mục lục</strong><small key={active.id}>{byReleaseYear ? active.year : active.date} · {active.title}</small></span>
      <span className="index-counter" aria-hidden="true">{activeIndex + 1}/{filtered.length}</span>
      <Icon name="chevron" />
    </button>
    <div id="chapter-panel" className="index-inner" ref={panel}>
      <div className="index-heading"><span className="index-icon"><Icon name="timeline" /></span><h3>Mục lục</h3><span className="index-counter" aria-label={`Mốc ${activeIndex + 1} trên ${filtered.length}`}>{activeIndex + 1}/{filtered.length}</span></div>
      <div className="index-meter"><span>Tiến độ xem</span><strong>{count} / {total}</strong><progress value={count} max={total} aria-label="Tiến độ xem" /></div>
      <ol ref={list}>
        {filtered.map((event, index) => <li key={event.id}>
          <button aria-current={index === activeIndex ? 'location' : undefined} data-passed={index < activeIndex || undefined} onClick={() => {
            setExpanded(false);
            scrollToElement(`event-${event.id}`, true);
          }}>
            <span className="index-marker" aria-hidden="true">{watched.includes(event.id) && <Icon name="check" />}</span>
            <span className="index-entry"><small>{byReleaseYear ? event.year : event.date}</small><span>{event.title}</span></span>
            <Icon name="arrowUpRight" className="index-arrow" />
          </button>
        </li>)}
      </ol>
    </div>
  </aside>;
}

export function Timeline({ theme, total, filtered, branches, count, watched, toggle, openEvent, openCharacter, filters, setFilters, pending, reset, byReleaseYear, setTimelineOrder }) {
  const { query, branch, priority, unwatched } = filters;
  const [trackRef, activeIndex] = useTimelinePosition(filtered);
  return <div className="timeline-view" id="chronology">
    <div className="section-head timeline-heading">
      <div><p className="eyebrow"><Icon name={themeIcons[theme]} />{themes[theme].title}</p><h2>Dòng thời gian</h2></div>
      <div className="timeline-counts"><span className="result-count" role="status"><span key={filtered.length}>{filtered.length} / {total} sự kiện</span></span><p className="spoiler-note"><Icon name="alert" /> Có spoiler</p></div>
    </div>
    {theme === 'xmen' && <div className="branch-map"><Icon name="mutant" /><span><b>1962 · First Class</b><Icon name="arrowRight" /><b>1973 · Days of Future Past</b><Icon name="arrowRight" /> Nhánh gốc / thay đổi</span><p>Logan và Deadpool có liên kết lỏng với hai nhánh chính.</p></div>}
    <div className="timeline-order" role="group" aria-label="Thứ tự dòng thời gian">
      <button className="timeline-order-option" aria-pressed={!byReleaseYear} onClick={() => setTimelineOrder('story')}><Icon name="timeline" /> Niên đại trong truyện</button>
      <button className="timeline-order-option" aria-pressed={byReleaseYear} onClick={() => setTimelineOrder('release')}><Icon name="film" /> Năm phát hành</button>
    </div>
    <div className="filters">
      <SearchField label="Tìm sự kiện" placeholder="Tìm sự kiện, phim, nhân vật…" value={query} onChange={value => setFilters({ query: value })} />
      <label className="filter-select"><select aria-label="Lọc giai đoạn" value={branch} onChange={e => setFilters({ branch: e.target.value })}>
        <option value="all">Tất cả giai đoạn</option>{branches.map(name => <option key={name}>{name}</option>)}
      </select><Icon name="chevron" /></label>
      <button className="button secondary toggle" aria-pressed={priority} onClick={() => setFilters({ priority: !priority })}><Icon name="star" />Trọng điểm</button>
      <button className="button secondary toggle" aria-pressed={unwatched} onClick={() => setFilters({ unwatched: !unwatched })}><Icon name="clock" />Chưa xem</button>
    </div>
    {filtered.length ? <div className="timeline-layout" aria-busy={pending}>
      <ChapterIndex filtered={filtered} count={count} total={total} watched={watched} activeIndex={activeIndex} byReleaseYear={byReleaseYear} />
      <div className="timeline" ref={trackRef}>
        <div className="timeline-rail" aria-hidden="true"><span /></div>
        {filtered.map((event, index) => <EventCard key={event.id} event={event} openCharacter={openCharacter} openEvent={openEvent} byReleaseYear={byReleaseYear}
          watched={watched.includes(event.id)} toggle={toggle} position={index === activeIndex ? 'active' : index < activeIndex ? 'passed' : undefined} />)}
      </div>
    </div> : <Empty onReset={reset}>Không tìm thấy sự kiện phù hợp.</Empty>}
  </div>;
}
