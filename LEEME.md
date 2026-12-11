# SIRO · Sistema de Reservaciones del Salón Oyamel

El sistema viene **limpio**: sin clientes, reservaciones, contratos ni pagos, y
los folios empiezan en R-0001 y C-0001.

## Para empezar

1. Abre `index.html` en el navegador (Chrome o Edge recomendados).
2. Entra como **Dueña**: usuario `duena`, contraseña `1234`.
3. En **Configuración**:
   - **Usuarios del sistema:** cambia el usuario, el nombre y la contraseña de la
     Dueña y de la Asistente. Las contraseñas iniciales (`1234`) son solo para el primer acceso.
   - **Renta y contrato:** escribe el **costo por mesa**, las personas por mesa,
     el % de anticipo sugerido y el **nombre del arrendador** (sale en la hoja de firmas).
   - **Piezas de Loza:** pon el precio de cada pieza (vienen en $0).
   - **Servicios adicionales:** agrega los que ofrezcas (DJ, pastel, etc.).
   - **Colores de mantelería:** vienen 10 colores comunes; quita o agrega los tuyos.
4. Fotos del salón para la pantalla de inicio: ver `img/LEEME.txt`.

## Importante: dónde se guardan los datos

SIRO guarda todo **en el navegador de la computadora donde se usa**. Por eso:

- Usa siempre la **misma computadora y el mismo navegador**.
- No borres el historial ni los "datos de sitios" de ese navegador, porque se perderían los registros.
- Descarga un respaldo de vez en cuando: Configuración → Zona de peligro →
  "Descargar respaldo antes de borrar". Este botón no borra nada.
- Para usarlo en varias computadoras a la vez y compartir los datos, hace falta un servidor.

## Reiniciar el sistema otra vez

En `js/app.js` y `js/auth.js`, cambia el valor de `SIRO_VERSION_DATOS`
(por ejemplo de `'produccion-1'` a `'produccion-2'`) **en los dos archivos**.
Al abrir SIRO se borrará todo y empezará limpio. No lo cambies en actualizaciones normales.
