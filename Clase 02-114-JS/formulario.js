
 let frutas = ["Manzana", "Pera"];
frutas.push("Naranja");
console.log(frutas);

let verduras = ["Apio", "Lechuga"];
verduras.unshift("Tomate");
console.log(verduras);

//const mensaje = document.getElementById("mensaje");
//mensaje.innerHTML ="<h1> Bienvenido</h1> "
//mensaje.innerHTML =  `<h2> Bienvenidos </h2>
                     // <p>Nombre:Ignacio</p>
                      // <p>Edad:28</p>`

const btnValidar = document.getElementById("btnValidar");
const contenedorErrores = document.getElementById("errores");

btnValidar.addEventListener("click", () => {
    contenedorErrores.innerHTML = "";

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const carrera = document.getElementById("carrera").value.trim();
    const semestre = document.getElementById("semestre").value.trim();
    const promedio = document.getElementById("promedio").value.trim();
    const fechaNacimiento = document.getElementById("fechaNacimiento").value.trim();

    let errores = [];

    if (nombre === "") {
        errores.push("Debes ingresar el nombre");
    }

    if (correo === "") {
        errores.push("Debes ingresar un correo");
    }

    if (semestre === "") {
        errores.push("Debes ingresar un semestre");
    }

    if (promedio === "") {
        errores.push("Debes ingresar un promedio");
    } else if (parseFloat(promedio) < 1 || parseFloat(promedio) > 7) {
        errores.push("El promedio debe estar entre 1.0 y 7.0");
    }

    if (fechaNacimiento === "") {
        errores.push("Debes ingresar una fecha de nacimiento");
    }

    if (errores.length > 0) {
        contenedorErrores.innerHTML = `
            <ul>
                ${errores.map(error => `<li>${error}</li>`).join("")}
            </ul>
        `;
        
    }
});