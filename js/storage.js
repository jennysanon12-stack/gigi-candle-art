const CLAVE_CARRITO = "gigi-candle-art-carrito";

function obtenerCarrito() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE_CARRITO) ?? "{}");

    if (datos && typeof datos === "object" && !Array.isArray(datos)) {
      return datos;
    }
  } catch (error) {
    console.warn("No se pudo recuperar el carrito.", error);
  }

  return {};
}

function guardarCarrito(carrito) {
  try {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
    return true;
  } catch (error) {
    console.warn("No se pudo guardar el carrito.", error);
    return false;
  }
}