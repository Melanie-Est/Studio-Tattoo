/*
  BLACK AMETHYST TATTOO STUDIO
  Cotizador académico realizado con JavaScript.
  Los nombres de variables y funciones están en español para facilitar el estudio.
  Los nombres de métodos propios de JavaScript, como getElementById y addEventListener,
  se mantienen en inglés porque forman parte del lenguaje y del navegador.
*/

// Catálogo: cada clave (floral, anime, etc.) coincide con los valores del HTML.
const disenos = {
  floral: {
    nombre: "Botanical bloom",
    complejidad: "bajo",
    precioBase: 20000,
    imagen: "https://images.unsplash.com/photo-1580892543399-a3465a14be13?auto=format&fit=crop&w=1200&q=85",
    minimo: 3
  },
  ornamental: {
    nombre: "Amethyst mandala",
    complejidad: "intermedio",
    precioBase: 30000,
    imagen: "https://inkppl.com/assets/php/files/012023/230123-1853-2603.jpg",
    minimo: 6
  },
  geometric: {
    nombre: "Sacred geometry",
    complejidad: "intermedio",
    precioBase: 30000,
    imagen: "https://cdn.shopify.com/s/files/1/0572/4877/6259/files/Alchemy_Sacred_Geometry_Tattoo_2_480x480.jpg?v=1714038237",
    minimo: 6
  },
  animal: {
    nombre: "Wild spirit",
    complejidad: "alto",
    precioBase: 45000,
    imagen: "https://www.christianeisenhofer.com/assets/components/phpthumbof/cache/fuchs-small.850b4bf4aae39bf56601f540058fad3f2.jpg",
    minimo: 13
  },
  anime: {
    nombre: "Anime portrait",
    complejidad: "alto",
    precioBase: 45000,
    imagen: "https://cdn.shopify.com/s/files/1/0558/6413/1764/files/Sukuna_Tattoo_15_1024x1024.jpg?v=1717053309",
    minimo: 13
  },
  traditional: {
    nombre: "Classic emblem",
    complejidad: "intermedio",
    precioBase: 30000,
    imagen: "https://images.squarespace-cdn.com/content/v1/54f8a9c9e4b0b230c7abb1b9/a90806b4-004c-4982-970f-b0aae8c17cd1/Miguel_Comin-10.JPG?format=2500w",
    minimo: 6
  }
};

// Precio inicial según el nivel de detalle elegido en el diseño personalizado.
const preciosPorComplejidad = {
  bajo: 20000,
  intermedio: 30000,
  alto: 45000
};

// Texto que se muestra al usuario para cada nivel de complejidad.
const nombresDeComplejidad = {
  bajo: "Bajo detalle",
  intermedio: "Detalle intermedio",
  alto: "Alto detalle"
};

// Medida mínima para evitar que un diseño complejo quede demasiado pequeño.
const medidaMinimaPorComplejidad = {
  bajo: 3,
  intermedio: 6,
  alto: 13
};

// Multiplicadores que cambian el precio según el tamaño del tatuaje.
const multiplicadoresPorTamano = {
  pequeno: 1,
  mediano: 1.5,
  grande: 2
};

// Nombres visibles de las categorías de tamaño.
const nombresDeTamano = {
  pequeno: "Pequeño",
  mediano: "Mediano",
  grande: "Grande"
};

