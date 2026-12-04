import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import { absoluteUrl } from '@/lib/site';
import data from './places.json';

export type Locale = (typeof routing.locales)[number];
export type Place = (typeof data)[number];
export const places = data;

export const copy = {
  zh: {
    title: '不来梅市场广场周边景点', intro: '从市场广场出发，把老城教堂、砖砌街巷、威悉河岸和博物馆串成自己的路线。',
    home: '市场广场', nearby: '周边景点', homeNearby: '周边游览', center: '老城与河岸', beyond: '公园与城区', basic: '基础信息',
    address: '地址', operator: '管理主体', hours: '开放时间', tickets: '门票价格', transport: '交通方式',
    stop: '公共交通站点', directions: '查看公共交通路线', walking: '查看步行路线', map: '在地图上查看', photos: '实景照片', attribution: '照片信息',
    about: '关于', history: '历史、建筑与看点', visit: '游览建议', route: '游览路线', reviews: '评分与游客评价', ratings: '在 Google 地图查看评分与评价',
    reviewsPrompt: '在评价里留意游客对排队、步行距离和参观时段的反馈，再决定怎样安排这一站。',
    faq: '常见问题', where: '入口或观景点在哪里？', how: '从市场广场怎么过去？', when: '什么时候开放？',
    price: '参观需要买票吗？', nearbyQ: '看完以后去哪里？', official: '参观安排', related: '附近还可以去',
    walk: '查看从市场广场出发的步行路线。', transit: '从市场广场步行到 Domsheide，再用实时公共交通路线查询换乘。',
    stay: '住宿建议', cityStay: '想步行串游老城与河岸，可住在 Altstadt 或 Domsheide 一带。',
    transitStay: '计划分几天逛城区，可住在中央车站附近，方便接电车和区域列车。',
    photoTip: '拍照机位', photoQuestion: '从哪里拍照比较好？',
    access: '游览须知', indoor: '安排室内参观前，可先打开场馆页面查看当天的入口、预约和无障碍信息。',
    outdoor: '在公共道路和步道上停留拍照，给行人、骑行者和入口通道留出空间。',
  },
  en: {
    title: 'Sights near Bremen Market Square', intro: 'Start at Market Square and build a route through old-town churches, brick lanes, the Weser waterfront and Bremen’s museums.',
    home: 'Market Square', nearby: 'Nearby sights', homeNearby: 'Nearby sights', center: 'Old town and waterfront', beyond: 'Parks and neighbourhoods', basic: 'Visitor information',
    address: 'Address', operator: 'Visitor management', hours: 'Opening hours', tickets: 'Admission', transport: 'Getting there',
    stop: 'Public transport stop', directions: 'Public transport directions', walking: 'Walking directions', map: 'View on Google Maps', photos: 'Photographs', attribution: 'Photo details',
    about: 'About ', history: 'History, architecture and what to look for', visit: 'What to see', route: 'Suggested route', reviews: 'Ratings and visitor reviews', ratings: 'See ratings and reviews on Google Maps',
    reviewsPrompt: 'Look for recent comments on queues, walking distances and visiting times when planning this stop.',
    faq: 'Frequently asked questions', where: 'Where is the entrance or viewpoint?', how: 'How do I get there from Market Square?', when: 'When is it open?',
    price: 'Do I need a ticket?', nearbyQ: 'Where can I go next?', official: 'Plan your visit', related: 'Continue exploring nearby',
    walk: 'Follow the walking route from Market Square.', transit: 'Walk from Market Square to Domsheide and check the live public transport route for connections.',
    stay: 'Where to stay', cityStay: 'Stay around Altstadt or Domsheide to link the old town and riverfront on foot.',
    transitStay: 'For a few days in different neighbourhoods, the main station is a convenient base for trams and regional trains.',
    photoTip: 'Photo viewpoint', photoQuestion: 'Where should I take photos?',
    access: 'Before you go', indoor: 'Open the venue’s visitor information for the day’s entrance, booking and accessibility details before an indoor visit.',
    outdoor: 'Take photographs from public paths and leave room for pedestrians, cyclists and entrances.',
  },
  de: {
    title: 'Sehenswürdigkeiten rund um den Bremer Marktplatz', intro: 'Beginne am Marktplatz und verbinde Altstadtkirchen, Backsteingassen, Weserufer und Museen zu deinem eigenen Rundgang.',
    home: 'Marktplatz', nearby: 'Ziele in der Nähe', homeNearby: 'Ziele in der Nähe', center: 'Altstadt und Weserufer', beyond: 'Parks und Stadtteile', basic: 'Besuchsinformationen',
    address: 'Adresse', operator: 'Betreiber oder Träger', hours: 'Öffnungszeiten', tickets: 'Eintritt', transport: 'Anreise',
    stop: 'Haltestelle', directions: 'Anfahrt mit öffentlichen Verkehrsmitteln', walking: 'Fußroute ansehen', map: 'Auf Google Maps ansehen', photos: 'Fotos', attribution: 'Bildinformationen',
    about: 'Über ', history: 'Geschichte, Architektur und Details', visit: 'Was sich zu sehen lohnt', route: 'Vorschlag für den Rundgang', reviews: 'Bewertungen und Stimmen von Gästen', ratings: 'Bewertungen auf Google Maps ansehen',
    reviewsPrompt: 'Achte bei der Planung auf aktuelle Berichte zu Wartezeiten, Fußwegen und Besuchszeiten.',
    faq: 'Häufige Fragen', where: 'Wo ist der Eingang oder Aussichtspunkt?', how: 'Wie komme ich vom Marktplatz dorthin?', when: 'Wann ist geöffnet?',
    price: 'Brauche ich eine Eintrittskarte?', nearbyQ: 'Wohin kann ich danach gehen?', official: 'Besuch planen', related: 'Weitere Ziele in der Nähe',
    walk: 'Folge der Fußroute vom Marktplatz.', transit: 'Gehe vom Marktplatz zur Domsheide und prüfe in der aktuellen Verbindung die Umstiege.',
    stay: 'Übernachten', cityStay: 'Eine Unterkunft in der Altstadt oder an der Domsheide ist praktisch für Wege zwischen Altstadt und Weserufer.',
    transitStay: 'Für mehrere Tage in verschiedenen Stadtteilen ist der Hauptbahnhof ein guter Ausgangspunkt für Straßenbahn und Regionalzüge.',
    photoTip: 'Fotostandpunkt', photoQuestion: 'Wo kann ich am besten fotografieren?',
    access: 'Vor dem Besuch', indoor: 'Prüfe vor einem Besuch im Innenraum beim Veranstalter den Eingang, die Buchung und die Angaben zur Barrierefreiheit.',
    outdoor: 'Fotografiere von öffentlichen Wegen und halte Durchgänge für andere frei.',
  },
} as const;

