const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total");
const estadoCarrito = document.getElementById("estado-carrito");
const botonComprar = document.getElementById("comprar");
const enlaceCarrito = document.querySelector(".nav__link--cart");

function avisarCarrito(mensaje, guardado) {
  estadoCarrito.textContent = guardado
    ? mensaje
    : `${mensaje} El navegador no pudo guardar el cambio para la próxima visita.`;
}

function mostrarCarrito(productos) {
  let unidades = 0;
  let total = 0;
  listaCarrito.replaceChildren();

  for (const producto of productos) {
    const cantidad = cantidadProducto(producto.id);

    if (cantidad === 0) {
      continue;
    }

    const subtotal = producto.precio * cantidad;
    unidades += cantidad;
    total += subtotal;
    listaCarrito.append(crearFilaCarrito(producto, cantidad, subtotal, productos));
  }

  if (unidades === 0) {
    const aviso = document.createElement("li");
    aviso.className = "list-group-item";
    aviso.textContent = "El carrito está vacío.";
    listaCarrito.append(aviso);
  }

  actualizarContadorCarrito(unidades);
  totalCarrito.textContent = formatoPrecio.format(total);
  botonComprar.disabled = unidades === 0;
}

function crearFilaCarrito(producto, cantidad, subtotal, productos) {
  const fila = document.createElement("li");
  fila.className = "list-group-item d-flex flex-wrap align-items-center gap-2";

  const texto = document.createElement("span");
  texto.className = "me-auto";
  texto.textContent =
    `${producto.titulo} · ${formatoPrecio.format(producto.precio)} c/u · Subtotal ${formatoPrecio.format(subtotal)}`;

  const campo = document.createElement("input");
  campo.id = `cantidad-${producto.id}`;
  campo.className = "form-control w-auto";
  campo.type = "number";
  campo.min = "1";
  campo.step = "1";
  campo.value = cantidad;
  campo.setAttribute("aria-label", `Cantidad de ${producto.titulo}`);

  const etiqueta = document.createElement("label");
  etiqueta.htmlFor = campo.id;
  etiqueta.textContent = "Cantidad";

  campo.addEventListener("change", () => {
    const nuevaCantidad = campo.valueAsNumber;

    if (!Number.isSafeInteger(nuevaCantidad) || nuevaCantidad < 1) {
      campo.value = cantidad;
      estadoCarrito.textContent = "Ingresá una cantidad entera mayor o igual a uno.";
      return;
    }

    const teniaFoco = document.activeElement === campo;
    const guardado = cambiarCantidadProducto(producto.id, nuevaCantidad);
    mostrarCarrito(productos);

    if (teniaFoco) {
      document.getElementById(campo.id)?.focus();
    }

    avisarCarrito(`Cantidad actualizada. Total ${totalCarrito.textContent}.`, guardado);
  });

  const quitar = document.createElement("button");
  quitar.type = "button";
  quitar.className = "btn btn-outline-secondary";
  quitar.textContent = "Quitar";
  quitar.setAttribute("aria-label", `Quitar ${producto.titulo} del carrito`);

  quitar.addEventListener("click", () => {
    const guardado = eliminarProductoDelCarrito(producto.id);
    mostrarCarrito(productos);

    const siguiente = listaCarrito.querySelector("button") ?? enlaceCarrito;
    siguiente.focus();
    avisarCarrito(`${producto.titulo} se quitó del carrito.`, guardado);
  });

  fila.append(texto, etiqueta, campo, quitar);
  return fila;
}

function inicializarCarrito() {
  mostrarCarrito([]);

botonComprar.addEventListener("click", () => {
  const importe = totalCarrito.textContent;
  estadoCarrito.textContent =
    `Compra simulada por ${importe}. Tus productos siguen en el carrito.`;
});
}