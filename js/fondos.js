// ── Fotos del salón ───────────────────────────────────────────
// Para usar fotos reales: reemplaza los archivos de /img conservando
// el nombre (salon-1.jpg, salon-2.jpg, ...) o agrega más rutas aquí.
// Las rutas son relativas a la carpeta raíz de SIRO.
// Recomendado: JPG horizontal de ~1920×1080 px y menos de 500 KB.
window.SIRO_FONDOS = [
  'img/salon-1.jpg',
  'img/salon-2.jpg',
  'img/salon-3.jpg',
];

(function () {
  const script = document.currentScript;
  const base = new URL('../', script.src); // carpeta raíz de SIRO
  const urls = window.SIRO_FONDOS.map(r => new URL(r, base).href);

  function leerIndice() {
    try { return parseInt(localStorage.getItem('siro_fondo') || '0', 10) || 0; }
    catch (e) { return 0; }
  }

  function aplicar(i) {
    const n = urls.length;
    if (!n) return 0;
    i = ((i % n) + n) % n;
    document.documentElement.style.setProperty('--bg-img', `url("${urls[i]}")`);
    try { localStorage.setItem('siro_fondo', String(i)); } catch (e) {}
    return i;
  }

  // Precarga para que el cambio de foto sea suave
  urls.forEach(u => { const img = new Image(); img.src = u; });

  window.SiroFondo = {
    total: urls.length,
    actual: aplicar(leerIndice()),
    ir(i) { this.actual = aplicar(i); return this.actual; },
    siguiente() { return this.ir(this.actual + 1); },
    anterior()  { return this.ir(this.actual - 1); },
  };
})();
