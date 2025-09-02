//MANIPULACIÓN DE ESTILOS DE UN ELEMENTO UNICO
// bacgount, color del texto, tamano de la funete, alineado al centro
const caja = document.getElementById("estilo-unico");


caja.style.background = "#000000";
caja.style.color = "#b21414ff";
caja.style.fontSize = "25px";
caja.style.textAlign = "center";


//CAMBIAR ESTILOS A ELEMENTOS MULTIPLES TENIENDO EN CUENTA EL CONTENEDOR PADRE

const cajasEstilos = document.querySelectorAll("#estilos .caja")

cajasEstilos.forEach((caja, index) => {

   caja.style.border = "5px dashed #b21414ff"; 
}

);

//MANIPULACIÓN DE CLASES

caja.classList.add("active");


