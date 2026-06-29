'use strict';

// =============================================
// MoveUp Gym — JavaScript principal
// =============================================

// --- Toast de bienvenida (index.html) ---
const toastBienvenidaEl = document.getElementById('toastBienvenida');
if (toastBienvenidaEl) {
  const toastBienvenida = new bootstrap.Toast(toastBienvenidaEl, { delay: 4000 });
  // Mostrar el toast 1 segundo después de cargar la página
  window.addEventListener('load', () => {
    setTimeout(() => toastBienvenida.show(), 1000);
  });
}

// --- Modal de planes (index.html) ---
// Captura de evento: click en botones "Seleccionar" para poblar el modal con los datos del plan
document.querySelectorAll('.btn-seleccionar').forEach(btn => {
  btn.addEventListener('click', function () {
    const clases  = this.dataset.plan;
    const precio  = this.dataset.precio;
    const elClases  = document.getElementById('modalPlanClases');
    const elPrecio  = document.getElementById('modalPlanPrecio');
    if (elClases)  elClases.textContent  = clases;
    if (elPrecio)  elPrecio.textContent  = precio;

    // Resaltar visualmente el plan seleccionado
    document.querySelectorAll('.plan-card').forEach(c => c.classList.remove('selected'));
    this.closest('.plan-card').classList.add('selected');
  });
});

// --- Formulario de reserva con validación (reservas.html) ---
const formReserva = document.getElementById('formReserva');
if (formReserva) {

  // Pre-seleccionar clase si viene por query string (ej: reservas.html?clase=yoga)
  const params      = new URLSearchParams(window.location.search);
  const claseParam  = params.get('clase');
  const selectClase = document.getElementById('selectClase');
  if (claseParam && selectClase) {
    selectClase.value = claseParam;
  }

  // Captura de evento: input en tiempo real para mostrar resumen de reserva
  const camposClave = ['inputNombre', 'selectClase', 'selectHorario', 'inputFecha'];
  camposClave.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', actualizarResumen);
  });

  function actualizarResumen() {
    const nombre  = document.getElementById('inputNombre')?.value.trim();
    const clase   = document.getElementById('selectClase')?.value;
    const horario = document.getElementById('selectHorario')?.value;
    const fecha   = document.getElementById('inputFecha')?.value;
    const resumen = document.getElementById('resumenReserva');

    if (nombre && clase && horario && fecha) {
      const fechaFmt = new Date(fecha + 'T00:00').toLocaleDateString('es-AR', {
        weekday: 'long', day: 'numeric', month: 'long'
      });
      resumen.innerHTML = `<strong>Resumen:</strong> ${nombre} — ${clase} el ${fechaFmt} a las ${horario} hs`;
      resumen.classList.remove('d-none');
    } else {
      resumen.classList.add('d-none');
    }
  }

  // Captura de evento: submit con validación nativa de Bootstrap
  formReserva.addEventListener('submit', function (e) {
    e.preventDefault();
    e.stopPropagation();

    if (!this.checkValidity()) {
      this.classList.add('was-validated');
      return;
    }

    this.classList.add('was-validated');

    // Mostrar toast de confirmación
    const toastEl = document.getElementById('toastConfirmacion');
    const nombre  = document.getElementById('inputNombre').value.trim();
    const clase   = document.getElementById('selectClase').value;
    const horario = document.getElementById('selectHorario').value;
    const msgEl   = document.getElementById('toastMensaje');

    if (msgEl) {
      msgEl.textContent = `¡Listo, ${nombre}! Tu lugar en ${clase} a las ${horario} hs está reservado.`;
    }

    if (toastEl) {
      const toast = new bootstrap.Toast(toastEl, { delay: 5000 });
      toast.show();
    }

    // Resetear formulario después de 1s
    setTimeout(() => {
      this.reset();
      this.classList.remove('was-validated');
      document.getElementById('resumenReserva')?.classList.add('d-none');
    }, 1000);
  });
}

// --- Fecha mínima: hoy (reservas.html) ---
const inputFecha = document.getElementById('inputFecha');
if (inputFecha) {
  const hoy = new Date().toISOString().split('T')[0];
  inputFecha.setAttribute('min', hoy);
}

// --- Highlight de link activo en navbar según página actual ---
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});