// elementos del HTML a pasarr a JavaScript.
const formulario = document.getElementById("quoteForm"); // Formulario principal.
const botonModoCatalogo = document.getElementById("modeCatalog"); // Botón de diseños existentes.
const botonModoPersonalizado = document.getElementById("modeCustom"); // Botón para una idea propia.
const camposCatalogo = document.getElementById("catalogFields"); // Parte del formulario para catálogo.
const camposPersonalizados = document.getElementById("customFields"); // Parte para diseño personalizado.
const selectorDiseno = document.getElementById("catalogDesign"); // Lista de diseños disponibles.
const campoMedida = document.getElementById("sizeCm"); // Campo donde se escriben los centímetros.
const selectorColor = document.getElementById("inkType"); // Blanco y negro o color.
const selectorZona = document.getElementById("bodyZone"); // Zona del cuerpo.
const selectorDia = document.getElementById("appointmentDay"); // Día del turno.
const selectorUrgencia = document.getElementById("urgency"); // Anticipación del turno.
const ayudaMedida = document.getElementById("sizeHint"); // Texto que explica la medida mínima.
const mensajeError = document.getElementById("formError"); // Lugar donde aparecen los errores.
const resultadoCotizacion = document.getElementById("quoteResult"); // Panel del resultado final.
const vistaPreviaDiseno = document.getElementById("selectedDesignPreview"); // Tarjeta del diseño elegido.
const imagenDisenoElegido = document.getElementById("selectedDesignImage"); // Imagen de la vista previa.
const nombreDisenoElegido = document.getElementById("selectedDesignName"); // Nombre del diseño.
const complejidadDisenoElegido = document.getElementById("selectedDesignComplexity"); // Nivel de detalle.
const minimoDisenoElegido = document.getElementById("selectedDesignMinimum"); // Medida mínima.

let modoActual = "catalogo"; // Guarda si se está cotizando un modelo o un diseño propio.

// Devuelve el nivel de complejidad que corresponde a la selección actual.
function obtenerComplejidadSeleccionada() {
  if (modoActual === "catalogo") {
    const disenoElegido = disenos[selectorDiseno.value]; // Busca el diseño seleccionado en el catálogo.
    return disenoElegido ? disenoElegido.complejidad : null; // en vez de sar el if y el else se usa el ? y : ... esto Devuelve el detalle o null si no eligió.
  }

  const opcionComplejidad = document.querySelector('input[name="complejidad"]:checked'); // Busca el radio marcado.
  return opcionComplejidad ? opcionComplejidad.value : null; // Devuelve su valor.
}

// Convierte la medida en una categoría para poder aplicar el multiplicador correspondiente.
function obtenerCategoriaTamano(medida) {
  if (medida < 6) {
    return "pequeno"; // Desde el mínimo permitido hasta menos de 6 cm.
  }
  if (medida < 13) {
    return "mediano"; // Desde 6 cm hasta menos de 13 cm.
  }
  return "grande"; // Desde 13 cm hasta el máximo de 20 cm.
}

// Calcula el precio base. Recibe datos y devuelve un importe mediante return.
function obtenerPrecioBase(complejidad, medida, precioCatalogo = null) {
  const precioInicial = precioCatalogo === null ? preciosPorComplejidad[complejidad] : precioCatalogo; // Usa el precio del catálogo o el de la complejidad.
  const categoriaTamano = obtenerCategoriaTamano(medida); // Averigua si el tatuaje es pequeño, mediano o grande.
  const multiplicador = multiplicadoresPorTamano[categoriaTamano]; // Obtiene el multiplicador de esa categoría.
  return precioInicial * multiplicador; // Devuelve el precio base ajustado por tamaño.
}

// Reúne en una lista todos los recargos que eligió el usuario.
function obtenerRecargos() {
  const recargos = []; // Esta lista comienza vacía y se completa según las opciones.

  if (selectorColor.value === "color") {
    recargos.push({ nombre: "Tatuaje a color", porcentaje: 0.20 }); // Agrega un 20% si eligió color.
  }

  const recargosPorZona = {
    sencilla: null,
    intermedia: { nombre: "Zona intermedia", porcentaje: 0.05 },
    delicada: { nombre: "Zona delicada", porcentaje: 0.10 }
  };
  if (recargosPorZona[selectorZona.value]) {
    recargos.push(recargosPorZona[selectorZona.value]); // Agrega el recargo de la zona, si corresponde.
  }

  if (selectorDia.value === "fin-semana") {
    recargos.push({ nombre: "Turno de fin de semana", porcentaje: 0.15 }); // Agrega 15% por sábado o domingo.
  }

  if (selectorUrgencia.value === "urgente") {
    recargos.push({ nombre: "Turno urgente", porcentaje: 0.20 }); // Agrega 20% por pedirlo con urgencia.
  }

  return recargos; // Devuelve la lista completa de recargos.
}

