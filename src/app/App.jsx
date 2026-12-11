import React, { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { characterById } from '../data/characters/index.js';
import { eventById } from '../data/events/index.js';
import { themes } from '../data/events/themes.js';
import { organizationById } from '../data/organizations/index.js';
import { CharacterRecord } from '../features/records/CharacterRecord.jsx';
import { EventRecord } from '../features/records/EventRecord.jsx';
import { Modal } from '../features/records/Modal.jsx';
import { OrganizationRecord } from '../features/records/OrganizationRecord.jsx';
import { readRecordLink } from '../features/records/record-link.js';
import { Hero } from '../features/timeline/Hero.jsx';
import { ThemeSwitch } from '../features/timeline/ThemeSwitch.jsx';
import { Timeline } from '../features/timeline/Timeline.jsx';
import { useTimeline } from '../features/timeline/useTimeline.js';
import { Icon } from '../shared/components/Icon.jsx';
import { toggleSaved, useStored } from '../shared/hooks/useStored.js';
import { scrollToElement, scrollToTop } from '../shared/lib/scroll.js';
import { Brand } from './Brand.jsx';
import { Header } from './Header.jsx';
import { PageHeader } from './PageHeader.jsx';
import { pages } from './pages.js';

const CharacterArchive = lazy(() => import('../features/archives/CharacterArchive.jsx'));
const Atlas = lazy(() => import('../features/archives/Atlas.jsx'));
const ArchiveSearch = lazy(() => import('../features/search/ArchiveSearch.jsx'));
const ReferenceArchive = lazy(() => import('../features/archives/ReferenceArchive.jsx'));

export function App() {
  const [initialRecord] = useState(() => readRecordLink(window.location.hash));
  const {
    theme, setTheme, byReleaseYear, setTimelineOrder, watched, toggle,
    total, filtered, branches, count, people, nextEvent,
    filters, setFilters, resetFilters, pending,
  } = useTimeline();
  const [favorites, setFavorites] = useStored('mcu-favorites', []);
  const [view, setView] = useState(initialRecord?.page ?? 'timeline');
  const [records, setRecords] = useState(initialRecord ? [initialRecord] : []);
  const [scrollRequest, setScrollRequest] = useState(null);
  const [glossaryTarget, setGlossaryTarget] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchOrigin = useRef(null);
  const activeRecordLink = useRef(initialRecord);
  const close = useCallback(() => {
    setRecords([]);
    activeRecordLink.current = null;
    if (readRecordLink(window.location.hash)) {
      const url = new URL(window.location.href);
      url.hash = '';
      window.history.replaceState(window.history.state, '', url);
    }
  }, []);
  const back = useCallback(() => setRecords(stack => stack.slice(0, -1)), []);
  const openSearch = useCallback((trigger = document.activeElement) => {
    searchOrigin.current = trigger;
    setSearchOpen(true);
  }, []);
  const closeSearch = useCallback(() => {
    setSearchOpen(false);
    requestAnimationFrame(() => {
      const origin = searchOrigin.current;
      const target = origin instanceof HTMLElement && origin !== document.body && origin.isConnected ? origin : document.getElementById('archive-search-trigger');
      target?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    function followRecordLink() {
      const record = readRecordLink(window.location.hash);
      if (record) {
        setSearchOpen(false);
        setGlossaryTarget(null);
        setView(record.page);
        setScrollRequest({});
        setRecords([record]);
      } else if (activeRecordLink.current) {
        setRecords([]);
      }
      activeRecordLink.current = record;
    }
    window.addEventListener('hashchange', followRecordLink);
    return () => window.removeEventListener('hashchange', followRecordLink);
  }, []);

  useEffect(() => {
    function onShortcut(event) {
      if (!event.defaultPrevented && !event.altKey && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !searchOpen && !records.length) {
        event.preventDefault();
        openSearch();
      }
    }
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, [openSearch, searchOpen, records.length]);

  useLayoutEffect(() => {
    if (!scrollRequest) return;
    if (scrollRequest.target) {
      if (!document.getElementById(scrollRequest.target)) return;
      scrollToElement(scrollRequest.target, true);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    setScrollRequest(null);
  }, [scrollRequest, filtered]);

  function choose(id) {
    if (view === 'timeline' && theme === id) return;
    setTheme(id);
    setView('timeline');
    resetFilters();
  }

  function navigate(next) {
    if (next === view) {
      setScrollRequest({});
      return;
    }
    setView(next);
    setGlossaryTarget(null);
    setFilters({ query: '', priority: false });
    setScrollRequest({});
  }

  function jump(id) {
    const event = eventById[id];
    if (!event) return;
    setTheme(event.theme);
    setView('timeline');
    resetFilters();
    close();
    setScrollRequest({ target: `event-${id}` });
  }

  function home() {
    setTheme('infinity');
    setView('timeline');
    resetFilters();
    setScrollRequest({});
  }

  const openRecord = useCallback((type, id) => setRecords(stack => {
    const current = stack.at(-1);
    return current?.type === type && current.id === id ? stack : [...stack, { type, id }];
  }), []);
  const openCharacter = useCallback(id => openRecord('character', id), [openRecord]);
  const openEvent = useCallback(id => openRecord('event', id), [openRecord]);
  const openOrganization = useCallback(id => openRecord('organization', id), [openRecord]);
  function selectSearchResult({ type, id }) {
    setSearchOpen(false);
    if (type === 'glossary') {
      setView('atlas');
      setScrollRequest(null);
      setGlossaryTarget({ id });
    } else {
      openRecord(type, id);
    }
  }
  const modal = records.at(-1);
  const character = modal?.type === 'character' ? characterById[modal.id] : null;
  const event = modal?.type === 'event' ? eventById[modal.id] : null;
  const organization = modal?.type === 'organization' ? organizationById[modal.id] : null;
  const recordTitle = character?.name || event?.title || organization?.name;

  useEffect(() => {
    const title = recordTitle || (view === 'timeline' ? themes[theme].title : pages[view].title);
    document.title = `${title} · MCU Chronicle`;
  }, [recordTitle, view, theme]);

  return <div className={`app theme-${theme}`}>
    <a className="skip-link" href="#main">Đến nội dung chính</a>
    <Header view={view} navigate={navigate} home={home} jump={jump} onSearch={openSearch} searchOpen={searchOpen} />
    <main id="main" tabIndex={-1} key={view} className="page-transition">
      {view === 'timeline' ? <>
        <Hero key={theme} theme={theme} count={count} total={total} people={people} onExplore={() => scrollToElement('chronology')}
          nextEvent={nextEvent} onContinue={jump} />
        <div className="shell timeline-shell">
          <ThemeSwitch theme={theme} choose={choose} watched={watched} />
          <Timeline key={theme} theme={theme} total={total} filtered={filtered} branches={branches} count={count} watched={watched} toggle={toggle}
            openEvent={openEvent} openCharacter={openCharacter} filters={filters} setFilters={setFilters} pending={pending}
            byReleaseYear={byReleaseYear} setTimelineOrder={setTimelineOrder} reset={resetFilters} />
        </div>
      </> : view === 'characters' ? <Suspense fallback={<div className="shell page-body" role="status">Đang tải hồ sơ nhân vật…</div>}>
        <CharacterArchive favorites={favorites} openCharacter={openCharacter} />
      </Suspense> : <>
        <PageHeader page={view} />
        <div className="shell page-body">
          {view === 'atlas' ? <Suspense fallback={<p role="status">Đang tải bản đồ đa vũ trụ…</p>}>
            <Atlas jump={jump} openEvent={openEvent} termTarget={glossaryTarget} />
          </Suspense> : <Suspense fallback={<p role="status">Đang tải {pages[view].title.toLowerCase()}…</p>}>
            <ReferenceArchive page={view} openOrganization={openOrganization} />
          </Suspense>}
        </div>
      </>}
    </main>
    <footer className="footer"><div className="shell footer-inner">
      <Brand onClick={home} />
      <div><p>Fan project · Hồ sơ cập nhật 10/12/2026 · Có spoiler</p><small>Hình ảnh thuộc Marvel, Disney, 20th Century Studios và các chủ sở hữu tương ứng.</small></div>
      <button className="button secondary" onClick={scrollToTop}>Về đầu <Icon name="arrowUp" /></button>
    </div></footer>
    {searchOpen && <Suspense fallback={null}><ArchiveSearch onClose={closeSearch} onSelect={selectSearchResult} /></Suspense>}
    <Modal recordKey={modal && `${modal.type}:${modal.id}`} recordId={modal?.id} kind={modal?.type} label={recordTitle}
      depth={records.length} close={close} back={back}>
      {character && <CharacterRecord character={character} favorite={favorites.includes(character.id)} onFavorite={() => toggleSaved(setFavorites, character.id)} openEvent={openEvent} openOrganization={openOrganization} />}
      {event && <EventRecord event={event} openCharacter={openCharacter} openEvent={openEvent} openOrganization={openOrganization} jump={jump} watched={watched.includes(event.id)} toggle={() => toggle(event.id)} />}
      {organization && <OrganizationRecord organization={organization} openCharacter={openCharacter} openEvent={openEvent} />}
    </Modal>
  </div>;
}
