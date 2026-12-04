function inicializarContacto() {
  const formulario = document.getElementById("formulario");
  const estado = document.getElementById("estado-formulario");
  const botonEnviar = formulario.querySelector('button[type="submit"]');

  formulario.addEventListener("submit", async evento => {
    evento.preventDefault();

    for (const campo of formulario.querySelectorAll("[required]")) {
      campo.value = campo.value.trim();
    }

    const campoInvalido = formulario.querySelector(":invalid");

    if (campoInvalido) {
      const etiqueta = campoInvalido.labels[0].textContent.toLowerCase();
      estado.textContent = campoInvalido.validity.typeMismatch
        ? "Ingresá un correo electrónico válido."
        : `Completá el campo ${etiqueta}.`;

      campoInvalido.focus();
      campoInvalido.reportValidity();
      return;
    }

    estado.textContent = "Enviando consulta…";
    botonEnviar.disabled = true;

    try {
      const respuesta = await fetch(formulario.action, {
        method: "POST",
        body: new FormData(formulario),
        headers: { Accept: "application/json" }
      });

      if (!respuesta.ok) {
        throw new Error(`Formspree respondió con ${respuesta.status}`);
      }

      formulario.reset();
      estado.textContent = "Tu consulta se envió correctamente.";
    } catch (error) {
      console.error(error);
      estado.textContent = "No pudimos enviar la consulta. Intentá nuevamente.";
    } finally {
      botonEnviar.disabled = false;
    }
  });
}