// Suma los porcentajes con un bucle for...of y devuelve el presupuesto calculado.
function calcularPresupuesto(precioBase, recargos) {
  let porcentajeTotal = 0; // Acumula todos los porcentajes seleccionados.

  // EL FOR

  for (const recargo of recargos) { // Recorre cada recargo de la lista.
    porcentajeTotal += recargo.porcentaje; // Suma el porcentaje del recargo actual.
  }

  const total = Math.round(precioBase * (1 + porcentajeTotal)); // Aplica los recargos y redondea el resultado.
  return { total: total, porcentajeTotal: porcentajeTotal }; // Devuelve el total y el porcentaje acumulado.
}

// Muestra un mensaje y oculta cualquier resultado anterior para evitar confusiones.
function mostrarError(mensaje) {
  mensajeError.textContent = mensaje; // Escribe el texto del error dentro del HTML.
  mensajeError.classList.remove("hide"); // Quita la clase que mantenía oculto el mensaje.
  resultadoCotizacion.classList.add("hide"); // Oculta el presupuesto anterior.
  mensajeError.scrollIntoView({ behavior: "smooth", block: "nearest" }); // Lleva la vista hasta el error.
}

// Borra el mensaje de error y vuelve a ocultar su contenedor.
function limpiarError() {
  mensajeError.textContent = ""; // Elimina el texto anterior.
  mensajeError.classList.add("hide"); // Oculta el mensaje.
}

// Actualiza la imagen y los datos cuando se selecciona un diseño del catálogo.
function actualizarVistaPrevia() {
  const diseno = disenos[selectorDiseno.value]; // Busca los datos del diseño seleccionado.

  if (!diseno) {
    vistaPreviaDiseno.classList.add("hide"); // Si no hay diseño, oculta la vista previa.
    actualizarAyudaMedida(); // Actualiza igualmente la explicación de la medida.
    return; // Termina la función para no seguir trabajando sin diseño.
  }

  imagenDisenoElegido.src = diseno.imagen; // Cambia la imagen según el modelo elegido.
  imagenDisenoElegido.alt = `Imagen de referencia de ${diseno.nombre}`; // Actualiza el texto alternativo.
  nombreDisenoElegido.textContent = diseno.nombre; // Muestra el nombre del diseño.
  complejidadDisenoElegido.textContent = nombresDeComplejidad[diseno.complejidad]; // Muestra su complejidad.
  minimoDisenoElegido.textContent = `Medida mínima: ${diseno.minimo} cm`; // Informa la medida mínima.
  vistaPreviaDiseno.classList.remove("hide"); // Muestra la tarjeta de vista previa.
  actualizarAyudaMedida(); // Actualiza la medida permitida para este diseño.
}

// Cambia el texto de ayuda y el mínimo del campo según el nivel de detalle.
function actualizarAyudaMedida() {
  const complejidad = obtenerComplejidadSeleccionada(); // Lee el nivel de detalle elegido.
  const minimo = complejidad ? medidaMinimaPorComplejidad[complejidad] : 3; // Obtiene la medida mínima.
  campoMedida.min = minimo; // Actualiza el atributo min del campo numérico.

  if (!complejidad) {
    ayudaMedida.textContent = "Seleccioná un nivel de detalle para conocer la medida mínima.";
    return; // Si falta la complejidad, no continúa.
  }

  ayudaMedida.textContent = `Para ${nombresDeComplejidad[complejidad].toLowerCase()}, la medida debe ser de ${minimo} a 20 cm. La medida es el lado más largo del diseño.`; // Explica el rango permitido.
}

