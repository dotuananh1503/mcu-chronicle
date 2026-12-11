import eventText from './events.txt?raw';
import contextText from './event-context.txt?raw';
import stills from './film-stills.json';
import media from '../media/media.json';
import enriched from '../media/enriched.json';
import { parseRows } from '../parse-rows.js';
import { sources } from '../sources.js';

const unique = values => [...new Set(values.filter(Boolean))];

const eventSources = { encore: sources.encore, visionquest: sources.visionquest, brandnewday: sources.jean, doomsday: sources.cast };
const contexts = Object.fromEntries(parseRows(contextText).map(([id, context, related]) => [id, { context, related: related.split(',') }]));
const rawEvents = parseRows(eventText).map(([id, theme, order, date, title, work, year, tmdb, poster, universe, branch, priority, people, summary, details, impact]) => {
  const extra = enriched.events[id];
  const filmStills = stills[id] || [];
  const posterUrl = extra?.poster || (poster && `https://image.tmdb.org/t/p/w780${poster}`);
  return {
    id, theme, order: +order, date, title, work, year: +year, tmdb, universe, branch, priority: +priority,
    people: people.split(','), summary, details: details.split('~'), impact,
    poster: posterUrl?.replace(/^https:\/\/image\.tmdb\.org\/t\/p\/w500\//, 'https://image.tmdb.org/t/p/w780/'),
    ...contexts[id], filmStills,
    images: unique([...filmStills.map(still => still.url), ...(media.events[id] || []), ...(extra?.images || [])]),
    source: eventSources[id] || (theme === 'xmen' ? sources.fox : sources.official),
  };
});

export const events = rawEvents.map(event => {
  if (event.images.length || event.poster) return event;
  const sameWork = rawEvents.find(candidate => candidate.tmdb === event.tmdb && (candidate.images.length || candidate.poster));
  return sameWork ? { ...event, images: sameWork.images, poster: sameWork.poster } : event;
});
export const eventById = Object.fromEntries(events.map(event => [event.id, event]));
