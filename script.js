// ===== ARREGLO DE SOLICITUDES =====
let solicitudes = [];

// ===== FUNCIÓN REGISTRAR =====
function registrarSolicitud() {

    // 1. Capturar los datos del formulario
    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let area = document.getElementById("area").value;
    let tipo = document.getElementById("tipo").value;
    let descripcion = document.getElementById("descripcion").value;

    // 2. Validar que ningún campo esté vacío
    if (nombre === "" || correo === "" || area === "" || tipo === "" || descripcion === "") {
        mostrarMensaje("Por favor, complete todos los campos.", "error");
        return;
    }

    // 3. Validar que el correo tenga @
    if (correo.includes("@") === false) {
        mostrarMensaje("El correo debe contener el símbolo @.", "error");
        return;
    }

    // 4. Crear el objeto solicitud
    let nuevaSolicitud = {
        nombre: nombre,
        correo: correo,
        area: area,
        tipo: tipo,
        descripcion: descripcion
    };

    // 5. Agregar el objeto al arreglo
    solicitudes.push(nuevaSolicitud);

    // 6. Actualizar la tabla en pantalla
    actualizarTabla();

    // 7. Mostrar mensaje de éxito
    mostrarMensaje("Solicitud registrada correctamente.", "exito");

    // 8. Limpiar el formulario
    limpiarFormulario();
}

// ===== FUNCIÓN LIMPIAR =====
function limpiarFormulario() {
    document.getElementById("nombre").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("area").value = "";
    document.getElementById("tipo").value = "";
    document.getElementById("descripcion").value = "";
    document.getElementById("mensaje").innerHTML = "";
    document.getElementById("mensaje").className = "";
}

// ===== FUNCIÓN ACTUALIZAR TABLA =====
function actualizarTabla() {
    let cuerpo = document.getElementById("cuerpo-tabla");

    // Limpiar las filas anteriores
    cuerpo.innerHTML = "";

    // Recorrer el arreglo y crear una fila por cada solicitud
    solicitudes.forEach(function(solicitud, indice) {
        let fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${indice + 1}</td>
            <td>${solicitud.nombre}</td>
            <td>${solicitud.correo}</td>
            <td>${solicitud.area}</td>
            <td>${solicitud.tipo}</td>
            <td>${solicitud.descripcion}</td>
        `;

        cuerpo.appendChild(fila);
    });
}

// ===== FUNCIÓN MOSTRAR MENSAJE =====
function mostrarMensaje(texto, tipo) {
    let div = document.getElementById("mensaje");
    div.innerHTML = texto;
    div.className = tipo;
}
