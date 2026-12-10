// DATA: refreshed by scheduled tasks. Only edit values inside SNAP, REV, WX.
// Reports found by Claude at checkedAt. The page cannot read X or the news by itself, so this block is refreshed by republishing.
var SNAP = {
checkedAt: '2026-12-10T06:30:00-05:00',
items: [{
at: '2026-12-10T06:05:00-05:00',
kind: 'lane',
es: 'Reducción de carril K17+500–K18+300 y K43+250 (Pte Quetame), paso bidireccional K18+300–K18+900, cierre de carril en el K36+500, paso a un carril por el túnel Quebradablanca y por el K69+350. Tiempo seco, flujo vehicular moderado. No reporta cierre total.',
en: 'Lane reduced K17+500–K18+300 and K43+250 (Pte Quetame), two-way passage K18+300–K18+900, lane closed at K36+500, one lane through the Quebradablanca tunnel and at K69+350. Dry weather, moderate traffic. No full closure reported.',
src: 'Coviandina en X (6:05 a. m., 10 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 18.3, k2: 18.9, t: 'two' }, { k1: 36.5, k2: 36.5, t: 'closed' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril.', en: 'Quebradablanca tunnel: one lane.' }
}, {
at: '2026-12-09T22:40:00-05:00',
kind: 'works',
es: 'Pasos alternos desde el K44+700 hasta el peaje de Naranjal por trabajos de mantenimiento en el túnel Renacer. No reporta cierre total.',
en: 'Alternating passage from K44+700 to the Naranjal toll for maintenance work in the Renacer tunnel. No full closure reported.',
src: 'Coviandina en X (10:40 p. m., 9 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 44.7, k2: 44.7, t: 'one' }],
extra: { es: 'Túnel Renacer: pasos alternos por mantenimiento, hasta el peaje de Naranjal.', en: 'Renacer tunnel: alternating passage for maintenance, up to the Naranjal toll.' }
}]
};
var REV = { es: 'Sin aviso de reversible en coviandina.com (último aviso: 13 nov, tarifas) ni en los reportes de X (10 dic, 6:05 a. m.). Los cambios del día salen en X.', en: 'No reversible notice on coviandina.com (latest notice: 13 Nov, tolls) or in the X reports (10 Dec, 6:05 am). Day-of changes appear on X.', url: 'https://coviandina.com/noticias' };

// Forecast pulled by Claude at WX.at (the page cannot fetch weather itself). d = 8 days from WX.d0: [chance %, condition]; now = condition at WX.at.
var WX = {
at: '2026-12-10T06:01:54-05:00', d0: '2026-12-10',
pts: {
'Bogotá': { now: 'cloudy', d: [[40,'rain'],[36,'drizzle'],[30,'drizzle'],[18,'drizzle'],[20,'cloudy'],[30,'cloudy'],[38,'cloudy'],[40,'drizzle']] },
'Chipaque': { now: 'cloudy', d: [[17,'drizzle'],[12,'cloudy'],[28,'cloudy'],[23,'drizzle'],[4,'cloudy'],[7,'cloudy'],[7,'cloudy'],[10,'cloudy']] },
'Puente Quetame': { now: 'cloudy', d: [[41,'drizzle'],[40,'drizzle'],[44,'drizzle'],[40,'rain'],[34,'drizzle'],[45,'drizzle'],[52,'rain'],[48,'rain']] },
'Guayabetal': { now: 'cloudy', d: [[41,'drizzle'],[36,'drizzle'],[44,'rain'],[40,'drizzle'],[34,'drizzle'],[45,'cloudy'],[52,'rain'],[48,'drizzle']] },
'Villavicencio': { now: 'cloudy', d: [[65,'rain'],[30,'drizzle'],[65,'rain'],[40,'rain'],[40,'rain'],[11,'drizzle'],[65,'rain'],[40,'rain']] }
}
};
