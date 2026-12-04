const formatoPrecio = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0
});

function actualizarContadorCarrito(unidades) {
  document.getElementById("contador").textContent = unidades;
}