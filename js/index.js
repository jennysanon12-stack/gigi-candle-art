const URL_API_PRODUCTOS =
  "https://api.github.com/repos/jennysanon12-stack/gigi-candle-art/contents/productos.json";

function crearFotoProducto(ruta, alt, clase) {
  const foto = document.createElement("img");
  foto.src = ruta;
  foto.alt = alt;
  foto.loading = "lazy";
  foto.className = clase;
  return foto;
}

function crearTarjetaProducto(producto, productos) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "card";

  const contenido = document.createElement("div");
  contenido.className = "card-body";

  const titulo = document.createElement("h3");
  titulo.className = "h5 mb-0";
  titulo.textContent = producto.titulo;

  const descripcion = document.createElement("p");
  descripcion.className = "mb-0 fw-normal text-body-secondary";
  descripcion.textContent = producto.descripcion;

  const precio = document.createElement("p");
  precio.className = "mb-0";
  precio.textContent = formatoPrecio.format(producto.precio);

  contenido.append(titulo, descripcion, precio);

  if (producto.detalle) {
    const detalle = document.createElement("details");
    const resumen = document.createElement("summary");
    resumen.textContent = "Ver segunda foto";

    detalle.append(
      resumen,
      crearFotoProducto(producto.detalle, producto.altDetalle, "img-fluid mt-2")
    );

    contenido.append(detalle);
  }

  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "btn boton";
  boton.textContent = "Agregar al carrito";
  boton.setAttribute("aria-label", `Agregar ${producto.titulo} al carrito`);

boton.addEventListener("click", () => {
  const guardado = agregarAlCarrito(producto.id);
  mostrarCarrito(productos);

  const aviso = document.getElementById("estado-carrito");
  const mensaje =
    `${producto.titulo} en el carrito. Cantidad ${cantidadProducto(producto.id)}.`;

  aviso.textContent = guardado
    ? mensaje
    : `${mensaje} El navegador no pudo guardar el cambio para la próxima visita.`;
});

  contenido.append(boton);
  tarjeta.append(
    crearFotoProducto(producto.imagen, producto.alt, "card-img-top"),
    contenido
  );

  return tarjeta;
}

async function obtenerProductos(rutaLocal) {
  const esLocal = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const respuesta = await fetch(esLocal ? rutaLocal : URL_API_PRODUCTOS);

  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status}`);
  }

  const datos = await respuesta.json();

  if (esLocal) {
    return datos;
  }

  const bytes = Uint8Array.from(atob(datos.content), letra => letra.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

async function cargarCatalogo() {
  const catalogo = document.getElementById("catalogo");
  const mensaje = document.getElementById("estado-catalogo");

  try {
    const productos = await obtenerProductos("./productos.json");
    catalogo.replaceChildren(
  ...productos.map(producto => crearTarjetaProducto(producto, productos))
);
    mensaje.textContent = `${productos.length} productos disponibles.`;
    inicializarCarrito();
mostrarCarrito(productos);
  } catch (error) {
    console.error(error);
    mensaje.textContent = "No se pudo cargar el catálogo. Recargá la página para reintentar.";
  }
}

async function cargarPaginaCarrito() {
  const estado = document.getElementById("estado-carrito");
  estado.textContent = "Cargando carrito…";

  try {
    const productos = await obtenerProductos("../productos.json");
    inicializarCarrito();
    mostrarCarrito(productos);
    estado.textContent = "";
  } catch (error) {
    console.error(error);
    estado.textContent = "No se pudo cargar el carrito. Recargá la página para reintentar.";
  }
}