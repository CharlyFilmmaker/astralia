# Validación de Astralia 2

29 de octubre de 2026.

## Referencia independiente

35 combinaciones: 18 de mayo a las 13:30 UTC de 1850, 1900, 1950, 2000, 2026, 2100 y 2199; cinco ubicaciones (latitudes −60, −12,0464, 0, 40,4167 y 60). Los resultados comparativos están guardados en `reference-fixtures.json`. Referencia: pyswisseph / Swiss Ephemeris 2.10.03, Moshier para planetas.

Máximas diferencias observadas:

| Cálculo | Grados |
| --- | ---: |
| Cúspides Placidus / Porfirio | 0,000649 |
| Longitudes de los diez cuerpos | 0,044354 |
| Nodo norte medio | 0,000110 |
| Lilith media proyectada a eclíptica | 0,000628 |
| Sol sideral Lahiri | 0,002805 |

La mayor diferencia planetaria fue la Luna en 2199; los modelos de ΔT para fechas futuras difieren. Estos límites describen la muestra, no garantizan un error global para cualquier fecha.

## Pruebas de cálculo

- Conversión UTC manual e IANA, invierno/verano en Madrid, hora repetida y hueco de cambio de hora en Nueva York, zona fraccionaria Katmandú.
- Ascendente en horizonte oriental a cinco latitudes, usando transformación independiente a coordenadas horizontales.
- Retornos solar y lunar con residuo de longitud menor de 0,000001°.
- Asignación a casas, signos enteros siderales, nodos opuestos, fórmula de Fortuna diurna.
- Comparación compuesta entre una hora conocida y otra desconocida, sin errores por puntos ausentes.
- Líneas AC/DC de astrocartografía verificadas en el horizonte para Sol, Luna y Júpiter.
- Edad de profección antes y después del cumpleaños; arco solar común a los puntos; aspectos menores.

## Navegador

Chrome: navegación por los módulos, cuatro sistemas de casas, cambio de zodíaco, perfiles, cartas comparadas, agenda exacta, efemérides y descargas, eclipses, mapa, relocalización, calendario, biblioteca, matriz y adaptación móvil sin desbordamiento horizontal. Pruebas adicionales de horarios repetidos, geocodificación real, lecturas temáticas, importación/exportación con zona y ocurrencia, SVG e informe imprimible.

## Exclusiones

No se han validado exhaustivamente todos los días, estaciones planetarias, nacimientos próximos al horizonte, regiones polares, horas históricas anteriores a la estandarización civil o reglas futuras de horario de verano. No se realiza una evaluación científica de las interpretaciones astrológicas.