// Cambia entre el catálogo y la cotización de un diseño personalizado.
function cambiarModo(modo) {
  modoActual = modo; // Guarda el modo elegido.
  limpiarError(); // Limpia errores anteriores.
  resultadoCotizacion.classList.add("hide"); // Oculta el resultado anterior.

  const esCatalogo = modo === "catalogo"; // Comprueba qué modalidad está activa.
  camposCatalogo.classList.toggle("hide", !esCatalogo); // Muestra u oculta los campos del catálogo.
  camposPersonalizados.classList.toggle("hide", esCatalogo); // Muestra u oculta los campos personalizados.
  selectorDiseno.disabled = !esCatalogo; // Desactiva el selector cuando no se usa el catálogo.
  selectorDiseno.required = esCatalogo; // Hace obligatorio elegir diseño solo en modo catálogo.

  document.querySelectorAll('input[name="complejidad"]').forEach((opcion) => {
    opcion.disabled = esCatalogo; // Desactiva los radios cuando se usa el catálogo.
    opcion.required = !esCatalogo; // Los vuelve obligatorios en la modalidad personalizada.
  });

  botonModoCatalogo.classList.toggle("is-active", esCatalogo); // Marca visualmente el botón de catálogo.
  botonModoPersonalizado.classList.toggle("is-active", !esCatalogo); // Marca el botón personalizado.
  botonModoCatalogo.setAttribute("aria-pressed", String(esCatalogo)); // Informa el estado a lectores de pantalla.
  botonModoPersonalizado.setAttribute("aria-pressed", String(!esCatalogo)); // Informa el estado del otro botón.
  actualizarAyudaMedida(); // Actualiza la medida mínima.
}

// Comprueba todos los datos antes de permitir que se realice el cálculo.
function validarFormulario() {
  const textoMedida = campoMedida.value.trim(); // Lee la medida y quita espacios sobrantes.

  if (modoActual === "catalogo" && !selectorDiseno.value) {
    mostrarError("Seleccioná un diseño del catálogo antes de continuar.");
    return false; // Detiene el cálculo porque falta el diseño.
  }

  if (modoActual === "personalizado" && !obtenerComplejidadSeleccionada()) {
    mostrarError("Seleccioná el nivel de detalle de tu diseño personalizado.");
    return false; // Detiene el cálculo porque falta la complejidad.
  }

  if (textoMedida === "") {
    mostrarError("Falta ingresar la medida del tatuaje.");
    campoMedida.focus(); // Coloca el cursor en el campo que falta completar.
    return false;
  }

  const medida = Number(textoMedida); // Convierte el texto ingresado a un número.
  if (!Number.isFinite(medida)) {
    mostrarError("Ingresá una medida numérica válida.");
    campoMedida.focus();
    return false;
  }

  if (medida <= 0) {
    mostrarError("La medida debe ser un número mayor que cero.");
    campoMedida.focus();
    return false;
  }

  if (medida > 20) {
    mostrarError("La medida máxima permitida para este cotizador es de 20 cm.");
    campoMedida.focus();
    return false;
  }

  const complejidad = obtenerComplejidadSeleccionada(); // Recupera el nivel de detalle elegido.
  const minimo = medidaMinimaPorComplejidad[complejidad]; // Busca el mínimo para ese nivel.

  if (medida < minimo) {
    mostrarError(`Este diseño tiene ${nombresDeComplejidad[complejidad].toLowerCase()} y necesita al menos ${minimo} cm para conservar sus detalles. Modificá la medida.`);
    campoMedida.focus();
    return false; // No permite cotizar un diseño por debajo de su tamaño mínimo.
  }

  const diferenciaDePaso = (medida - minimo) / 0.5; // Comprueba que avance de medio en medio centímetro.
  if (Math.abs(diferenciaDePaso - Math.round(diferenciaDePaso)) > 0.0001) {
    mostrarError("Ingresá la medida en intervalos de medio centímetro (por ejemplo: 6, 6.5, 7 cm).");
    campoMedida.focus();
    return false;
  }

  return true; // Si todas las validaciones pasaron, permite calcular.
}

