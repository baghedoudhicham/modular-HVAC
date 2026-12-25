import { routes } from './content.js';

export const areas = {
  unknown: 'Not sure yet',
  room: 'One room',
  level: 'One floor',
  whole: 'Whole home',
};
export const timings = {
  new: 'Started recently',
  recurring: 'Keeps happening',
  planning: 'Planning ahead',
};

/** Authored, finite-state routing for a fictional demo. No diagnosis, prices, calls or bookings. */
export function buildComfortPlan({ concern = 'warm', area = 'unknown', timing = 'new', hazard = false } = {}) {
  if (hazard) {
    return { status: 'urgent_handoff', summary: 'Possible immediate hazard', next: 'Leave the area if you suspect a gas leak, fire or another immediate danger. Contact the appropriate local emergency service or utility provider.', note: 'This demonstration cannot provide emergency assistance.', href: null };
  }
  const route = Object.hasOwn(routes, concern) ? routes[concern] : routes.warm;
  const areaKey = Object.hasOwn(areas, area) ? area : 'unknown';
  const timingKey = Object.hasOwn(timings, timing) ? timing : 'new';
  const areaLabel = areas[areaKey];
  const timingLabel = timings[timingKey];
  const [destination, hash] = route.contactHref.split('#');
  const query = new URLSearchParams({ area: areaKey, timing: timingKey });
  const href = destination + (destination.includes('?') ? '&' : '?') + query + '#' + hash;
  const next = route.intent === 'estimate'
    ? 'Ask for an in-home assessment and professional sizing before choosing equipment.'
    : 'Describe where and when the comfort issue occurs so a professional can assess it.';
  return { status: 'request_preview', summary: [route.title, areaLabel, timingLabel].join(' · '), next, note: 'A starting point, not a diagnosis or confirmed appointment.', href };
}