type Visit = readonly [hours: string, admission: string];
const visits: Record<string, Record<Locale, Visit>> = {
  out: {
    zh: ['室外公共空间，全天可步行经过', '室外参观免费'],
    en: ['Public outdoor space, accessible on foot throughout the day', 'Free to visit outdoors'],
    de: ['Öffentlicher Außenraum, ganztägig zu Fuß zugänglich', 'Der Besuch im Freien ist kostenlos'],
  },
  outside: {
    zh: ['沿公共道路看外观', '公共道路外观参观免费'],
    en: ['View the exterior from the public street', 'Free exterior viewing from the street'],
    de: ['Außenansicht vom öffentlichen Straßenraum', 'Die Außenansicht von der Straße ist kostenlos'],
  },
  park: {
    zh: ['公园按季节开放，出发前查看公园入口时段', '公园免费，botanika 单独售票'],
    en: ['Seasonal opening. Check the park’s opening times before travelling', 'Park entry is free. Botanika is separately ticketed'],
    de: ['Saisonale Öffnungszeiten. Prüfe die Zeiten der Parkeingänge vor der Anreise', 'Der Park ist kostenlos. Für die botanika gilt ein eigener Eintritt'],
  },
  church: {
    zh: ['按教堂参观与礼拜时段开放', '查看教堂的参观项目与收费'],
    en: ['See the church’s visiting and worship schedule', 'See the church’s visitor information for admission and optional visits'],
    de: ['Besuchs- und Gottesdienstzeiten stehen bei der Gemeinde', 'Eintritt und Zusatzangebote stehen in den Besuchsinformationen'],
  },
  tour: {
    zh: ['按导览场次入内', '导览售票，按场次查看票价'],
    en: ['Indoor visits follow scheduled tours', 'Tours are ticketed. See the price for your session'],
    de: ['Innenbesichtigung nach Führungsterminen', 'Führungen sind kostenpflichtig. Der Preis steht beim Termin'],
  },
  chimes: {
    zh: ['1–3 月 12:00、15:00、18:00；4–12 月 12:00–18:00 每小时，霜冻时暂停', '街上听钟免费'],
    en: ['January–March at 12:00, 15:00 and 18:00. April–December hourly from 12:00 to 18:00, except in frost', 'Free to listen from the street'],
    de: ['Januar bis März um 12, 15 und 18 Uhr. April bis Dezember stündlich von 12 bis 18 Uhr, außer bei Frost', 'Das Zuhören von der Straße ist kostenlos'],
  },
  museum: {
    zh: ['按馆方参观日历开放', '馆方页面列出常设展与当期展览的票种'],
    en: ['Follow the museum’s visitor calendar', 'See the museum for permanent and temporary exhibition ticket options'],
    de: ['Es gilt der Besuchskalender des Museums', 'Eintrittskarten für Dauer- und Sonderausstellungen stehen beim Museum'],
  },
  kunst: {
    zh: ['周二 10:00–21:00，周三至周日 10:00–17:00，周一闭馆', '按展览购票，团体与优惠票见馆方'],
    en: ['Tue 10:00–21:00, Wed–Sun 10:00–17:00, closed Mon', 'See the gallery for exhibition, group and concession tickets'],
    de: ['Di 10–21 Uhr, Mi–So 10–17 Uhr, Mo geschlossen', 'Ausstellungs-, Gruppen- und Ermäßigungstarife stehen bei der Kunsthalle'],
  },
  overseas: {
    zh: ['周二至周五 09:00–17:00，周末 10:00–17:00，周一闭馆', '成人 €15，优惠票 €7.50，含常设展和特展'],
    en: ['Tue–Fri 09:00–17:00, Sat–Sun 10:00–17:00, closed Mon', 'Adults €15, concessions €7.50, including permanent and special exhibitions'],
    de: ['Di–Fr 9–17 Uhr, Sa–So 10–17 Uhr, Mo geschlossen', 'Erwachsene 15 €, ermäßigt 7,50 €, inklusive Dauer- und Sonderausstellungen'],
  },
  paula: {
    zh: ['周二至周日 11:00–18:00，周一闭馆', '优惠票 €8，其他票种见馆方'],
    en: ['Tue–Sun 11:00–18:00, closed Mon', 'Concessions €8. See the museum for other ticket types'],
    de: ['Di–So 11–18 Uhr, Mo geschlossen', 'Ermäßigt 8 €. Weitere Tarife stehen beim Museum'],
  },
  science: {
    zh: ['日历见馆方，冬季户外区 17:00 关闭', '成人 €18，优惠票 €12'],
    en: ['See the visitor calendar. The outdoor area closes at 17:00 in winter', 'Adults €18, concessions €12'],
    de: ['Zeiten im Besuchskalender. Im Winter schließt der Außenbereich um 17 Uhr', 'Erwachsene 18 €, ermäßigt 12 €'],
  },
  weserburg: {
    zh: ['周二至周日 11:00–18:00，周一闭馆', '成人 €12，优惠票 €6，18 岁及以下免费'],
    en: ['Tue–Sun 11:00–18:00, closed Mon', 'Adults €12, concessions €6, free through age 18'],
    de: ['Di–So 11–18 Uhr, Mo geschlossen', 'Erwachsene 12 €, ermäßigt 6 €, bis 18 Jahre frei'],
  },
  harbor: {
    zh: ['周二至周日 11:00–18:00', '成人 €6，优惠票 €4.50，18 岁及以下免费'],
    en: ['Tue–Sun 11:00–18:00', 'Adults €6, concessions €4.50, free through age 18'],
    de: ['Di–So 11–18 Uhr', 'Erwachsene 6 €, ermäßigt 4,50 €, bis 18 Jahre frei'],
  },
  castle: {
    zh: ['周二、周三、周六 15:00–17:00，周日 10:30–17:00', '成人 €5，18 岁及以下免费'],
    en: ['Tue, Wed and Sat 15:00–17:00, Sun 10:30–17:00', 'Adults €5, free through age 18'],
    de: ['Di, Mi und Sa 15–17 Uhr, So 10:30–17 Uhr', 'Erwachsene 5 €, bis 18 Jahre frei'],
  },
  focke: {
    zh: ['城市历史专题展周四至周日 10:00–17:00。主楼常设展和开放式库房关闭至 2028 年', '按开放展览查看对应票种'],
    en: ['The city history special exhibition opens Thu–Sun 10:00–17:00. The main building’s permanent display and open storage are closed until 2028', 'Check admission for the exhibition you want to see'],
    de: ['Die Stadtgeschichte-Sonderausstellung öffnet Do–So 10–17 Uhr. Dauerausstellung im Haupthaus und Schaumagazin bleiben bis 2028 geschlossen', 'Der Eintritt richtet sich nach der gewählten Ausstellung'],
  },
  botanika: {
    zh: ['周一至周五 09:00–18:00，周末和节假日 10:00–18:00', '体验馆单独售票，查看馆方票种'],
    en: ['Mon–Fri 09:00–18:00, weekends and holidays 10:00–18:00', 'Separate admission. See botanika for ticket options'],
    de: ['Mo–Fr 9–18 Uhr, am Wochenende und an Feiertagen 10–18 Uhr', 'Eigener Eintritt. Die Tarife stehen bei der botanika'],
  },
  event: {
    zh: ['按演出或展览场次开放', '按所选活动查询入场与票价'],
    en: ['Access follows the performance or exhibition programme', 'Check admission and pricing for your chosen event'],
    de: ['Zugang nach Spielplan oder Ausstellungsprogramm', 'Eintritt und Preise stehen bei der gewählten Veranstaltung'],
  },
  rail: {
    zh: ['站前广场全天可步行经过，车站服务时间见站方', '外观游览免费，乘车另购车票'],
    en: ['Station forecourt accessible throughout the day. See station information for service hours', 'Exterior viewing is free. Train travel requires a ticket'],
    de: ['Der Bahnhofsvorplatz ist ganztägig zugänglich. Servicezeiten stehen in den Bahnhofsinformationen', 'Die Außenansicht ist kostenlos. Für Zugfahrten gilt der Fahrpreis'],
  },
};
export function visitInfo(place: Place, locale: Locale) {
  return place.practical?.details[locale] ?? visits[place.kind][locale];
}
export function nearbyPath(locale: Locale, slug?: string) {
  return `/${locale}/nearby${slug ? '/' + slug : ''}`;
}
export function nearbyMetadata(locale: Locale, place?: Place): Metadata {
  const url = absoluteUrl(nearbyPath(locale, place?.slug));
  const title = place ? place.names[locale] + ' | Bremen Market Square' : copy[locale].title;
  const description = place ? place.text[locale] : copy[locale].intro;
  const images = place ? [{ url: absoluteUrl(place.image), alt: place.names[locale] }] : [];
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries([...routing.locales.map((l) => [l, absoluteUrl(nearbyPath(l, place?.slug))]), ['x-default', absoluteUrl(nearbyPath('en', place?.slug))]]),
    },
    openGraph: { title, description, url, type: 'website', images, locale: { zh: 'zh_CN', en: 'en_US', de: 'de_DE' }[locale] },
    twitter: { card: place ? 'summary_large_image' : 'summary', title, description, images },
  };
}
export function placeQuery(place: Place) {
  return `${place.names.de}, ${place.address}`;
}
export function placeMap(place: Place) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(placeQuery(place));
}
export function placeDirections(place: Place, mode: 'walking' | 'transit') {
  return 'https://www.google.com/maps/dir/?api=1&origin=Bremer+Marktplatz%2C+Bremen&travelmode=' + mode + '&destination=' + encodeURIComponent(placeQuery(place));
}
