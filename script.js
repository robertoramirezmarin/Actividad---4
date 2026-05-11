let empleados = [];
let indexActual = 0;
let datosEmpresa = {};

document.addEventListener("DOMContentLoaded", () => {
    cargarDatos();

    // Controles de paginación
    document.getElementById("btnAnterior").addEventListener("click", () => {
        if (indexActual > 0) {
            indexActual--;
            mostrarCarta();
        }
    });

    document.getElementById("btnSiguiente").addEventListener("click", () => {
        if (indexActual < empleados.length - 1) {
            indexActual++;
            mostrarCarta();
        }
    });

    // Control para alternar entre V1 (Sin formato) y V2 (Con formato)
    document.getElementById("toggleEstilos").addEventListener("click", (e) => {
        const linkCSS = document.getElementById("estilo");
        const firma = document.getElementById("firma");
        
        if (linkCSS.getAttribute("href") === "") {
            linkCSS.setAttribute("href", "style.css");
            e.target.textContent = "Cambiar a V1 (Sin Estilos)";
            firma.style.display = "block"; 
        } else {
            linkCSS.setAttribute("href", "");
            e.target.textContent = "Cambiar a V2 (Con Estilos)";
            firma.style.display = "none"; 
        }
    });
});

async function cargarDatos() {
    try {
        // 1. Cargar datos de la empresa desde JSON
        const responseJSON = await fetch("empresa.json");
        datosEmpresa = await responseJSON.json();

        // 2. Cargar datos de los empleados desde XML
        const responseXML = await fetch("empleados.xml");
        const textXML = await responseXML.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(textXML, "application/xml");

        const nodosEmpleados = xmlDoc.getElementsByTagName("empleado");
        for (let i = 0; i < nodosEmpleados.length; i++) {
            empleados.push({
                nombre: nodosEmpleados[i].getElementsByTagName("nombre")[0].textContent,
                apellidos: nodosEmpleados[i].getElementsByTagName("apellidos")[0].textContent,
                departamento: nodosEmpleados[i].getElementsByTagName("departamento")[0].textContent
            });
        }

        mostrarCarta();
    } catch (error) {
        console.error("Error al cargar los archivos. Asegúrate de usar un servidor local.", error);
    }
}

function mostrarCarta() {
    if (empleados.length === 0) return;

    const emp = empleados[indexActual];

    // Inyectar JSON
    document.getElementById("logo").src = datosEmpresa.logo;
    document.getElementById("nombreEmpresa").textContent = datosEmpresa.nombreEmpresa;
    document.getElementById("tituloBienvenida").textContent = datosEmpresa.tituloBienvenida;
    document.getElementById("mensajeBienvenida").textContent = datosEmpresa.mensajeBienvenida;
    document.getElementById("nombreEmisor").textContent = datosEmpresa.emisor.nombre;
    document.getElementById("cargoEmisor").textContent = datosEmpresa.emisor.cargo;
    document.getElementById("firma").src = datosEmpresa.firma;

    // Inyectar XML
    document.getElementById("nombreEmpleado").textContent = `${emp.nombre} ${emp.apellidos}`;
    document.getElementById("departamento").textContent = emp.departamento;

    // Formato fecha dinámica
    const fechaActual = new Date();
    document.getElementById("fecha").textContent = fechaActual.toLocaleDateString('es-ES');
}