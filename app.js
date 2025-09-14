// Función para cargar la imagen de la plantilla
function loadImage(url) {
  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", url, true);
    xhr.responseType = "blob";
    xhr.onload = function (e) {
      const reader = new FileReader();
      reader.onload = function (event) {
        const res = event.target.result;
        resolve(res);
      };
      const file = this.response;
      reader.readAsDataURL(file);
    };
    xhr.send();
  });
}

// Evento para generar el PDF cuando se carga la página
window.addEventListener("load", async () => {
  const form = document.querySelector("#form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    generatePDF();
  });
});

// Función para extraer el valor de un campo, comprobando si existe y asignando '0' si está vacío
function getValueById(id) {
  const element = document.getElementById(id);
  return element && element.value.trim() !== "" ? element.value : " ";
}

// Función para generar el PDF
async function generatePDF() {
  try {
    // Cargar la imagen de la plantilla
    const image = await loadImage("pc.jpg");

    // Crear un nuevo documento PDF
    const pdf = new jsPDF("p", "pt", "letter");

    // Añadir la imagen de la plantilla al PDF
    pdf.addImage(image, "JPEG", 0, 0, 565, 792);

    // Extraer los valores de los campos de texto según los IDs del HTML
    const fecha = getValueById("fecha");
    const codigo = getValueById("codigo");
    const version = getValueById("version");
    const pagina = getValueById("pagina");
    const actividad = getValueById("actividad");
    const hora = getValueById("hora");
    const altura = getValueById("altura");
    const otro = getValueById("otro");
    const certificacion = getValueById("certificacion");
    const zonasSeleccionadas = document.querySelectorAll('input[name="zona"]:checked');
    const sistemasSeleccionados = document.querySelectorAll('input[name="sistema"]:checked');

    // Extraer los valores de los campos de la tabla de "Análisis de Riesgo y Ambiente"
    const paso1actividad = getValueById("paso1actividad");
    const paso1riesgo1 = getValueById("paso1riesgo1");
    const paso1riesgo2 = getValueById("paso1riesgo2");
    const paso1riesgo3 = getValueById("paso1riesgo3");
    const paso1nivel1 = getValueById("paso1nivel1");
    const paso1nivel2 = getValueById("paso1nivel2");
    const paso1nivel3 = getValueById("paso1nivel3");
    const paso1control1 = getValueById("paso1control1");
    const paso1control2 = getValueById("paso1control2");
    const paso1control3 = getValueById("paso1control3");
    const paso1seguridad1 = getValueById("paso1seguridad1");
    const paso1seguridad2 = getValueById("paso1seguridad2");
    const paso1seguridad3 = getValueById("paso1seguridad3");
    const paso1soporte1 = getValueById("paso1soporte1");
    const paso1soporte2 = getValueById("paso1soporte2");
    const paso1soporte3 = getValueById("paso1soporte3");

    const paso2actividad = getValueById("paso2actividad");
    const paso2riesgo1 = getValueById("paso2riesgo1");
    const paso2riesgo2 = getValueById("paso2riesgo2");
    const paso2riesgo3 = getValueById("paso2riesgo3");
    const paso2nivel1 = getValueById("paso2nivel1");
    const paso2nivel2 = getValueById("paso2nivel2");
    const paso2nivel3 = getValueById("paso2nivel3");
    const paso2control1 = getValueById("paso2control1");
    const paso2control2 = getValueById("paso2control2");
    const paso2control3 = getValueById("paso2control3");
    const paso2seguridad1 = getValueById("paso2seguridad1");
    const paso2seguridad2 = getValueById("paso2seguridad2");
    const paso2seguridad3 = getValueById("paso2seguridad3");
    const paso2soporte1 = getValueById("paso2soporte1");
    const paso2soporte2 = getValueById("paso2soporte2");
    const paso2soporte3 = getValueById("paso2soporte3");

    const paso3actividad = getValueById("paso3actividad");
    const paso3riesgo1 = getValueById("paso3riesgo1");
    const paso3riesgo2 = getValueById("paso3riesgo2");
    const paso3riesgo3 = getValueById("paso3riesgo3");
    const paso3nivel1 = getValueById("paso3nivel1");
    const paso3nivel2 = getValueById("paso3nivel2");
    const paso3nivel3 = getValueById("paso3nivel3");
    const paso3control1 = getValueById("paso3control1");
    const paso3control2 = getValueById("paso3control2");
    const paso3control3 = getValueById("paso3control3");
    const paso3seguridad1 = getValueById("paso3seguridad1");
    const paso3seguridad2 = getValueById("paso3seguridad2");
    const paso3seguridad3 = getValueById("paso3seguridad3");
    const paso3soporte1 = getValueById("paso3soporte1");
    const paso3soporte2 = getValueById("paso3soporte2");
    const paso3soporte3 = getValueById("paso3soporte3");

    const paso4actividad = getValueById("paso4actividad");
    const paso4riesgo1 = getValueById("paso4riesgo1");
    const paso4riesgo2 = getValueById("paso4riesgo2");
    const paso4riesgo3 = getValueById("paso4riesgo3");
    const paso4nivel1 = getValueById("paso4nivel1");
    const paso4nivel2 = getValueById("paso4nivel2");
    const paso4nivel3 = getValueById("paso4nivel3");
    const paso4control1 = getValueById("paso4control1");
    const paso4control2 = getValueById("paso4control2");
    const paso4control3 = getValueById("paso4control3");
    const paso4seguridad1 = getValueById("paso4seguridad1");
    const paso4seguridad2 = getValueById("paso4seguridad2");
    const paso4seguridad3 = getValueById("paso4seguridad3");
    const paso4soporte1 = getValueById("paso4soporte1");
    const paso4soporte2 = getValueById("paso4soporte2");
    const paso4soporte3 = getValueById("paso4soporte3");

    const paso5actividad = getValueById("paso5actividad");
    const paso5riesgo1 = getValueById("paso5riesgo1");
    const paso5riesgo2 = getValueById("paso5riesgo2");
    const paso5riesgo3 = getValueById("paso5riesgo3");
    const paso5nivel1 = getValueById("paso5nivel1");
    const paso5nivel2 = getValueById("paso5nivel2");
    const paso5nivel3 = getValueById("paso5nivel3");
    const paso5control1 = getValueById("paso5control1");
    const paso5control2 = getValueById("paso5control2");
    const paso5control3 = getValueById("paso5control3");
    const paso5seguridad1 = getValueById("paso5seguridad1");
    const paso5seguridad2 = getValueById("paso5seguridad2");
    const paso5seguridad3 = getValueById("paso5seguridad3");
    const paso5soporte1 = getValueById("paso5soporte1");
    const paso5soporte2 = getValueById("paso5soporte2");
    const paso5soporte3 = getValueById("paso5soporte3");

    const paso6actividad = getValueById("paso6actividad");
    const paso6riesgo1 = getValueById("paso6riesgo1");
    const paso6riesgo2 = getValueById("paso6riesgo2");
    const paso6riesgo3 = getValueById("paso6riesgo3");
    const paso6nivel1 = getValueById("paso6nivel1");
    const paso6nivel2 = getValueById("paso6nivel2");
    const paso6nivel3 = getValueById("paso6nivel3");
    const paso6control1 = getValueById("paso6control1");
    const paso6control2 = getValueById("paso6control2");
    const paso6control3 = getValueById("paso6control3");
    const paso6seguridad1 = getValueById("paso6seguridad1");
    const paso6seguridad2 = getValueById("paso6seguridad2");
    const paso6seguridad3 = getValueById("paso6seguridad3");
    const paso6soporte1 = getValueById("paso6soporte1");
    const paso6soporte2 = getValueById("paso6soporte2");
    const paso6soporte3 = getValueById("paso6soporte3");

    // Añadir los valores extraídos al PDF usando coordenadas
    pdf.setFontSize(7);
    pdf.text(fecha, 449, 89);
    pdf.text(codigo, 449, 64);
    pdf.text(version, 449, 77);
    pdf.text(pagina, 449, 101);
    pdf.text(actividad, 118, 140);
    pdf.text(hora, 452, 139);
    pdf.text(altura, 313, 164);
    pdf.text(otro, 418, 176);
    pdf.text(certificacion, 175, 165);

   
    pdf.setFontSize(6); // Tamaño de fuente reducido para mejorar el ajuste

const maxWidth = 90; // Ancho máximo adecuado para la celda
const lineHeight = 6; // Altura de cada línea ajustada
const maxLines = 11; // Número máximo de líneas permitidas en la celda

function encapsularTexto(pdf, texto, x, y, maxWidth, lineHeight, maxLines) {
    // Utilizamos splitTextToSize para dividir el texto
    const lineas = pdf.splitTextToSize(texto, maxWidth);
    let yPos = y;

    // Imprimimos solo las líneas que quepan en el límite máximo de líneas
    for (let i = 0; i < Math.min(lineas.length, maxLines); i++) {
        pdf.text(lineas[i], x, yPos);
        yPos += lineHeight;
    }
}

// Encapsulando el texto en las secciones deseadas
encapsularTexto(pdf, paso1actividad, 22, 301, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2actividad, 22, 375, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3actividad, 22, 448, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4actividad, 22, 522, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5actividad, 22, 595, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6actividad, 22, 670, maxWidth, lineHeight, maxLines);

// RIESGOS
encapsularTexto(pdf, paso1riesgo1, 117, 302, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso1riesgo2, 117, 326, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso1riesgo3, 117, 350, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2riesgo1, 117, 375, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2riesgo2, 117, 399, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2riesgo3, 117, 423, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3riesgo1, 117, 448, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3riesgo2, 117, 474, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3riesgo3, 117, 498, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4riesgo1, 117, 522, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4riesgo2, 117, 547, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4riesgo3, 117, 571, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5riesgo1, 117, 596, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5riesgo2, 117, 619, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5riesgo3, 117, 644, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6riesgo1, 117, 670, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6riesgo2, 117, 694, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6riesgo3, 117, 720, maxWidth, lineHeight, maxLines);

// NIVELES
encapsularTexto(pdf, paso1nivel1, 212, 308, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso1nivel2, 212, 332, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso1nivel3, 212, 356, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2nivel1, 212, 382, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2nivel2, 212, 408, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2nivel3, 212, 433, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3nivel1, 212, 455, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3nivel2, 212, 480, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3nivel3, 212, 504, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4nivel1, 212, 530, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4nivel2, 212, 555, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4nivel3, 212, 579, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5nivel1, 212, 602, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5nivel2, 212, 628, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5nivel3, 212, 653, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6nivel1, 212, 678, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6nivel2, 212, 703, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6nivel3, 212, 728, maxWidth, lineHeight, maxLines);

// CONTROL
encapsularTexto(pdf, paso1control1, 260, 301, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso1control2, 260, 325, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso1control3, 260, 349, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2control1, 260, 375, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2control2, 260, 398, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2control3, 260, 422, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3control1, 260, 450, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3control2, 260, 472, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3control3, 260, 496, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4control1, 260, 524, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4control2, 260, 547, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4control3, 260, 570, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5control1, 260, 595, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5control2, 260, 619, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5control3, 260, 643, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6control1, 260, 669, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6control2, 260, 695, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6control3, 260, 717, maxWidth, lineHeight, maxLines);

// SEGURIDAD
encapsularTexto(pdf, paso1seguridad1, 355, 301, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso1seguridad2, 355, 325, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso1seguridad3, 355, 349, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2seguridad1, 355, 375, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2seguridad2, 355, 398, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2seguridad3, 355, 422, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3seguridad1, 355, 448, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3seguridad2, 355, 471, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3seguridad3, 355, 496, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4seguridad1, 355, 523, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4seguridad2, 355, 546, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4seguridad3, 355, 570, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5seguridad1, 355, 595, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5seguridad2, 355, 619, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5seguridad3, 355, 644, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6seguridad1, 355, 669, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6seguridad2, 355, 693, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6seguridad3, 355, 717, maxWidth, lineHeight, maxLines);

// SOPORTE
encapsularTexto(pdf, paso1soporte1, 449, 301, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso1soporte2, 449, 325, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso1soporte3, 449, 349, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2soporte1, 449, 375, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2soporte2, 449, 398, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso2soporte3, 449, 422, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3soporte1, 449, 448, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3soporte2, 449, 471, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso3soporte3, 449, 496, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4soporte1, 449, 523, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4soporte2, 449, 546, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso4soporte3, 449, 570, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5soporte1, 449, 595, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5soporte2, 449, 619, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso5soporte3, 449, 644, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6soporte1, 449, 669, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6soporte2, 449, 693, maxWidth, lineHeight, maxLines);
encapsularTexto(pdf, paso6soporte3, 449, 717, maxWidth, lineHeight, maxLines);


// Dibuja círculos para cada opción seleccionada en 'zona'
pdf.setFillColor(0, 0, 0);
zonasSeleccionadas.forEach(zona => {
    if (zona.value === "Rural") {
        // Dibuja el círculo para 'Rural'
        pdf.circle(461, 162, 2, "FD");
    } else if (zona.value === "Urbano") {
        // Dibuja el círculo para 'Urbano'
        pdf.circle(409, 160, 2, "FD");
    }
});

// Dibuja círculos para cada opción seleccionada en 'sistema'
pdf.setFillColor(0, 0, 0);
sistemasSeleccionados.forEach(sistema => {
    if (sistema.value === "Grua") {
        // Dibuja el círculo para 'Grúa con canasta'
        pdf.circle(124, 174, 2, "FD");
    } else if (sistema.value === "Escalera") {
        // Dibuja el círculo para 'Escalera dieléctrica'
        pdf.circle(219, 174, 2, "FD");
    } else if (sistema.value === "Pretales") {
        // Dibuja el círculo para 'Pretales'
        pdf.circle(314, 174, 2, "FD");
    } else if (sistema.value === "Otro") {
        // Dibuja el círculo para 'Otro'
        pdf.circle(361, 174, 2, "FD");
    }
});
    // Guardar el PDF
    pdf.save("plan_diario_seguridad.pdf");
  } catch (error) {
    console.error("Error generando el PDF: ", error);
  }
}
