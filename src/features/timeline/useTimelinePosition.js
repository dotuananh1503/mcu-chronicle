import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export function useTimelinePosition(events) {
  const trackRef = useRef(null);
  const [activeId, setActiveId] = useState(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || !events.length) return;
    const items = Array.from(track.querySelectorAll('.timeline-item'));
    const rail = track.querySelector('.timeline-rail');
    const firstNode = items[0].querySelector('.rail-node');
    let frame = 0;
    let readingLine;
    let stops;
    let length;
    let currentId;

    function update() {
      frame = 0;
      const viewport = track.getBoundingClientRect();
      const atEnd = viewport.bottom <= window.innerHeight
        && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      const readingPosition = atEnd ? stops.at(-1) : readingLine - viewport.top;
      const distance = Math.min(length, Math.max(0, readingPosition - stops[0]));
      rail.style.setProperty('--rail-progress', length ? distance / length : 0);
      rail.style.setProperty('--rail-position', `${distance}px`);
      rail.toggleAttribute('data-reading', distance > 0 && distance < length);

      let firstAfter = 0;
      let end = stops.length;
      while (firstAfter < end) {
        const center = Math.floor((firstAfter + end) / 2);
        if (stops[center] <= readingPosition) firstAfter = center + 1;
        else end = center;
      }
      const nextId = events[Math.max(0, firstAfter - 1)].id;
      if (nextId !== currentId) {
        currentId = nextId;
        setActiveId(nextId);
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function measure() {
      const viewportPadding = getComputedStyle(document.documentElement).scrollPaddingTop;
      const itemMargin = getComputedStyle(items[0]).scrollMarginTop;
      const nodeCenter = firstNode.offsetTop + firstNode.offsetHeight / 2;
      readingLine = (parseFloat(viewportPadding) || 0) + (parseFloat(itemMargin) || 0) + nodeCenter + 4;
      stops = items.map(item => item.offsetTop + nodeCenter);
      length = stops.at(-1) - stops[0];
      rail.style.setProperty('--rail-start', `${stops[0]}px`);
      rail.style.setProperty('--rail-length', `${length}px`);
    }

    function resize() {
      measure();
      schedule();
    }

    measure();
    update();
    const observer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    observer?.observe(track);
    items.forEach(item => observer?.observe(item));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
    };
  }, [events]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute('data-revealed', '');
        observer.unobserve(target);
      }
    }, { rootMargin: '0px 0px 16px 0px' });
    track.querySelectorAll('.timeline-item:not([data-revealed])').forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, [events]);

  return [trackRef, Math.max(0, events.findIndex(event => event.id === activeId))];
}
