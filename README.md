# SIRO · Sistema de Reservaciones del Salón Oyamel

Sistema web para administrar las reservaciones, los clientes, los contratos y los pagos del **Salón de Eventos Oyamel** (Zitácuaro, Michoacán).

🔗 **Demo en línea:** https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/

| Perfil | Usuario | Contraseña |
|---|---|---|
| Dueña | `duena` | `1234` |
| Asistente | `asistente` | `1234` |

> Los datos se guardan en el navegador de cada persona. La demo empieza vacía y lo que registres solo lo ves tú.

---

## Funcionalidades

- **Inicio de sesión con dos perfiles.** La **Dueña** tiene acceso a todo. La **Asistente** no ve la Configuración ni las ganancias.
- **Inicio (dashboard).** Muestra las reservaciones activas, las pendientes de confirmar, el saldo por cobrar y los clientes registrados. La Dueña ve además la gráfica de ganancia por semana, mes o año y el porcentaje de clientes nuevos.
- **Reservaciones.**
  - Alta, modificación, detalle y cancelación con motivo.
  - El cliente se busca por teléfono y se piden mesas, horario, color de mantelería y servicios adicionales.
  - La loza se desglosa por pieza.
  - Hay listas separadas de próximos eventos y eventos pasados.
  - Una reservación pendiente se cancela sola cuando su fecha ya pasó.
- **Disponibilidad.** Calendario mensual con colores para libre, ocupado, pasado y hoy. Al pulsar un día libre se registra una reservación con esa fecha.
- **Contratos y pagos.**
  - El contrato se genera desde una reservación y su total se calcula como mesas × costo + loza + servicios ± ajuste.
  - Se registran anticipos y pagos hasta liquidar.
  - El total se recalcula solo cuando cambia la reservación.
  - El contrato se imprime en 3 hojas, listo para firmar o para guardar como PDF.
- **Clientes.** Alta, edición, historial y eliminación. No deja eliminar a un cliente que tiene eventos próximos.
- **Configuración** (solo la Dueña):
  - Costo por mesa y anticipo sugerido.
  - Precios de loza, servicios adicionales y colores de mantelería.
  - Usuarios y contraseñas.
  - Respaldo en JSON y borrado de eventos pasados, protegido con contraseña.
- **Validaciones.** El teléfono debe tener 10 dígitos, el domicilio es obligatorio, no se aceptan fechas pasadas ni fechas ya ocupadas, y la hora de fin debe ser posterior a la de inicio.
- **Folios consecutivos.** Las reservaciones llevan folio `R-0001` y los contratos `C-0001`.
- **Diseño adaptable** a computadora y celular.

## Tecnologías

| Capa | Tecnología |
|---|---|
| Interfaz | HTML5 y CSS3 (variables CSS, grid, flexbox) |
| Lógica | JavaScript (ES6), sin frameworks ni dependencias |
| Datos | `localStorage` para los registros y `sessionStorage` para la sesión |
| Publicación | GitHub Pages (sitio estático) |

## Estructura del proyecto

```
├── index.html              # Inicio de sesión
├── pages/
│   ├── dashboard.html      # Inicio (resumen y gráficas)
│   ├── reservaciones.html  # Alta, edición, detalle y cancelación
│   ├── disponibilidad.html # Calendario mensual
│   ├── pagos.html          # Contratos y pagos
│   ├── contrato.html       # Formato de contrato para imprimir
│   ├── clientes.html       # Catálogo de clientes
│   └── configuracion.html  # Precios, catálogos, usuarios y respaldo
├── js/
│   ├── app.js              # Datos, menú, cálculos de contrato, folios y utilidades
│   ├── auth.js             # Inicio de sesión, usuarios y control de acceso
│   └── fondos.js           # Fotos del salón en el inicio de sesión
├── css/
│   └── styles.css          # Estilos de todo el sistema
├── img/                    # Logo y fotos del salón
└── LEEME.md                # Guía de puesta en marcha
```

## Cómo ejecutarlo

**En línea:** abre el enlace de la demo.

**En tu computadora:**

1. Descarga el repositorio (**Code → Download ZIP**) o clónalo:
   ```bash
   git clone https://github.com/TU-USUARIO/NOMBRE-DEL-REPO.git
   ```
2. Abre `index.html` en Google Chrome o Microsoft Edge. No requiere instalación ni servidor.

## Datos de prueba sugeridos

Para ver el sistema funcionando, entra como Dueña y sigue este orden:

1. **Configuración:** costo por mesa $300 y un servicio, por ejemplo DJ a $3,500.
2. **Clientes:** registra un cliente.
3. **Reservaciones:** crea una reservación con loza y el servicio.
4. **Contratos:** genera el contrato, registra pagos hasta liquidar e imprime el contrato.

## Documentación

El proyecto se entrega con tres documentos: el **Manual de usuario**, el **Documento de pruebas** (44 casos, todos aprobados) y el **Plan de capacitación**.

## Limitaciones conocidas

- Los datos viven en el navegador. No se comparten entre computadoras y se pierden si se borran los datos del sitio, por eso conviene descargar respaldos desde Configuración.

## Autores

- Andrés Lucas Yanelli
- Berrios Gonzalez Oliver Alexander
- Carranza Avila Perla Monserrat
- Elizalde Guzmán Luz Fernanda
- Martínez Mora Eduardo
- Reyes Quintana José Alberto

**Escuela:** Instituto Tecnológico de Zitácuaro\
**Materia:** Ingeniería de Software\
**Profesor:** Delgado Pichardo Mauricio\
**Año:** 2026
