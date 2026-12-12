// DATA: refreshed by scheduled tasks. Only edit values inside SNAP, REV, WX.
// Reports found by Claude at checkedAt. The page cannot read X or the news by itself, so this block is refreshed by republishing.
var SNAP = {
checkedAt: '2026-12-11T20:10:00-05:00',
items: [{
at: '2026-12-11T19:15:00-05:00',
kind: 'lane',
es: 'Estado de la vía: reducción de carril derecho en el K17+500–K18+300 y en el K43+250 (Puente Quetame); paso bidireccional desde el K18+300 (el fin del tramo no aparece en el reporte). Cierre de un carril en el K36+500. Paso a un carril por el túnel Quebradablanca y por el K69+350. No reporta cierre total.',
en: 'Road status: right lane reduced at K17+500–K18+300 and at K43+250 (Puente Quetame); two-way passage from K18+300 (the report does not show where the stretch ends). One lane closed at K36+500. Single-lane passage through the Quebradablanca tunnel and at K69+350. No full closure reported.',
src: 'Coviandina en X (7:15 p. m., 11 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 36.5, k2: 36.5, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril. Paso bidireccional desde el K18+300 (fin no indicado).', en: 'Quebradablanca tunnel: single-lane passage. Two-way passage from K18+300 (end not stated).' }
}, {
at: '2026-12-11T16:39:00-05:00',
kind: 'lane',
es: 'Estado de la vía: reducción de carril derecho en el K17+500–K18+300 y en el K43+250 (Puente Quetame); paso bidireccional desde el K18+300 (el fin del tramo no aparece en el reporte). Cierre de un carril en el K36+500. Paso a un carril por el túnel Quebradablanca y por el K69+350. No reporta cierre total.',
en: 'Road status: right lane reduced at K17+500–K18+300 and at K43+250 (Puente Quetame); two-way passage from K18+300 (the report does not show where the stretch ends). One lane closed at K36+500. Single-lane passage through the Quebradablanca tunnel and at K69+350. No full closure reported.',
src: 'Coviandina en X (4:39 p. m., 11 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 36.5, k2: 36.5, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril. Paso bidireccional desde el K18+300 (fin no indicado).', en: 'Quebradablanca tunnel: single-lane passage. Two-way passage from K18+300 (end not stated).' }
}, {
at: '2026-12-11T13:27:00-05:00',
kind: 'lane',
es: 'K25+400: se normaliza el paso vehicular tras atender el siniestro vial. Siguen los trabajos de mantenimiento del reporte de las 12:00 p. m.: pasos alternos del K18+900 al K19+200, reducción de carril en el K39+000 y en el túnel Buenavista II. No reporta cierre total.',
en: 'K25+400: traffic back to normal after the road accident was handled. Maintenance works from the 12:00 pm report continue: alternating passage from K18+900 to K19+200, lane reduced at K39+000 and in the Buenavista II tunnel. No full closure reported.',
src: 'Coviandina en X (1:27 p. m., 11 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 18.9, k2: 19.2, t: 'two' }, { k1: 39, k2: 39, t: 'lane' }],
extra: { es: 'Túnel Buenavista II: reducción de carril.', en: 'Buenavista II tunnel: lane reduced.' }
}]
};
var REV = { es: 'Sin aviso de reversible en coviandina.com (último aviso: 13 nov, tarifas) ni en los reportes de X (11 dic, 7:15 p. m.). Los cambios del día salen en X.', en: 'No reversible notice on coviandina.com (latest notice: 13 Nov, tolls) or in the X reports (11 Dec, 7:15 pm). Day-of changes appear on X.', url: 'https://coviandina.com/noticias' };

// Forecast pulled by Claude at WX.at (the page cannot fetch weather itself). d = 8 days from WX.d0: [chance %, condition]; now = condition at WX.at.
var WX = {
at: '2026-12-11T18:15:00-05:00', d0: '2026-12-11',
pts: {
'Bogotá': { now: 'cloudy', d: [[40,'drizzle'],[33,'drizzle'],[18,'drizzle'],[14,'cloudy'],[23,'cloudy'],[27,'drizzle'],[25,'drizzle'],[40,'drizzle']] },
'Chipaque': { now: 'cloudy', d: [[15,'drizzle'],[28,'drizzle'],[31,'drizzle'],[2,'cloudy'],[2,'cloudy'],[2,'cloudy'],[2,'cloudy'],[40,'drizzle']] },
'Puente Quetame': { now: 'cloudy', d: [[45,'drizzle'],[49,'drizzle'],[44,'drizzle'],[33,'drizzle'],[37,'drizzle'],[30,'drizzle'],[33,'drizzle'],[65,'rain']] },
'Guayabetal': { now: 'cloudy', d: [[45,'rain'],[49,'rain'],[44,'drizzle'],[33,'drizzle'],[37,'cloudy'],[30,'drizzle'],[33,'cloudy'],[51,'cloudy']] },
'Villavicencio': { now: 'cloudy', d: [[65,'rain'],[65,'rain'],[40,'drizzle'],[40,'drizzle'],[3,'cloudy'],[1,'cloudy'],[3,'cloudy'],[40,'drizzle']] }
}
};