// Formatea y muestra el total, los datos elegidos y el desglose de cada recargo.
function mostrarResultado(datos) {
  const formatearPesos = (importe) => `$${Math.round(importe).toLocaleString("es-AR")}`; // Da formato de pesos argentinos.
  const formatearPorcentaje = (valor) => `${Math.round(valor * 100)}%`; // Convierte 0.20 en 20%.

  document.getElementById("resultTotal").textContent = formatearPesos(datos.total); // Muestra el total destacado.
  document.getElementById("resultSummary").innerHTML = `
    <span class="summary-chip">${datos.nombreDiseno}</span>
    <span class="summary-chip">${datos.nombreComplejidad}</span>
    <span class="summary-chip">${datos.medida} cm · ${datos.nombreTamano}</span>
  `; // Construye las etiquetas resumen dentro del HTML.

  let htmlDesglose = `
    <div class="breakdown-row"><span>Precio base (${datos.nombreTamano.toLowerCase()} × ${datos.multiplicador})</span><strong>${formatearPesos(datos.precioBase)}</strong></div>
  `; // Comienza el desglose con el precio base.

  if (datos.recargos.length === 0) {
    htmlDesglose += '<div class="breakdown-row"><span>Recargos adicionales</span><strong>$0</strong></div>';
  } else {
    datos.recargos.forEach((recargo) => {
      htmlDesglose += `<div class="breakdown-row"><span>${recargo.nombre} (${formatearPorcentaje(recargo.porcentaje)})</span><strong>+${formatearPesos(datos.precioBase * recargo.porcentaje)}</strong></div>`; // Agrega una fila por cada recargo.
    });
  }

  htmlDesglose += `
    <div class="breakdown-row"><span>Porcentaje total de recargos</span><strong>${formatearPorcentaje(datos.porcentajeTotal)}</strong></div>
    <div class="breakdown-row breakdown-total"><span>Total estimado</span><strong>${formatearPesos(datos.total)}</strong></div>
  `; // Agrega el porcentaje acumulado y el total.

  document.getElementById("resultBreakdown").innerHTML = htmlDesglose; // Inserta el desglose en la página.
  resultadoCotizacion.classList.remove("hide"); // Muestra el resultado quitando la clase hide.
  limpiarError(); // Quita cualquier mensaje de error anterior.
  resultadoCotizacion.scrollIntoView({ behavior: "smooth", block: "nearest" }); // Desplaza la pantalla hasta el total.
}

// Recibe el envío del formulario, valida los datos y organiza el cálculo.
function procesarCotizacion(evento) {
  evento.preventDefault(); // Evita que el navegador recargue la página al enviar el formulario.
  resultadoCotizacion.classList.add("hide"); // Oculta el resultado anterior.

  if (!validarFormulario()) {
    return; // Si hay un error, termina sin calcular.
  }

  const medida = Number(campoMedida.value); // Convierte la medida ingresada a número.
  const complejidad = obtenerComplejidadSeleccionada(); // Obtiene la complejidad actual.
  const categoriaTamano = obtenerCategoriaTamano(medida); // Identifica la categoría del tamaño.
  const disenoElegido = modoActual === "catalogo" ? disenos[selectorDiseno.value] : null; // Busca el modelo si viene del catálogo.
  const nombreDiseno = disenoElegido ? disenoElegido.nombre : "Diseño personalizado"; // Define el nombre que se mostrará.
  const nombreComplejidad = nombresDeComplejidad[complejidad]; // Obtiene el texto de la complejidad.
  const precioCatalogo = disenoElegido ? disenoElegido.precioBase : null; // Usa un precio particular si es de catálogo.
  const precioBase = obtenerPrecioBase(complejidad, medida, precioCatalogo); // Calcula el importe ajustado por tamaño.
  const recargos = obtenerRecargos(); // Reúne los porcentajes seleccionados.
  const calculo = calcularPresupuesto(precioBase, recargos); // Obtiene el importe final.

  const datosCotizacion = {
    total: calculo.total,
    precioBase: precioBase,
    porcentajeTotal: calculo.porcentajeTotal,
    nombreDiseno: nombreDiseno,
    nombreComplejidad: nombreComplejidad,
    medida: medida,
    nombreTamano: nombresDeTamano[categoriaTamano],
    multiplicador: multiplicadoresPorTamano[categoriaTamano],
    recargos: recargos
  }; // Agrupa los datos para enviarlos a la función que muestra el resultado.

  mostrarResultado(datosCotizacion); // Muestra el presupuesto en pantalla.
}

