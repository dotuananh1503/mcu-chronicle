import organizationData from './organizations.json';
import { events } from '../events/index.js';

export const organizations = organizationData;
export const organizationById = Object.fromEntries(organizations.map(organization => [organization.id, organization]));
export const organizationsByEvent = Object.fromEntries(events.map(event => [
  event.id, organizations.filter(organization => organization.events.includes(event.id)),
]));
