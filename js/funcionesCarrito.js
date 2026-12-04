let carrito = obtenerCarrito();

function cantidadProducto(id) {
  const cantidad = carrito[id];
  return Number.isSafeInteger(cantidad) && cantidad > 0 ? cantidad : 0;
}

function agregarAlCarrito(id) {
  return cambiarCantidadProducto(id, cantidadProducto(id) + 1);
}

function cambiarCantidadProducto(id, cantidad) {
  if (cantidad === 0) {
    delete carrito[id];
  } else {
    carrito[id] = cantidad;
  }

  return guardarCarrito(carrito);
}

function eliminarProductoDelCarrito(id) {
  return cambiarCantidadProducto(id, 0);
}

function vaciarCarritoCompleto() {
  carrito = {};
  return guardarCarrito(carrito);
}

function contarUnidadesCarrito() {
  return Object.keys(carrito).reduce((total, id) => total + cantidadProducto(id), 0);
}