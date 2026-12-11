// DATA: refreshed by scheduled tasks. Only edit values inside SNAP, REV, WX.
// Reports found by Claude at checkedAt. The page cannot read X or the news by itself, so this block is refreshed by republishing.
var SNAP = {
checkedAt: '2026-12-11T06:09:00-05:00',
items: [{
at: '2026-12-11T06:05:00-05:00',
kind: 'lane',
es: 'Reducción de carril en el K17+500–K18+300 y en el K43+250 (Puente Quetame), con paso bidireccional del K18+300 al K18+900. Cierre de carril en el K36+500. Paso a un carril por el túnel Quebradablanca y por el K69+350. Tiempo seco, flujo vehicular moderado. No reporta cierre total.',
en: 'Lane reduced at K17+500–K18+300 and at K43+250 (Puente Quetame), with two-way passage from K18+300 to K18+900. Lane closed at K36+500. Single-lane passage in the Quebradablanca tunnel and at K69+350. Dry weather, moderate traffic. No full closure reported.',
src: 'Coviandina en X (6:05 a. m., 11 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 18.3, k2: 18.9, t: 'two' }, { k1: 36.5, k2: 36.5, t: 'lane' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril.', en: 'Quebradablanca tunnel: single-lane passage.' }
}, {
at: '2026-12-10T22:06:00-05:00',
kind: 'lane',
es: 'Reducción de carril derecho en el K17+500–K18+300 y en el K43+250 (Puente Quetame), con paso bidireccional desde el K18+300. Cierre de carril en el K36+500. Paso a un carril por el túnel Quebradablanca y por el K69+350. Pasos alternos desde el K44+700 hasta el peaje de Naranjal por mantenimiento en el túnel Renacer. No reporta cierre total.',
en: 'Right lane reduced at K17+500–K18+300 and at K43+250 (Puente Quetame), with two-way passage from K18+300. Lane closed at K36+500. Single-lane passage in the Quebradablanca tunnel and at K69+350. Alternating passage from K44+700 to the Naranjal toll for maintenance in the Renacer tunnel. No full closure reported.',
src: 'Coviandina en X (10:06 p. m., 10 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 18.3, k2: 18.3, t: 'two' }, { k1: 36.5, k2: 36.5, t: 'lane' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 44.7, k2: 44.7, t: 'one' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril. Túnel Renacer: pasos alternos hasta el peaje de Naranjal.', en: 'Quebradablanca tunnel: single-lane passage. Renacer tunnel: alternating passage to the Naranjal toll.' }
}]
};
var REV = { es: 'Sin aviso de reversible en coviandina.com (último aviso: 13 nov, tarifas) ni en los reportes de X (11 dic, 6:05 a. m.). Los cambios del día salen en X.', en: 'No reversible notice on coviandina.com (latest notice: 13 Nov, tolls) or in the X reports (11 Dec, 6:05 am). Day-of changes appear on X.', url: 'https://coviandina.com/noticias' };

// Forecast pulled by Claude at WX.at (the page cannot fetch weather itself). d = 8 days from WX.d0: [chance %, condition]; now = condition at WX.at.
var WX = {
at: '2026-12-10T18:14:58-05:00', d0: '2026-12-10',
pts: {
'Bogotá': { now: 'cloudy', d: [[65,'rain'],[38,'drizzle'],[27,'drizzle'],[21,'drizzle'],[15,'drizzle'],[21,'drizzle'],[38,'drizzle'],[40,'rain']] },
'Chipaque': { now: 'cloudy', d: [[27,'drizzle'],[14,'drizzle'],[30,'drizzle'],[26,'drizzle'],[3,'cloudy'],[5,'cloudy'],[6,'cloudy'],[6,'cloudy']] },
'Puente Quetame': { now: 'cloudy', d: [[54,'rain'],[41,'drizzle'],[49,'rain'],[43,'rain'],[36,'drizzle'],[40,'rain'],[50,'drizzle'],[43,'drizzle']] },
'Guayabetal': { now: 'cloudy', d: [[54,'drizzle'],[41,'rain'],[49,'rain'],[43,'drizzle'],[36,'drizzle'],[38,'cloudy'],[50,'drizzle'],[43,'cloudy']] },
'Villavicencio': { now: 'cloudy', d: [[65,'rain'],[65,'rain'],[65,'rain'],[40,'drizzle'],[10,'cloudy'],[6,'cloudy'],[10,'cloudy'],[9,'cloudy']] }
}
};