// Reinicia el formulario y elimina el resultado para empezar otra cotización.
function limpiarFormulario() {
  formulario.reset(); // Restablece los valores originales del HTML.
  cambiarModo("catalogo"); // Vuelve a la modalidad de catálogo.
  selectorDiseno.value = ""; // Deja el catálogo sin ningún diseño seleccionado.
  vistaPreviaDiseno.classList.add("hide"); // Oculta la vista previa.
  campoMedida.value = ""; // Borra los centímetros ingresados.
  selectorColor.value = "blanco-negro"; // Vuelve a blanco y negro.
  selectorZona.value = "sencilla"; // Vuelve a zona sencilla.
  selectorDia.value = "semana"; // Vuelve a lunes a viernes.
  selectorUrgencia.value = "programado"; // Vuelve a turno programado.
  resultadoCotizacion.classList.add("hide"); // Oculta el presupuesto.
  limpiarError(); // Elimina los mensajes de error.
  actualizarAyudaMedida(); // Restablece el texto de ayuda.
}

// EVENTOS: indican qué función se ejecuta cuando la persona interactúa con la página.
botonModoCatalogo.addEventListener("click", () => cambiarModo("catalogo")); // Activa el catálogo.
botonModoPersonalizado.addEventListener("click", () => cambiarModo("personalizado")); // Activa el diseño propio.
selectorDiseno.addEventListener("change", actualizarVistaPrevia); // Actualiza la vista al cambiar el diseño.
formulario.addEventListener("submit", procesarCotizacion); // Procesa el formulario al presionar Cotizar.
document.getElementById("clearFormBtn").addEventListener("click", limpiarFormulario); // Limpia el formulario.
document.getElementById("newQuoteBtn").addEventListener("click", limpiarFormulario); // Permite empezar una nueva cotización.

// Si cambia el nivel de detalle, se actualiza la medida mínima y se oculta el resultado previo.
document.querySelectorAll('input[name="complejidad"]').forEach((opcion) => {
  opcion.addEventListener("change", () => {
    actualizarAyudaMedida();
    limpiarError();
    resultadoCotizacion.classList.add("hide");
  });
});

// Si se modifica cualquier dato, quitamos errores y resultados anteriores para evitar confusiones.
[campoMedida, selectorColor, selectorZona, selectorDia, selectorUrgencia].forEach((campo) => {
  campo.addEventListener("input", () => {
    limpiarError();
    resultadoCotizacion.classList.add("hide");
  });
  campo.addEventListener("change", () => {
    limpiarError();
    resultadoCotizacion.classList.add("hide");
  });
});

// Los botones de la galería llevan al cotizador con ese modelo ya seleccionado.
document.querySelectorAll("[data-cotizar-diseno]").forEach((boton) => {
  boton.addEventListener("click", () => {
    const idDiseno = boton.dataset.cotizarDiseno; // Lee el identificador guardado en el botón.
    cambiarModo("catalogo"); // Abre la modalidad de catálogo.
    selectorDiseno.value = idDiseno; // Selecciona automáticamente el modelo elegido.
    actualizarVistaPrevia(); // Muestra su imagen y sus características.
    document.getElementById("cotizador").scrollIntoView({ behavior: "smooth" }); // Desplaza hasta el cotizador.
  });
});

// ESTADO INICIAL: deja la página preparada al terminar de cargar el archivo JavaScript.
cambiarModo("catalogo");
actualizarVistaPrevia();
