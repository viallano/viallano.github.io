// DATA: refreshed by scheduled tasks. Only edit values inside SNAP, REV, WX.
// Reports found by Claude at checkedAt. The page cannot read X or the news by itself, so this block is refreshed by republishing.
var SNAP = {
checkedAt: '2026-12-18T22:12:00-05:00',
items: [{
at: '2026-12-18T20:05:00-05:00',
kind: 'lane',
es: 'Estado de la vía: reducción de carril derecho en el K17+500–K18+300 y en el K43+250 (Puente Quetame); paso bidireccional desde el K18+300 hasta el K19+300. Cierre de un carril en el K36+500. Paso a un carril por el túnel Quebradablanca y por el K69+350. No reporta cierre total.',
en: 'Road status: right lane reduced at K17+500–K18+300 and at K43+250 (Puente Quetame); two-way passage from K18+300 to K19+300. One lane closed at K36+500. Single-lane passage through the Quebradablanca tunnel and at K69+350. No full closure reported.',
src: 'Coviandina en X (8:05 p. m., 18 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 18.3, k2: 19.3, t: 'two' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 36.5, k2: 36.5, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril.', en: 'Quebradablanca tunnel: single-lane passage.' }
}, {
at: '2026-12-14T09:43:00-05:00',
kind: 'lane',
es: 'Peaje Pipiral sentido Villavicencio-Bogotá: se normaliza el paso tras el cierre total de las 9:16 a. m. por derrame de combustible en el túnel 5 de la nueva calzada Chirajara-Fundadores. Siguen los puntos del reporte de las 7:10 a. m.: reducción de carril derecho en el K17+500–K18+300 y en el K43+250 (Puente Quetame), cierre de un carril en el K36+500, paso a un carril por el túnel Quebradablanca y por el K69+350. No hay cierre total activo.',
en: 'Pipiral toll, Villavicencio-Bogotá direction: traffic back to normal after the 9:16 am full closure caused by a fuel spill in tunnel 5 of the new Chirajara-Fundadores carriageway. Points from the 7:10 am report continue: right lane reduced at K17+500–K18+300 and at K43+250 (Puente Quetame), one lane closed at K36+500, single-lane passage through the Quebradablanca tunnel and at K69+350. No full closure active.',
src: 'Coviandina en X (9:43 a. m., 14 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 36.5, k2: 36.5, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril. Peaje Pipiral (Villavicencio-Bogotá): paso normalizado a las 9:43 a. m.', en: 'Quebradablanca tunnel: single-lane passage. Pipiral toll (Villavicencio-Bogotá): traffic normal at 9:43 am.' }
}, {
at: '2026-12-14T07:10:00-05:00',
kind: 'lane',
es: 'Estado de la vía: reducción de carril derecho en el K17+500–K18+300 y en el K43+250 (Puente Quetame); paso bidireccional desde el K18+300 (el fin del tramo no aparece en el reporte). Cierre de un carril en el K36+500. Paso a un carril por el túnel Quebradablanca y por el K69+350. No reporta cierre total.',
en: 'Road status: right lane reduced at K17+500–K18+300 and at K43+250 (Puente Quetame); two-way passage from K18+300 (the report does not show where the stretch ends). One lane closed at K36+500. Single-lane passage through the Quebradablanca tunnel and at K69+350. No full closure reported.',
src: 'Coviandina en X (7:10 a. m., 14 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 36.5, k2: 36.5, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril. Paso bidireccional desde el K18+300 (fin no indicado).', en: 'Quebradablanca tunnel: single-lane passage. Two-way passage from K18+300 (end not stated).' }
}]
};
var REV = { es: 'Sin aviso de reversible en coviandina.com (último aviso: 13 nov, tarifas) ni en los reportes de X (18 dic, 8:05 p. m.). Los cambios del día salen en X.', en: 'No reversible notice on coviandina.com (latest notice: 13 Nov, tolls) or in the X reports (18 Dec, 8:05 pm). Day-of changes appear on X.', url: 'https://coviandina.com/noticias' };

// Forecast pulled by Claude at WX.at (the page cannot fetch weather itself). d = 8 days from WX.d0: [chance %, condition]; now = condition at WX.at.
var WX = {
at: '2026-12-27T23:00:00-05:00', d0: '2026-12-27',
pts: {
'Bogotá': { now: 'cloudy', d: [[31,'drizzle'],[40,'drizzle'],[50,'rain'],[57,'rain'],[65,'rain'],[65,'rain'],[62,'drizzle'],[52,'drizzle']] },
'Chipaque': { now: 'cloudy', d: [[70,'rain'],[52,'drizzle'],[25,'drizzle'],[34,'drizzle'],[39,'cloudy'],[65,'rain'],[55,'drizzle'],[49,'drizzle']] },
'Puente Quetame': { now: 'cloudy', d: [[81,'rain'],[46,'drizzle'],[65,'rain'],[65,'rain'],[72,'rain'],[68,'rain'],[74,'rain'],[71,'rain']] },
'Guayabetal': { now: 'cloudy', d: [[81,'drizzle'],[46,'cloudy'],[45,'drizzle'],[65,'rain'],[72,'rain'],[68,'rain'],[74,'rain'],[71,'drizzle']] },
'Villavicencio': { now: 'cloudy', d: [[19,'cloudy'],[1,'cloudy'],[14,'drizzle'],[65,'rain'],[65,'rain'],[74,'rain'],[83,'rain'],[79,'rain']] }
}
};
