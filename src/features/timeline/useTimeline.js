import { useCallback, useDeferredValue, useMemo, useState } from 'react';
import { characterById } from '../../data/characters/index.js';
import { events } from '../../data/events/index.js';
import { themes } from '../../data/events/themes.js';
import { organizationsByEvent } from '../../data/organizations/index.js';
import { toggleSaved, useStored } from '../../shared/hooks/useStored.js';
import { normalize } from '../../shared/lib/normalize.js';

const defaultFilters = { query: '', branch: 'all', priority: false, unwatched: false };
const eventSearch = Object.fromEntries(events.map(event => [event.id, normalize([
  event.title, event.work, event.date, event.year, event.summary, ...event.details, event.context, event.impact, event.universe,
  ...event.people.flatMap(id => [characterById[id]?.name, characterById[id]?.real]),
  ...organizationsByEvent[event.id].flatMap(organization => [organization.name, ...organization.aliases]),
].join(' '))]));

export function useTimeline() {
  const [savedTheme, setTheme] = useStored('mcu-theme', 'infinity');
  const [timelineOrder, setTimelineOrder] = useStored('mcu-timeline-order', 'story');
  const [watched, setWatched] = useStored('mcu-watched', []);
  const [filters, setFilterState] = useState(defaultFilters);
  const eventQuery = useDeferredValue(filters.query);
  const theme = Object.hasOwn(themes, savedTheme) ? savedTheme : 'infinity';
  const byReleaseYear = timelineOrder === 'release';
  const storyEvents = useMemo(() => events.filter(event => event.theme === theme).sort((a, b) => a.order - b.order), [theme]);
  const orderedEvents = useMemo(() => byReleaseYear ? [...storyEvents].sort((a, b) => a.year - b.year || a.order - b.order) : storyEvents,
    [byReleaseYear, storyEvents]);
  const branches = useMemo(() => [...new Set(storyEvents.map(event => event.branch))], [storyEvents]);
  const people = useMemo(() => new Set(orderedEvents.flatMap(event => event.people)).size, [orderedEvents]);
  const watchedFilter = filters.unwatched ? watched : null;
  const filtered = useMemo(() => {
    const query = normalize(eventQuery.trim());
    return orderedEvents.filter(event => (filters.branch === 'all' || event.branch === filters.branch)
      && (!filters.priority || event.priority === 3) && !watchedFilter?.includes(event.id) && eventSearch[event.id].includes(query));
  }, [orderedEvents, filters.branch, filters.priority, eventQuery, watchedFilter]);
  const count = orderedEvents.filter(event => watched.includes(event.id)).length;
  const nextEvent = count > 0 ? orderedEvents.find(event => !watched.includes(event.id) && event.branch !== 'Tương lai') : null;
  const setFilters = patch => setFilterState(previous => ({ ...previous, ...patch }));
  const resetFilters = () => setFilterState(defaultFilters);
  const toggle = useCallback(id => toggleSaved(setWatched, id), [setWatched]);

  return {
    theme, setTheme, byReleaseYear, setTimelineOrder, watched, toggle,
    total: orderedEvents.length, filtered, branches, count, people, nextEvent,
    filters, setFilters, resetFilters, pending: eventQuery !== filters.query,
  };
}
