// DATA: refreshed by scheduled tasks. Only edit values inside SNAP, REV, WX.
// Reports found by Claude at checkedAt. The page cannot read X or the news by itself, so this block is refreshed by republishing.
var SNAP = {
checkedAt: '2026-12-11T10:10:00-05:00',
items: [{
at: '2026-12-11T09:11:00-05:00',
kind: 'lane',
es: 'Trabajos de mantenimiento: pasos alternos del K18+900 al K19+200. Reducción de carril en el K39+000 y en el túnel Buenavista II. No reporta cierre total.',
en: 'Maintenance works: alternating passage from K18+900 to K19+200. Lane reduced at K39+000 and in the Buenavista II tunnel. No full closure reported.',
src: 'Coviandina en X (9:11 a. m., 11 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 18.9, k2: 19.2, t: 'two' }, { k1: 39, k2: 39, t: 'lane' }],
extra: { es: 'Túnel Buenavista II: reducción de carril.', en: 'Buenavista II tunnel: lane reduced.' }
}, {
at: '2026-12-11T07:00:00-05:00',
kind: 'lane',
es: 'Reducción de carril derecho en el K17+500–K18+300 y en el K43+250 (Puente Quetame), con paso bidireccional desde el K18+300 (el reporte no indica el kilómetro final). Cierre de carril en el K36+500. Paso a un carril por el túnel Quebradablanca y por el K69+350. No reporta cierre total.',
en: 'Right lane reduced at K17+500–K18+300 and at K43+250 (Puente Quetame), with two-way passage from K18+300 (the report gives no end kilometer). Lane closed at K36+500. Single-lane passage in the Quebradablanca tunnel and at K69+350. No full closure reported.',
src: 'Coviandina en X (7:00 a. m., 11 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 18.3, k2: 18.3, t: 'two' }, { k1: 36.5, k2: 36.5, t: 'lane' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril.', en: 'Quebradablanca tunnel: single-lane passage.' }
}, {
at: '2026-12-11T06:05:00-05:00',
kind: 'lane',
es: 'Reducción de carril en el K17+500–K18+300 y en el K43+250 (Puente Quetame), con paso bidireccional del K18+300 al K18+900. Cierre de carril en el K36+500. Paso a un carril por el túnel Quebradablanca y por el K69+350. Tiempo seco, flujo vehicular moderado. No reporta cierre total.',
en: 'Lane reduced at K17+500–K18+300 and at K43+250 (Puente Quetame), with two-way passage from K18+300 to K18+900. Lane closed at K36+500. Single-lane passage in the Quebradablanca tunnel and at K69+350. Dry weather, moderate traffic. No full closure reported.',
src: 'Coviandina en X (6:05 a. m., 11 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 18.3, k2: 18.9, t: 'two' }, { k1: 36.5, k2: 36.5, t: 'lane' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril.', en: 'Quebradablanca tunnel: single-lane passage.' }
}]
};
var REV = { es: 'Sin aviso de reversible en coviandina.com (último aviso: 13 nov, tarifas) ni en los reportes de X (11 dic, 9:11 a. m.). Los cambios del día salen en X.', en: 'No reversible notice on coviandina.com (latest notice: 13 Nov, tolls) or in the X reports (11 Dec, 9:11 am). Day-of changes appear on X.', url: 'https://coviandina.com/noticias' };

// Forecast pulled by Claude at WX.at (the page cannot fetch weather itself). d = 8 days from WX.d0: [chance %, condition]; now = condition at WX.at.
var WX = {
at: '2026-12-11T12:10:00-05:00', d0: '2026-12-11',
pts: {
'Bogotá': { now: 'cloudy', d: [[40,'drizzle'],[33,'drizzle'],[18,'drizzle'],[14,'cloudy'],[23,'cloudy'],[27,'drizzle'],[65,'rain'],[65,'rain']] },
'Chipaque': { now: 'cloudy', d: [[15,'cloudy'],[28,'drizzle'],[31,'drizzle'],[2,'cloudy'],[2,'cloudy'],[2,'cloudy'],[2,'cloudy'],[9,'drizzle']] },
'Puente Quetame': { now: 'cloudy', d: [[45,'rain'],[49,'drizzle'],[44,'drizzle'],[33,'drizzle'],[37,'drizzle'],[30,'drizzle'],[33,'drizzle'],[65,'rain']] },
'Guayabetal': { now: 'cloudy', d: [[45,'drizzle'],[49,'rain'],[44,'drizzle'],[33,'drizzle'],[37,'cloudy'],[30,'cloudy'],[33,'cloudy'],[51,'drizzle']] },
'Villavicencio': { now: 'cloudy', d: [[65,'rain'],[65,'rain'],[24,'drizzle'],[11,'drizzle'],[3,'cloudy'],[1,'cloudy'],[3,'cloudy'],[40,'drizzle']] }
}
};
