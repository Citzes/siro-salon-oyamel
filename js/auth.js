// Misma versión que en app.js: si cambia, se borra todo y SIRO empieza limpio
const SIRO_VERSION_DATOS = 'produccion-1';
(function reiniciarSiCambioVersion() {
  if (localStorage.getItem('siro_version') === SIRO_VERSION_DATOS) return;
  Object.keys(localStorage).filter(k => k.startsWith('siro_')).forEach(k => localStorage.removeItem(k));
  Object.keys(sessionStorage).filter(k => k.startsWith('siro_')).forEach(k => sessionStorage.removeItem(k));
  localStorage.setItem('siro_version', SIRO_VERSION_DATOS);
})();

// Usuarios: se guardan en este navegador y se cambian en Configuración.
// Si aún no hay ninguno guardado, se usan estos iniciales.
const USUARIOS_INICIALES = [
  { id: 1, usuario: 'duena',     contrasena: '1234', clave: 'duena',     perfil: 'Dueña',     nombre: 'Dueña' },
  { id: 2, usuario: 'asistente', contrasena: '1234', clave: 'asistente', perfil: 'Asistente', nombre: 'Asistente' },
];
function leerUsuarios() {
  try {
    const u = JSON.parse(localStorage.getItem('siro_usuarios'));
    if (Array.isArray(u) && u.length) return u;
  } catch (e) {}
  localStorage.setItem('siro_usuarios', JSON.stringify(USUARIOS_INICIALES));
  return USUARIOS_INICIALES;
}

let perfilSeleccionado = 'duena';

function seleccionarPerfil(perfil, btn) {
  perfilSeleccionado = perfil;
  document.querySelectorAll('.perfil-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function iniciarSesion() {
  const usuario    = document.getElementById('usuario').value.trim();
  const contrasena = document.getElementById('contrasena').value.trim();
  const alerta     = document.getElementById('alerta');

  if (!usuario || !contrasena) {
    mostrarAlerta('Por favor completa todos los campos.');
    return;
  }

  const user = leerUsuarios().find(u =>
    u.usuario.toLowerCase() === usuario.toLowerCase() &&
    u.contrasena === contrasena &&
    u.clave === perfilSeleccionado
  );

  if (!user) {
    mostrarAlerta('Usuario o contraseña incorrectos.');
    return;
  }

  // Guardar sesión
  const { contrasena: _c, ...sesion } = user;   // la contraseña no se guarda en la sesión
  sessionStorage.setItem('siro_user', JSON.stringify(sesion));
  window.location.href = 'pages/dashboard.html';
}

function mostrarAlerta(msg) {
  const alerta = document.getElementById('alerta');
  alerta.textContent = msg;
  alerta.style.display = 'flex';
  setTimeout(() => alerta.style.display = 'none', 3500);
}

// Enter para login
document.addEventListener('keydown', e => {
  if (e.key === 'Enter') iniciarSesion();
});
