import { characterById } from '../../data/characters/index.js';
import { eventById } from '../../data/events/index.js';
import { organizationById } from '../../data/organizations/index.js';

const archives = {
  character: { page: 'characters', records: characterById },
  event: { page: 'timeline', records: eventById },
  organization: { page: 'organizations', records: organizationById },
};

export function readRecordLink(hash) {
  const match = /^#ho-so\/(character|event|organization)\/([a-z0-9-]+)$/.exec(hash);
  if (!match) return null;
  const [, type, id] = match;
  const archive = archives[type];
  return Object.hasOwn(archive.records, id) ? { type, id, page: archive.page } : null;
}

export function recordLink(type, id) {
  const url = new URL(window.location.href);
  url.hash = `ho-so/${type}/${id}`;
  return url.href;
}
