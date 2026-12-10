// DATA: refreshed by scheduled tasks. Only edit values inside SNAP, REV, WX.
// Reports found by Claude at checkedAt. The page cannot read X or the news by itself, so this block is refreshed by republishing.
var SNAP = {
checkedAt: '2026-12-10T10:09:00-05:00',
items: [{
at: '2026-12-10T10:02:00-05:00',
kind: 'works',
es: 'Trabajos de mantenimiento: reducción de carril en el K52+400, K39+800, K14+560 y K77+350 y en los túneles Hoya Baja y Guacapate; pasos alternos en el K19+000. No reporta cierre total.',
en: 'Maintenance work: lane reduced at K52+400, K39+800, K14+560 and K77+350 and in the Hoya Baja and Guacapate tunnels; alternating passage at K19+000. No full closure reported.',
src: 'Coviandina en X (10:02 a. m., 10 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 14.56, k2: 14.56, t: 'lane' }, { k1: 19, k2: 19, t: 'one' }, { k1: 39.8, k2: 39.8, t: 'lane' }, { k1: 52.4, k2: 52.4, t: 'lane' }, { k1: 77.35, k2: 77.35, t: 'lane' }],
extra: { es: 'Túneles Hoya Baja y Guacapate: reducción de carril.', en: 'Hoya Baja and Guacapate tunnels: lane reduced.' }
}, {
at: '2026-12-10T07:00:00-05:00',
kind: 'lane',
es: 'Reducción de carril derecho K17+500–K18+300 y K43+250 (Pte Quetame), paso bidireccional K18+300–K18+900, cierre de carril en el K36+500, paso a un carril por el túnel Quebradablanca y por el K69+350. No reporta cierre total.',
en: 'Right lane reduced K17+500–K18+300 and K43+250 (Pte Quetame), two-way passage K18+300–K18+900, lane closed at K36+500, one lane through the Quebradablanca tunnel and at K69+350. No full closure reported.',
src: 'Coviandina en X (7:00 a. m., 10 dic)',
url: 'https://x.com/CoviandinaSAS',
pts: [{ k1: 17.5, k2: 18.3, t: 'lane' }, { k1: 18.3, k2: 18.9, t: 'two' }, { k1: 36.5, k2: 36.5, t: 'closed' }, { k1: 43.25, k2: 43.25, t: 'lane' }, { k1: 69.35, k2: 69.35, t: 'one' }],
extra: { es: 'Túnel Quebradablanca: paso a un carril.', en: 'Quebradablanca tunnel: one lane.' }
}]
};
var REV = { es: 'Sin aviso de reversible en coviandina.com (último aviso: 13 nov, tarifas) ni en los reportes de X (10 dic, 10:02 a. m.). Los cambios del día salen en X.', en: 'No reversible notice on coviandina.com (latest notice: 13 Nov, tolls) or in the X reports (10 Dec, 10:02 am). Day-of changes appear on X.', url: 'https://coviandina.com/noticias' };

// Forecast pulled by Claude at WX.at (the page cannot fetch weather itself). d = 8 days from WX.d0: [chance %, condition]; now = condition at WX.at.
var WX = {
at: '2026-12-10T09:26:47-05:00', d0: '2026-12-10',
pts: {
'Bogotá': { now: 'cloudy', d: [[47,'rain'],[42,'drizzle'],[40,'drizzle'],[22,'drizzle'],[18,'cloudy'],[23,'cloudy'],[38,'cloudy'],[40,'drizzle']] },
'Chipaque': { now: 'cloudy', d: [[28,'drizzle'],[15,'drizzle'],[34,'drizzle'],[29,'drizzle'],[3,'cloudy'],[5,'cloudy'],[6,'cloudy'],[6,'cloudy']] },
'Puente Quetame': { now: 'cloudy', d: [[54,'drizzle'],[44,'drizzle'],[47,'rain'],[48,'rain'],[33,'drizzle'],[36,'drizzle'],[50,'rain'],[43,'rain']] },
'Guayabetal': { now: 'cloudy', d: [[54,'drizzle'],[44,'drizzle'],[47,'rain'],[48,'drizzle'],[33,'drizzle'],[36,'cloudy'],[50,'rain'],[43,'drizzle']] },
'Villavicencio': { now: 'cloudy', d: [[40,'rain'],[65,'rain'],[65,'rain'],[40,'rain'],[17,'drizzle'],[5,'cloudy'],[65,'rain'],[40,'rain']] }
}
};
