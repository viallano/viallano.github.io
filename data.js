// DATA: refreshed by scheduled tasks. Only edit values inside SNAP, REV, WX.
// Reports found by Claude at checkedAt. The page cannot read X or the news by itself, so this block is refreshed by republishing.
var SNAP = {
checkedAt: '2026-12-11T16:09:00-05:00',
items: [{
at: '2026-12-11T13:27:00-05:00',
kind: 'lane',
es: 'K25+400: se normaliza el paso vehicular tras atender el siniestro vial. Siguen los trabajos de mantenimiento del reporte de las 12:00 p. m.: pasos alternos del K18+900 al K19+200, reducción de carril en el K39+000 y en el túnel Buenavista II. No reporta cierre total.',
en: 'K25+400: traffic back to normal after the road accident was handled. Maintenance works from the 12:00 pm report continue: alternating passage from K18+900 to K19+200, lane reduced at K39+000 and in the Buenavista II tunnel. No full closure reported.',
src: 'Coviandina en X (1:27 p. m., 11 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 18.9, k2: 19.2, t: 'two' }, { k1: 39, k2: 39, t: 'lane' }],
extra: { es: 'Túnel Buenavista II: reducción de carril.', en: 'Buenavista II tunnel: lane reduced.' }
}, {
at: '2026-12-11T12:01:00-05:00',
kind: 'lane',
es: 'Pasos alternos en el K25+400 por siniestro vial (choque entre automóvil y motocicleta); personal de la concesión atiende la situación. No reporta cierre total.',
en: 'Alternating passage at K25+400 due to a road accident (car and motorcycle collision); concession staff are on site. No full closure reported.',
src: 'Coviandina en X (12:01 p. m., 11 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 25.4, k2: 25.4, t: 'two' }]
}, {
at: '2026-12-11T09:11:00-05:00',
kind: 'lane',
es: 'Trabajos de mantenimiento: pasos alternos del K18+900 al K19+200. Reducción de carril en el K39+000 y en el túnel Buenavista II. No reporta cierre total.',
en: 'Maintenance works: alternating passage from K18+900 to K19+200. Lane reduced at K39+000 and in the Buenavista II tunnel. No full closure reported.',
src: 'Coviandina en X (9:11 a. m., 11 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 18.9, k2: 19.2, t: 'two' }, { k1: 39, k2: 39, t: 'lane' }],
extra: { es: 'Túnel Buenavista II: reducción de carril.', en: 'Buenavista II tunnel: lane reduced.' }
}]
};
var REV = { es: 'Sin aviso de reversible en coviandina.com (último aviso: 13 nov, tarifas) ni en los reportes de X (11 dic, 1:27 p. m.). Los cambios del día salen en X.', en: 'No reversible notice on coviandina.com (latest notice: 13 Nov, tolls) or in the X reports (11 Dec, 1:27 pm). Day-of changes appear on X.', url: 'https://coviandina.com/noticias' };

// Forecast pulled by Claude at WX.at (the page cannot fetch weather itself). d = 8 days from WX.d0: [chance %, condition]; now = condition at WX.at.
var WX = {
at: '2026-12-11T18:09:00-05:00', d0: '2026-12-11',
pts: {
'Bogotá': { now: 'cloudy', d: [[40,'drizzle'],[33,'drizzle'],[18,'drizzle'],[14,'cloudy'],[23,'cloudy'],[27,'drizzle'],[25,'drizzle'],[40,'drizzle']] },
'Chipaque': { now: 'cloudy', d: [[15,'drizzle'],[28,'drizzle'],[31,'drizzle'],[2,'cloudy'],[2,'cloudy'],[2,'cloudy'],[2,'cloudy'],[40,'drizzle']] },
'Puente Quetame': { now: 'cloudy', d: [[45,'drizzle'],[49,'drizzle'],[44,'drizzle'],[33,'drizzle'],[37,'drizzle'],[30,'drizzle'],[33,'drizzle'],[65,'rain']] },
'Guayabetal': { now: 'cloudy', d: [[45,'rain'],[49,'rain'],[44,'drizzle'],[33,'drizzle'],[37,'cloudy'],[30,'drizzle'],[33,'cloudy'],[51,'cloudy']] },
'Villavicencio': { now: 'cloudy', d: [[65,'rain'],[65,'rain'],[40,'drizzle'],[40,'drizzle'],[3,'cloudy'],[1,'cloudy'],[3,'cloudy'],[40,'drizzle']] }
}
};
