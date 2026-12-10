// DATA: refreshed by scheduled tasks. Only edit values inside SNAP, REV, WX.
// Reports found by Claude at checkedAt. The page cannot read X or the news by itself, so this block is refreshed by republishing.
var SNAP = {
checkedAt: '2026-12-09T22:09:00-05:00',
items: [{
at: '2026-12-09T20:24:00-05:00',
kind: 'lane',
es: 'Reducción de carril derecho K17+500–K18+300 y K43+250 (Pte Quetame), paso bidireccional K18+300–K18+900, cierre de carril en el K36+500, paso a un carril por el túnel Quebradablanca y por el K69+350. No reporta cierre total.',
en: 'Right lane reduced K17+500–K18+300 and K43+250 (Pte Quetame), two-way passage K18+300–K18+900, lane closed at K36+500, one lane through the Quebradablanca tunnel and at K69+350. No full closure reported.',
src: 'Coviandina en X (8:24 p. m., 9 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 18.3, k2: 18.9, t: 'two' }, { k1: 36.5, k2: 36.5, t: 'closed' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril.', en: 'Quebradablanca tunnel: one lane.' }
}, {
at: '2026-12-09T09:43:00-05:00',
kind: 'works',
es: 'Trabajos de mantenimiento: reducción de carril en los túneles Oro Perdido, Sáname y Buenavista I, y en el K39+800, K53+240 y K74+100. Pasos alternos en el K19+000.',
en: 'Maintenance work: lane reduced in the Oro Perdido, Sáname and Buenavista I tunnels, and at K39+800, K53+240 and K74+100. Alternating passage at K19+000.',
src: 'Coviandina en X (9:43 a. m., 9 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 19, k2: 19, t: 'one' }, { k1: 39.8, k2: 39.8, t: 'lane' }, { k1: 53.24, k2: 53.24, t: 'lane' }, { k1: 74.1, k2: 74.1, t: 'lane' }],
extra: { es: 'Túneles Oro Perdido, Sáname y Buenavista I: reducción de carril por mantenimiento.', en: 'Oro Perdido, Sáname and Buenavista I tunnels: lane reduced for maintenance.' }
}]
};
var REV = { es: 'Sin aviso de reversible en coviandina.com (último aviso: 13 nov, tarifas) ni en los reportes de X de hoy (9 dic, 8:10 a. m., 9:43 a. m. y 8:24 p. m.). Los cambios del día salen en X.', en: 'No reversible notice on coviandina.com (latest notice: 13 Nov, tolls) or in today’s X reports (9 Dec, 8:10 am, 9:43 am and 8:24 pm). Day-of changes appear on X.', url: 'https://coviandina.com/noticias' };

// Forecast pulled by Claude at WX.at (the page cannot fetch weather itself). d = 8 days from WX.d0: [chance %, condition]; now = condition at WX.at.
var WX = {
at: '2026-12-09T00:11:35-05:00', d0: '2026-12-09',
pts: {
'Bogotá': { now: 'cloudy', d: [[45,'rain'],[65,'rain'],[45,'drizzle'],[30,'drizzle'],[22,'cloudy'],[30,'drizzle'],[29,'cloudy'],[35,'drizzle']] },
'Chipaque': { now: 'cloudy', d: [[22,'drizzle'],[35,'drizzle'],[25,'drizzle'],[30,'drizzle'],[27,'drizzle'],[5,'cloudy'],[5,'cloudy'],[4,'drizzle']] },
'Puente Quetame': { now: 'cloudy', d: [[39,'drizzle'],[51,'rain'],[42,'drizzle'],[42,'drizzle'],[45,'drizzle'],[46,'drizzle'],[45,'drizzle'],[65,'rain']] },
'Guayabetal': { now: 'cloudy', d: [[39,'drizzle'],[51,'drizzle'],[42,'drizzle'],[42,'drizzle'],[45,'drizzle'],[46,'drizzle'],[45,'drizzle'],[42,'drizzle']] },
'Villavicencio': { now: 'cloudy', d: [[40,'rain'],[65,'rain'],[40,'drizzle'],[65,'rain'],[40,'rain'],[11,'drizzle'],[40,'rain'],[40,'rain']] }
}
};
