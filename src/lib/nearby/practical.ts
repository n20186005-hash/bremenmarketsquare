import type { Locale, Place } from './index';

export const guide = {
  zh: {
    intro: '游览概览', features: '景区特色', history: '发现魅力', category: '景点类型',
    duration: '建议停留', durationQuestion: '这站建议留多久？', durationUnit: ' 分钟',
    durationNote: '这是游览时间，可另留交通、排队和预约场次的时间。',
    details: '查看当日安排', finish: '交通指南', next: '更多周边专页',
    rating: '查看游客评分', reviewDate: '评分快照', localReview: '查看景点的 Tripadvisor 评价',
    types: { walk: '公共街区与步道', exterior: '外观观赏 · 历史地标', church: '教堂', museum: '博物馆与展馆', tour: '导览参观', event: '文化演出与活动', park: '公共公园', transit: '历史交通建筑', chimes: '整点演奏 · 建筑地标' },
  },
  en: {
    intro: 'Visit overview', features: 'Highlights', history: 'History and architecture', category: 'Type of sight',
    duration: 'Suggested visit', durationQuestion: 'How much time should I allow?', durationUnit: ' min',
    durationNote: 'Allow extra time for travel, queues and scheduled entry.',
    details: 'Check the day’s visitor information', finish: 'Address and map', next: 'More nearby guides',
    rating: 'See visitor ratings', reviewDate: 'Rating snapshot', localReview: 'Read reviews on Tripadvisor',
    types: { walk: 'Public streets and walking paths', exterior: 'Historic landmark · exterior viewing', church: 'Church', museum: 'Museum or gallery', tour: 'Guided visit', event: 'Performances and events', park: 'Public park', transit: 'Historic transport building', chimes: 'Timed chimes · architectural landmark' },
  },
  de: {
    intro: 'Besuch im Überblick', features: 'Besondere Merkmale', history: 'Geschichte und Architektur', category: 'Art des Ziels',
    duration: 'Empfohlene Besuchsdauer', durationQuestion: 'Wie viel Zeit sollte ich einplanen?', durationUnit: ' Min.',
    durationNote: 'Plane für Anreise, Wartezeit und feste Einlasszeiten zusätzliche Zeit ein.',
    details: 'Besuchshinweise für den Tag', finish: 'Adresse und Karte', next: 'Weitere Ausflugsziele in der Nähe',
    rating: 'Gästebewertungen ansehen', reviewDate: 'Stand der Bewertungsübersicht', localReview: 'Bewertungen auf Tripadvisor lesen',
    types: { walk: 'Öffentliche Straßen und Spazierwege', exterior: 'Historisches Wahrzeichen · Außenansicht', church: 'Kirche', museum: 'Museum oder Galerie', tour: 'Geführte Besichtigung', event: 'Aufführungen und Veranstaltungen', park: 'Öffentlicher Park', transit: 'Historisches Verkehrsgebäude', chimes: 'Glockenspiel zu festen Zeiten · Baudenkmal' },
  },
} as const;

const parkSlugs = new Set(['wallanlagen', 'buergerpark', 'rhododendron-park', 'knoops-park']);
const exteriorSlugs = new Set(['roland', 'town-musicians', 'schuetting', 'muehle-am-wall', 'wasserturm-auf-dem-werder']);

export function sightType(place: Place, locale: Locale) {
  const labels = guide[locale].types;
  if (parkSlugs.has(place.slug)) return labels.park;
  if (exteriorSlugs.has(place.slug)) return labels.exterior;
  switch (place.kind) {
    case 'out': return labels.walk;
    case 'outside': return labels.exterior;
    case 'rail': return labels.transit;
    case 'church': return labels.church;
    case 'chimes': return labels.chimes;
    case 'tour': return labels.tour;
    case 'event': return labels.event;
    default: return labels.museum;
  }
}
