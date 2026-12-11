// ── Sesión ────────────────────────────────────────────────────
function getUser() {
  const u = sessionStorage.getItem('siro_user');
  return u ? JSON.parse(u) : null;
}

function requireAuth() {
  const user = getUser();
  if (!user) { window.location.href = '../index.html'; return null; }
  return user;
}

function cerrarSesion() {
  sessionStorage.removeItem('siro_user');
  window.location.href = '../index.html';
}

function esDuena() {
  const u = getUser();
  return u && u.perfil === 'Dueña';
}

// ── Navbar dinámica ───────────────────────────────────────────
const HOJA_SVG = '<svg class="logo-hoja" viewBox="0 0 24 24"><path fill="currentColor" d="M21 3C10 3 4 8.5 4 16c0 1.6.4 3 1 4l1.4-1.4C9 13 13 10 17 8c-3.4 2.6-6.5 6-8.4 10.3C9.6 18.8 10.8 19 12 19c6.5 0 9-6.5 9-16z"/></svg>';

const ICONOS = {
  dashboard:      '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
  reservaciones:  '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  disponibilidad: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="8.5" cy="14.5" r="1"/><circle cx="12" cy="14.5" r="1"/><circle cx="15.5" cy="14.5" r="1"/>',
  clientes:       '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M15.5 5.2a3.4 3.4 0 0 1 0 6.6M18 14.8c2 .7 3.2 2.4 3.6 5.2"/>',
  pagos:          '<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10.5h18M7 15h3"/>',
  contratos:      '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8.5 12.5h7M8.5 16h4.5"/>',
  configuracion:  '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  salir:          '<path d="M14 4h3a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-3M10 16l-4-4 4-4M6 12h10"/>',
  editar:         '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
  eliminar:       '<path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 12a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2l1-12M9 7V4.5h6V7"/>',
  cerrar:         '<path d="M6 6l12 12M18 6L6 18"/>',
  historial:      '<path d="M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1z"/><path d="M16 5h1.5A1.5 1.5 0 0 1 19 6.5v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-13A1.5 1.5 0 0 1 6.5 5H8M9 11h6M9 15h4"/>',
  ver:            '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  imprimir:       '<path d="M7 9V3.5h10V9M7 17.5H5a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4.5a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
  reloj:          '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
};
function icono(nombre) {
  return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[nombre] || ''}</svg>`;
}

function renderNavbar(paginaActiva) {
  const user = requireAuth();
  if (!user) return;

  const links = [
    { href: 'dashboard.html',      label: 'Inicio',         key: 'dashboard' },
    { href: 'reservaciones.html',  label: 'Reservaciones',  key: 'reservaciones' },
    { href: 'disponibilidad.html', label: 'Disponibilidad', key: 'disponibilidad' },
    { href: 'pagos.html',          label: 'Contratos',      key: 'pagos', ico: 'contratos' },
    { href: 'clientes.html',       label: 'Clientes',       key: 'clientes' },
  ];
  if (esDuena()) {
    links.push({ href: 'configuracion.html', label: 'Configuración', key: 'configuracion' });
  }

  const iniciales = user.nombre.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();

  document.getElementById('navbar').innerHTML = `
    <a class="logo" href="dashboard.html" aria-label="SIRO · Salón Oyamel">
      <span class="logo-linea">SAL<span class="g">ÓN</span> ${HOJA_SVG}</span>
      <span class="logo-linea"><span style="display:inline-flex;transform:scaleX(-1)">${HOJA_SVG}</span>OYA<span class="g">MEL</span></span>
      <span class="logo-tag">SISTEMA DE <span class="g">RESERVACIONES</span></span>
    </a>
    <a class="logo-mark" href="dashboard.html" aria-label="SIRO · Salón Oyamel">${HOJA_SVG}</a>
    <ul class="nav-links">
      ${links.map(l => `
        <li class="nav-${l.key}"><a href="${l.href}" class="${l.key === paginaActiva ? 'active' : ''}" aria-label="${l.label}">
          ${icono(l.ico || l.key)}<span class="nav-txt">${l.label}</span>
        </a></li>
      `).join('')}
    </ul>
    <div class="navbar-user">
      <div class="avatar" title="${user.nombre} · ${user.perfil}">${iniciales}</div>
      <div class="quien"><strong>${user.nombre}</strong><em>${user.perfil}</em></div>
      <button class="btn-logout" onclick="cerrarSesion()" aria-label="Salir">${icono('salir')}<span>Salir</span></button>
    </div>
  `;

}

// ── Datos simulados (localStorage) ───────────────────────────
function getData(key) {
  const d = localStorage.getItem('siro_' + key);
  return d ? JSON.parse(d) : [];
}

function saveData(key, data) {
  localStorage.setItem('siro_' + key, JSON.stringify(data));
}

// ── Versión de los datos ─────────────────────────────────────
// Al cambiar este número, SIRO borra TODO lo guardado en el navegador y empieza limpio.
// No lo cambies en actualizaciones normales: solo si quieres reiniciar el sistema.
const SIRO_VERSION_DATOS = 'produccion-1';
(function reiniciarSiCambioVersion() {
  if (localStorage.getItem('siro_version') === SIRO_VERSION_DATOS) return;
  Object.keys(localStorage).filter(k => k.startsWith('siro_')).forEach(k => localStorage.removeItem(k));
  Object.keys(sessionStorage).filter(k => k.startsWith('siro_')).forEach(k => sessionStorage.removeItem(k));
  localStorage.setItem('siro_version', SIRO_VERSION_DATOS);
})();

// Datos iniciales de un sistema nuevo (sin clientes, reservaciones ni contratos)
function initData() {
  const inicial = (clave, valor) => { if (!localStorage.getItem('siro_' + clave)) saveData(clave, valor); };
  inicial('clientes', []);
  inicial('reservaciones', []);
  inicial('contratos', []);
  inicial('pagos', []);
  inicial('folios', { R: 0, C: 0 });
  inicial('usuarios', USUARIOS_INICIALES);
  // Renta y contrato: se configuran en Configuración antes de usar el sistema
  inicial('config', { costoPorMesa: 0, personasPorMesa: 10, anticipoPct: 30, arrendador: '' });
  // Servicios: solo la Loza con sus piezas (precios por configurar)
  inicial('servicios', [{
    id: 1, nombre: 'Loza', tipo: 'piezas', costo: 0,
    piezas: [
      { id: 1, nombre: 'Plato',       grupo: '',          costo: 0 },
      { id: 2, nombre: 'Tazón',       grupo: '',          costo: 0 },
      { id: 3, nombre: 'Plato chico', grupo: '',          costo: 0 },
      { id: 4, nombre: 'Cuchara',     grupo: 'Cubiertos', costo: 0 },
      { id: 5, nombre: 'Tenedor',     grupo: 'Cubiertos', costo: 0 },
      { id: 6, nombre: 'Cuchillo',    grupo: 'Cubiertos', costo: 0 },
      { id: 7, nombre: 'Vaso',        grupo: '',          costo: 0 },
      { id: 8, nombre: 'Taza',        grupo: '',          costo: 0 },
    ],
  }]);
  // Colores de mantelería más comunes (se pueden quitar o agregar en Configuración)
  inicial('colores', [
    { id: 1,  nombre: 'Blanco',      hex: '#ffffff' },
    { id: 2,  nombre: 'Marfil',      hex: '#f3ead6' },
    { id: 3,  nombre: 'Champaña',    hex: '#e8d3a9' },
    { id: 4,  nombre: 'Dorado',      hex: '#c9a24a' },
    { id: 5,  nombre: 'Plata',       hex: '#c0c4c8' },
    { id: 6,  nombre: 'Negro',       hex: '#1d1d1f' },
    { id: 7,  nombre: 'Rosa palo',   hex: '#e8bfc0' },
    { id: 8,  nombre: 'Vino',        hex: '#6e1f2f' },
    { id: 9,  nombre: 'Azul marino', hex: '#1f2f55' },
    { id: 10, nombre: 'Verde olivo', hex: '#6b7446' },
  ]);
}

// ══ Usuarios ═════════════════════════════════════════════════
// Se guardan en este navegador. auth.js tiene la misma lista inicial.
const USUARIOS_INICIALES = [
  { id: 1, usuario: 'duena',     contrasena: '1234', clave: 'duena',     perfil: 'Dueña',     nombre: 'Dueña' },
  { id: 2, usuario: 'asistente', contrasena: '1234', clave: 'asistente', perfil: 'Asistente', nombre: 'Asistente' },
];
function getUsuarios() {
  const u = getData('usuarios');
  if (Array.isArray(u) && u.length) return u;
  saveData('usuarios', USUARIOS_INICIALES);
  return USUARIOS_INICIALES.map(x => ({ ...x }));
}

// Una reservación que siguió Pendiente y su fecha ya pasó se cancela sola
function cancelarPendientesVencidas() {
  const hoy = hoyISO();
  const res = getData('reservaciones');
  const vencidas = res.filter(r => r.estado === 'Pendiente' && r.fecha < hoy);
  if (!vencidas.length) return 0;
  const motivo = 'Cancelada automáticamente: no se confirmó antes del evento';
  saveData('reservaciones', res.map(r => vencidas.includes(r)
    ? { ...r, estado: 'Cancelada', motivoCancelacion: motivo, canceladaAuto: true } : r));
  vencidas.forEach(r => cancelarContratoDe(r.id, motivo));
  return vencidas.length;
}

// Teléfono: exactamente 10 dígitos → formato 000-000-0000 (o null si no es válido)
function normalizarTelefono(t) {
  const d = String(t || '').replace(/\D/g, '');
  return d.length === 10 ? `${d.slice(0,3)}-${d.slice(3,6)}-${d.slice(6)}` : null;
}
// Un cliente tiene eventos activos si alguna reservación no cancelada es de hoy en adelante
function eventosActivosDe(clienteId) {
  const hoy = hoyISO();
  return getData('reservaciones').filter(r => r.clienteId === clienteId && r.estado !== 'Cancelada' && r.fecha >= hoy);
}

// ══ Contratos ════════════════════════════════════════════════
function configContrato() {
  const c = getData('config');
  return {
    costoPorMesa:    Number(c.costoPorMesa ?? 0),
    personasPorMesa: Number(c.personasPorMesa) || 10,
    arrendador:      c.arrendador || '',
    anticipoPct:     Number(c.anticipoPct ?? 30),
  };
}
function mesasSugeridas(personas) {
  return Math.ceil((Number(personas) || 0) / configContrato().personasPorMesa);
}
function mesasDe(r) { return Number(r.mesas) || mesasSugeridas(r.personas); }
function costoLoza(r) {
  return (r.servicios || []).filter(s => s.piezas).reduce((t, s) => t + s.piezas.reduce((x, p) => x + p.cantidad * p.costo, 0), 0);
}
function costoOtrosServicios(r) {
  return (r.servicios || []).filter(s => !s.piezas).reduce((t, s) => t + (Number(s.costo) || 0), 0);
}
// Desglose completo de un contrato a partir de su reservación
function desgloseContrato(c, r) {
  const mesas = mesasDe(r);
  const costoPorMesa = Number(c.costoPorMesa ?? configContrato().costoPorMesa);
  const renta = mesas * costoPorMesa;
  const loza = costoLoza(r);
  const otros = costoOtrosServicios(r);
  const ajuste = Number(c.ajuste) || 0;
  const total = Math.max(0, renta + loza + otros + ajuste);
  const pagos = getData('pagos').filter(p => p.contratoId === c.id).sort((a, b) => a.fecha.localeCompare(b.fecha) || a.id - b.id);
  const pagado = pagos.reduce((t, p) => t + Number(p.monto), 0);
  return { mesas, costoPorMesa, renta, loza, otros, ajuste, total, pagos, pagado, saldo: Math.max(0, total - pagado) };
}
// Recalcula total y saldo guardados, y ajusta el estado de la reservación
function recalcularContrato(id, { marcarCambio = false } = {}) {
  const contratos = getData('contratos');
  const c = contratos.find(x => x.id === id);
  if (!c) return null;
  if (c.estado === 'Cancelado') return { ...c, antes: c.total };
  const reservaciones = getData('reservaciones');
  const r = reservaciones.find(x => x.id === c.reservacionId);
  if (!r) return c;
  const d = desgloseContrato(c, r);
  const antes = c.total;
  c.total = d.total;
  c.saldoPendiente = d.saldo;
  if (marcarCambio && c.impresoEn && antes !== d.total) c.cambiosSinImprimir = true;
  saveData('contratos', contratos);
  if (r.estado !== 'Cancelada' && r.estado !== 'Completada') {
    const nuevo = d.saldo === 0 && d.pagado > 0 ? 'Liquidada' : (r.estado === 'Liquidada' ? 'Confirmada' : r.estado);
    if (nuevo !== r.estado) saveData('reservaciones', reservaciones.map(x => x.id === r.id ? { ...x, estado: nuevo } : x));
  }
  return { ...c, antes };
}
// Cancela el contrato de una reservación (los pagos se conservan en el historial)
function cancelarContratoDe(resId, motivo) {
  const contratos = getData('contratos');
  const c = contratos.find(x => x.reservacionId === resId);
  if (!c || c.estado === 'Cancelado') return null;
  c.estado = 'Cancelado';
  c.motivoCancelacion = motivo || '';
  c.canceladoEn = hoyISO();
  c.saldoPendiente = 0;
  saveData('contratos', contratos);
  return c;
}
function contratoDeReservacion(resId) { return getData('contratos').find(c => c.reservacionId === resId) || null; }

// Aviso breve en pantalla
function avisar(msg) {
  let t = document.getElementById('siro-aviso');
  if (!t) {
    t = document.createElement('div'); t.id = 'siro-aviso'; t.className = 'siro-aviso'; t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.textContent = msg; t.classList.add('visible');
  clearTimeout(avisar.t); avisar.t = setTimeout(() => t.classList.remove('visible'), 4500);
}

// ── Utilidades ────────────────────────────────────────────────
function formatFecha(f) {
  if (!f) return '—';
  const [y,m,d] = f.split('-');
  const meses = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  return `${d} ${meses[parseInt(m)-1]} ${y}`;
}

function formatMoney(n) {
  const v = Number(n) || 0;
  return (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function badgeEstado(estado) {
  const map = {
    'Pendiente':  'badge-pendiente',
    'Confirmada': 'badge-confirmada',
    'Cancelada':  'badge-cancelada',
    'Liquidada':  'badge-liquidada',
    'Completada': 'badge-completada',
  };
  return `<span class="badge ${map[estado] || ''}">${estado}</span>`;
}

// Total de los servicios adicionales guardados en una reservación
function totalServicios(r) {
  return (r && r.servicios || []).reduce((t, sv) =>
    t + (sv.piezas ? sv.piezas.reduce((x, p) => x + p.cantidad * p.costo, 0) : Number(sv.costo) || 0), 0);
}

// Fecha de hoy (hora local) en formato AAAA-MM-DD
function hoyISO(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function nextId(arr) {
  return arr.length > 0 ? Math.max(...arr.map(x => x.id)) + 1 : 1;
}

// Folios consecutivos: se recuerdan aunque se borren registros, así nunca se repiten
function numeroFolio(f) { return parseInt(String(f || '').split('-')[1]) || 0; }
function contadoresFolio() {
  const c = getData('folios');
  return Array.isArray(c) ? {} : c;
}
function guardarContadoresFolio() {
  const c = contadoresFolio();
  [['R', 'reservaciones'], ['C', 'contratos']].forEach(([pre, clave]) => {
    const max = getData(clave).reduce((m, x) => Math.max(m, numeroFolio(x.folio)), 0);
    c[pre] = Math.max(c[pre] || 0, max);
  });
  saveData('folios', c);
}
function nextFolio(arr, prefix) {
  const c = contadoresFolio();
  const max = arr.reduce((m, x) => Math.max(m, numeroFolio(x.folio)), 0);
  const n = Math.max(c[prefix] || 0, max) + 1;
  c[prefix] = n;
  saveData('folios', c);
  return `${prefix}-${String(n).padStart(4,'0')}`;
}

// Borra las reservaciones de eventos que ya pasaron y sus contratos.
// Se conservan los clientes, los eventos próximos y los pagos (la ganancia no se pierde).
function eventosPasados() {
  const hoy = hoyISO();
  const res = getData('reservaciones').filter(r => r.fecha < hoy);
  const ids = new Set(res.map(r => r.id));
  const contratos = getData('contratos').filter(c => ids.has(c.reservacionId));
  return { reservaciones: res, contratos };
}
function borrarEventosPasados() {
  guardarContadoresFolio();
  const { reservaciones, contratos } = eventosPasados();
  const idsRes = new Set(reservaciones.map(r => r.id));
  const porContrato = Object.fromEntries(contratos.map(c => [c.id, c]));
  // Los pagos se quedan (cuentan en la ganancia) con el folio y cliente guardados
  saveData('pagos', getData('pagos').map(p => {
    const c = porContrato[p.contratoId];
    if (!c) return p;
    const r = reservaciones.find(x => x.id === c.reservacionId);
    return { ...p, archivo: { contrato: c.folio, reservacion: r ? r.folio : '', cliente: r ? r.cliente : '' } };
  }));
  saveData('contratos', getData('contratos').filter(c => !porContrato[c.id]));
  saveData('reservaciones', getData('reservaciones').filter(r => !idsRes.has(r.id)));
  localStorage.setItem('siro_borrado_en', new Date().toISOString());
  return { reservaciones: reservaciones.length, contratos: contratos.length };
}

initData();
cancelarPendientesVencidas();
