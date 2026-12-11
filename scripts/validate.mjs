import fs from 'node:fs';
import { glossary } from '../src/data/glossary.js';
import { parseRows } from '../src/data/parse-rows.js';

const read = path => parseRows(fs.readFileSync(new URL(path, import.meta.url), 'utf8'));
const events = read('../src/data/events/events.txt');
const chars = read('../src/data/characters/characters.txt');
const ids = new Set(chars.map(character => character[0]));
const errors = [];
for(const [rows,len,label] of [[events,16,'event'],[chars,9,'character']]){const seen=new Set();for(const r of rows){if(r.length!==len)errors.push(`${label} ${r[0]} columns ${r.length}`);if(seen.has(r[0]))errors.push(`duplicate ${r[0]}`);seen.add(r[0]);}}
for(const e of events){for(const id of e[12].split(','))if(!ids.has(id))errors.push(`${e[0]} missing character ${id}`);if(!['infinity','multi','xmen'].includes(e[1]))errors.push(`bad theme ${e[0]}`)}
const eventIds = new Set(events.map(event => event[0]));
const glossaryNames = new Set();
for (const { name, translation, definition, example, event, source } of glossary) {
  if (!name?.trim() || glossaryNames.has(name) || !translation?.trim() || !definition?.trim() || !example?.trim()) {
    errors.push(`${name} has an invalid or duplicate glossary entry`);
  }
  glossaryNames.add(name);
  if (!eventIds.has(event) || !source?.[0]?.trim() || !source?.[1]?.startsWith('https://')) {
    errors.push(`${name} needs a valid example event and source`);
  }
}
const characterDetails = read('../src/data/characters/character-details.txt');
const detailedIds = new Set();
let biographySteps = 0;
for (const [id, journey, abilities, ...extra] of characterDetails) {
  if (!ids.has(id) || detailedIds.has(id)) errors.push(`${id} has an invalid or duplicate character detail`);
  detailedIds.add(id);
  const stages = journey?.split('~').map(stage => stage.trim()) ?? [];
  const powerDetails = abilities?.split('~').map(detail => detail.trim()) ?? [];
  if (extra.length || stages.length < 3 || powerDetails.length < 2 || [...stages, ...powerDetails].some(part => !part) || new Set(stages).size !== stages.length) {
    errors.push(`${id} is missing biography or ability details`);
  }
  biographySteps += stages.length;
}
for (const id of ids) if (!detailedIds.has(id)) errors.push(`${id} has no expanded profile`);

const organizations = JSON.parse(fs.readFileSync(new URL('../src/data/organizations/organizations.json', import.meta.url), 'utf8'));
const organizationIds = new Set();
for (const organization of organizations) {
  const { id, name, kind, scope, summary, history, methods, people, events: relatedEvents, sources } = organization;
  if (!id || organizationIds.has(id) || !name || !kind || !scope || !summary) errors.push(`Invalid organization ${id}`);
  organizationIds.add(id);
  if (history.length < 2 || methods.length < 2 || [...history, ...methods].some(detail => !detail.trim())) {
    errors.push(`${id} needs history and operations details`);
  }
  if (!Object.keys(people).length || !relatedEvents.length) errors.push(`${id} needs related characters and events`);
  for (const [characterId, role] of Object.entries(people)) {
    if (!ids.has(characterId) || !role.trim()) errors.push(`${id} has an invalid character role ${characterId}`);
  }
  for (const eventId of relatedEvents) if (!eventIds.has(eventId)) errors.push(`${id} links to an invalid event ${eventId}`);
  if (!sources.length || sources.some(([title, url]) => !title?.trim() || !url?.startsWith('https://'))) {
    errors.push(`${id} needs credited sources`);
  }
}
console.log(`${detailedIds.size} expanded character profiles, ${biographySteps} biography steps; ${organizationIds.size} organizations`);
console.log(`${glossaryNames.size} glossary entries with linked examples`);

const contexts = read('../src/data/events/event-context.txt');
const seenContexts = new Set();
for (const row of contexts) {
  const [id, context, related] = row;
  if (row.length !== 3 || !context || !related) errors.push(`${id} incomplete event context`);
  if (!eventIds.has(id) || seenContexts.has(id)) errors.push(`${id} invalid or duplicate event context`);
  seenContexts.add(id);
  for (const relatedId of related?.split(',') || []) {
    if (id === relatedId || !eventIds.has(relatedId)) errors.push(`${id} invalid related event ${relatedId}`);
  }
}
for (const id of eventIds) if (!seenContexts.has(id)) errors.push(`${id} missing event context`);
const stills = JSON.parse(fs.readFileSync(new URL('../src/data/events/film-stills.json', import.meta.url), 'utf8').replace(/^\uFEFF/, ''));
for (const [id, entries] of Object.entries(stills)) {
  if (!eventIds.has(id)) errors.push(`${id} film still without an event`);
  for (const { url, source, credit, alt } of entries) {
    if (!url?.startsWith('https://') || !source?.startsWith('https://') || !credit || !alt) errors.push(`${id} incomplete film still`);
  }
}
console.log(`${contexts.length} context notes, ${Object.values(stills).flat().length} credited film stills`);
const portraits = JSON.parse(fs.readFileSync(new URL('../src/data/characters/character-portraits.json', import.meta.url), 'utf8'));
const portraitOwners = new Map();
for (const [id, portrait] of Object.entries(portraits)) {
  if (!ids.has(id)) errors.push(`${id} portrait without a character`);
  for (const { url, source, credit } of [portrait, portrait.alternate].filter(Boolean)) {
    if (!url?.startsWith('https://') || !source?.startsWith('https://') || !credit) {
      errors.push(`${id} incomplete portrait credit`);
      continue;
    }
    const asset = new URL(url);
    const key = asset.searchParams.get('url') || `${asset.hostname}${asset.pathname}`;
    const owner = portraitOwners.get(key);
    if (owner && owner !== id) errors.push(`${id} and ${owner} share a portrait asset`);
    portraitOwners.set(key, id);
  }
}
console.log(`${Object.keys(portraits).length} character portraits, ${chars.length - Object.keys(portraits).length} using the portrait placeholder`);
console.log(`${events.length} events; ${chars.length} characters; ${new Set(events.map(e=>e[7])).size} media IDs; ${events.reduce((n,e)=>n+e[14].split('~').length,0)} detail bullets`);for(const t of ['infinity','multi','xmen'])console.log(t,events.filter(e=>e[1]===t).length);if(errors.length){console.error(errors.join('\n'));process.exitCode=1}else console.log('Data validation passed.');
