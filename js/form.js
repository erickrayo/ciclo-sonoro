const form = document.getElementById("contact-form");
const nombreInput = document.getElementById("nombre");
const emailInput = document.getElementById("email");
const actividadSelect = document.getElementById("actividad");
const mensajeTextarea = document.getElementById("mensaje");

const errorNombre = document.getElementById("error-nombre");
const errorEmail = document.getElementById("error-email");
const errorActividad = document.getElementById("error-actividad");
const errorMensaje = document.getElementById("error-mensaje");
const feedback = document.getElementById("form-feedback");

function limpiarEstado(input, errorEl) {
  input.classList.remove("input-error");
  errorEl.textContent = "";
}

function mostrarError(input, errorEl, texto) {
  input.classList.add("input-error");
  errorEl.textContent = texto;
}

function validarNombre() {
  const valor = nombreInput.value.trim();
  limpiarEstado(nombreInput, errorNombre);

  if (valor.length < 2) {
    mostrarError(nombreInput, errorNombre, "Escribe tu nombre completo.");
    return false;
  }
  return true;
}

function validarEmail() {
  const valor = emailInput.value.trim();
  const patron = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  limpiarEstado(emailInput, errorEmail);

  if (!valor) {
    mostrarError(emailInput, errorEmail, "Introduce un correo electrónico.");
    return false;
  }
  if (!patron.test(valor)) {
    mostrarError(emailInput, errorEmail, "El formato del correo no parece válido.");
    return false;
  }
  return true;
}

function validarActividad() {
  limpiarEstado(actividadSelect, errorActividad);

  if (!actividadSelect.value) {
    mostrarError(actividadSelect, errorActividad, "Selecciona una actividad.");
    return false;
  }
  return true;
}

function validarMensaje() {
  const valor = mensajeTextarea.value.trim();
  limpiarEstado(mensajeTextarea, errorMensaje);

  if (valor.length < 10) {
    mostrarError(mensajeTextarea, errorMensaje, "Escribe al menos 10 caracteres.");
    return false;
  }
  return true;
}

nombreInput.addEventListener("input", validarNombre);
emailInput.addEventListener("input", validarEmail);
actividadSelect.addEventListener("change", validarActividad);
mensajeTextarea.addEventListener("input", validarMensaje);

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  feedback.textContent = "";
  feedback.classList.remove("is-success", "is-error");

  const okNombre = validarNombre();
  const okEmail = validarEmail();
  const okActividad = validarActividad();
  const okMensaje = validarMensaje();

  if (!okNombre || !okEmail || !okActividad || !okMensaje) {
    feedback.textContent = "Revisa los campos marcados antes de enviar.";
    feedback.classList.add("is-error");
    return;
  }

  feedback.textContent = "Solicitud enviada. Te responderemos por correo lo antes posible.";
  feedback.classList.add("is-success");
  form.reset();
});