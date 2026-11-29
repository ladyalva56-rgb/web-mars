// ===== 1. Menú en celular: se abre y se cierra con el botón "Menú" =====
const menuBoton = document.querySelector("#menu-boton");
const menu = document.querySelector("#menu");

menuBoton.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  menuBoton.setAttribute("aria-expanded", abierto);
});

// Al elegir una opción, el menú se cierra
menu.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    menu.classList.remove("abierto");
    menuBoton.setAttribute("aria-expanded", false);
  });
});


// ===== 2. Año actual en el pie de página =====
document.querySelector("#anio").textContent = new Date().getFullYear();


// ===== 3. Simulador: recargar el recuadro al volver de la pestaña de Streamlit =====
const marco = document.querySelector("#simulador iframe");
const enlaceApp = document.querySelector("#abrir-app");
let fueAStreamlit = false;

// El visitante abrió la aplicación en otra pestaña para activarla
enlaceApp.addEventListener("click", () => {
  fueAStreamlit = true;
});

// Al regresar a esta pestaña, se vuelve a cargar el recuadro
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && fueAStreamlit) {
    marco.src = marco.src;
    fueAStreamlit = false;
  }
});