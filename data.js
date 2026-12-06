// DATA: refreshed by scheduled tasks. Only edit values inside SNAP, REV, WX.
// Reports found by Claude at checkedAt. The page cannot read X or the news by itself, so this block is refreshed by republishing.
var SNAP = {
  checkedAt: '2026-12-05T17:10:00-05:00',
  items: [{
    at: '2026-12-05T16:35:00-05:00',
    kind: 'lane',
    es: 'Reducción de carril K17+500–K18+300 y K43+250 (Pte Quetame), paso bidireccional K18+300–K18+900, cierre de carril K36+500, paso a un carril en el túnel Quebradablanca y K69+350. Tiempo seco, flujo moderado. No reporta cierre total.',
    en: 'Lane reduction at K17+500–K18+300 and K43+250 (Pte Quetame), two-way passage K18+300–K18+900, lane closed at K36+500, one lane in the Quebradablanca tunnel and at K69+350. Dry, moderate flow. No full closure reported.',
    src: 'Coviandina en X (4:35 p. m.)',
    url: 'https://x.com/CoviandinaSAS',
    pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 18.3, k2: 18.9, t: 'two' }, { k1: 36.5, k2: 36.5, t: 'closed' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
    extra: { es: 'Túnel Quebradablanca: paso a un carril (el reporte no da el K).', en: 'Quebradablanca tunnel: one lane (the report gives no K).' }
  }]
};
var REV = { es: 'Sin reversible este fin de semana (5–6 dic): no es puente festivo. Fuente: aviso de Coviandina del 3 dic. Los cambios del día salen en X.', en: 'No reversible this weekend (5–6 Dec): not a holiday bridge. Source: Coviandina notice of 3 Dec. Day-of changes appear on X.', url: 'https://coviandina.com/noticias' };

// Forecast pulled by Claude at WX.at (the page cannot fetch weather itself). d = 8 days from WX.d0: [chance %, condition]; now = condition at WX.at.
var WX = {
  at: '2026-12-03T15:10:00-05:00', d0: '2026-12-03',
  pts: {
    'Bogotá':         { now: 'cloudy', d: [[55,'drizzle'],[20,'cloudy'],[15,'cloudy'],[75,'rain'],[75,'rain'],[20,'cloudy'],[15,'cloudy'],[15,'cloudy']] },
    'Chipaque':       { now: 'partly', d: [[20,'drizzle'],[15,'cloudy'],[10,'cloudy'],[65,'cloudy'],[70,'cloudy'],[15,'cloudy'],[15,'cloudy'],[10,'cloudy']] },
    'Puente Quetame': { now: 'drizzle', d: [[45,'drizzle'],[15,'cloudy'],[15,'cloudy'],[20,'cloudy'],[55,'cloudy'],[15,'cloudy'],[15,'cloudy'],[15,'cloudy']] },
    'Guayabetal':     { now: 'drizzle', d: [[50,'drizzle'],[15,'cloudy'],[15,'cloudy'],[15,'cloudy'],[30,'cloudy'],[15,'cloudy'],[15,'cloudy'],[15,'cloudy']] },
    'Villavicencio':  { now: 'partly', d: [[55,'drizzle'],[15,'cloudy'],[15,'cloudy'],[10,'cloudy'],[10,'cloudy'],[10,'cloudy'],[10,'cloudy'],[15,'cloudy']] }
  }
};
