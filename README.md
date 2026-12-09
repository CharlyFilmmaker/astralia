# Astralia 2

Estudio de astrología en español. Aplicación estática, adaptable al móvil y ejecutada en el navegador. Los perfiles anteriores se conservan bajo la misma clave local.

## Inicio local

Desde `dist`: `python3 -m http.server 4173`. Abrir `http://localhost:4173`.
No hay instalación ni compilación. La búsqueda de ciudades requiere conexión; el mapa está integrado en el código y también funciona al abrir dist/index.html directamente.

## Dieciséis secciones

Carta natal, tránsitos, revolución solar, revolución lunar, sinastría, carta compuesta, progresiones secundarias, calendario lunar, arco solar directo, profecciones anuales, efemérides, eclipses, astrocartografía, lecturas temáticas, carta relocalizada y biblioteca.

## Cálculos y lectura

- Diez cuerpos: Sol, Luna, Mercurio, Venus, Marte, Júpiter, Saturno, Urano, Neptuno y Plutón.
- Signos enteros, casas iguales, Placidus y Porfirio; ascendente y medio cielo.
- Zodíaco tropical o sideral Lahiri (tabla anual interpolada más nutación de fecha).
- Nodos medios, Lilith media y Fortuna diurna/nocturna opcionales.
- Aspectos mayores, menores opcionales, orbes ajustables, matriz interactiva y estado aplicativo/separativo en contactos internos y tránsitos.
- Regentes tradicionales y cuatro dignidades esenciales; elementos ponderados por los diez cuerpos, sin contar puntos.
- Comparación con natal para revoluciones, progresiones y arco solar.
- Agenda de cruces exactos de aspectos mayores de Marte a Plutón sobre los diez cuerpos natales, durante 30 días. Muestra UTC y exporta CSV. Puede omitir contactos tangenciales sin cruce.
- Cuatro lecturas temáticas: vínculos, vocación, recursos y emociones. Textos basados en reglas, posiciones, casas, regentes y aspectos; sin IA generativa.
- Astrocartografía geocéntrica AC/DC/MC/IC seleccionable por planeta, con apertura de carta relocalizada al seleccionar un lugar.
- Próximos tres eclipses globales de cada tipo; no calcula visibilidad local.

## Datos y portabilidad

- Buscador mundial de ciudades Open-Meteo/GeoNames, con coordenadas y zona IANA.
- Zona histórica y horario de verano con Intl del navegador. Rechaza horas inexistentes y exige seleccionar la ocurrencia en horas repetidas. Alternativa de desfase manual.
- Perfiles, preferencias y notas en localStorage; importar/exportar JSON sin sobrescribir perfiles existentes.
- Informes imprimibles como PDF; posiciones, efemérides y agenda CSV; rueda SVG.
- No hay cuentas ni sincronización en la nube. Los datos de nacimiento no se envían a una API. La búsqueda de ciudades solo envía la cadena de búsqueda.

## Validación

`node test-engine.cjs`

`node test-advanced.cjs`

Ver `VALIDATION.md`. Los datos de referencia son resultados numéricos de Swiss Ephemeris 2.10.03, no código de esa biblioteca. Swiss Ephemeris no se incluye ni se ejecuta en la aplicación.

## Límites

Años 1800–2199 y latitudes de carta ±66°. Hora natal desconocida: mediodía local orientativo, sin ángulos/casas/Fortuna. Las revoluciones usan siempre el retorno de longitud tropical, incluso cuando se muestran en sideral. Compuesta por arco menor sin casas ni ángulos. Progresiones secundarias planetarias sin ángulos progresados. Astrocartografía sin paralaje/refacción, orientativa especialmente para la Luna. No se incluyen asteroides/Quirón, nodo verdadero, Lilith osculante, estrellas fijas, parans, direcciones primarias ni rectificación.

Las interpretaciones son simbólicas, sin validez predictiva científica. La batería de comparación no equivale a certificación profesional universal. Las reglas horarias históricas dependen de los datos del navegador y necesitan contraste documental para fechas antiguas.

## Fuentes y licencias

- Astronomy Engine 2.1.19, MIT, incluido con su licencia.
- Natural Earth, mapa de tierra a escala 1:110m, dominio público: https://www.naturalearthdata.com/about/terms-of-use/
- Open-Meteo/GeoNames: https://open-meteo.com/en/docs/geocoding-api . Servicio gratuito de uso no comercial; un despliegue comercial debe contratar el servicio adecuado o sustituirlo.
- Swiss Ephemeris: https://www.astro.com/swisseph/ . Solo referencia de pruebas y valores numéricos de ayanamsa.
- Google Fonts: DM Sans y Manrope, con alternativas del sistema.
