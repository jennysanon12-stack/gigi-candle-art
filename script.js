actualizarContadorCarrito(contarUnidadesCarrito());

if (document.getElementById("catalogo")) {
  cargarCatalogo();
} else if (document.getElementById("lista-carrito")) {
  cargarPaginaCarrito();
}

if (document.getElementById("formulario")) {
  inicializarContacto();
}