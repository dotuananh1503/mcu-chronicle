import React, { useEffect, useRef } from 'react';
import { Icon } from '../shared/components/Icon.jsx';
import { scrollToTop } from '../shared/lib/scroll.js';
import { Brand } from './Brand.jsx';
import { pages } from './pages.js';

export function Header({ view, navigate, home, jump, onSearch, searchOpen }) {
  const progress = useRef(null);
  const backToTop = useRef(null);
  useEffect(() => {
    let frame;
    function update() {
      frame = undefined;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const amount = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progress.current?.style.setProperty('--scroll-progress', amount);
      backToTop.current?.toggleAttribute('data-visible', window.scrollY > Math.max(400, window.innerHeight * .7));
      backToTop.current?.style.setProperty('--scroll-turn', `${amount}turn`);
    }
    function schedule() {
      frame ??= requestAnimationFrame(update);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = 'ResizeObserver' in window ? new ResizeObserver(schedule) : null;
    observer?.observe(document.body);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <><header className="topbar">
    <div className="shell top-inner">
      <Brand onClick={home} />
      <nav aria-label="Điều hướng chính">{Object.entries(pages).map(([id, page]) => <button key={id} onClick={() => navigate(id)} aria-current={view === id ? 'page' : undefined}>
        <Icon name={page.icon} /><span>{page.title}</span>
      </button>)}</nav>
      <div className="header-actions">
        <button className="header-search" id="archive-search-trigger" onClick={event => onSearch(event.currentTarget)} aria-label="Tra cứu toàn bộ kho hồ sơ"
          aria-haspopup="dialog" aria-expanded={searchOpen} aria-keyshortcuts="Control+K Meta+K">
          <Icon name="search" /><span>Tra cứu</span>
        </button>
        <button className="road-link" onClick={() => jump('doomsday')}><span />Road to Doomsday <Icon name="arrowUpRight" /></button>
      </div>
    </div>
    <div className="scroll-progress" ref={progress} />
  </header>
    <button className="floating-top" ref={backToTop} onClick={scrollToTop} aria-label="Về đầu trang" title="Về đầu trang"><Icon name="arrowUp" /></button>
  </>;
}
