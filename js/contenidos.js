
//CAMBIAR CONTENIDOS A ELEMENTOS ÚNICOS

const cajaUnica = document.getElementById("caja-unica");
const titulo = document.querySelector("#titulo2");


cajaUnica.innerText = "Cambio en el texto #1 con innerText"
cajaUnica.innerHTML = "Cambio en el texto #2 con innerHTML"
cajaUnica.textContent = "Cambio en el texto #3 con textContent"



titulo.innerText = "Manipulación de Estilos CSS y Clases"


//CAMBIAR CONTENIDOS A ELEMENTOS MULTIPLES

const cajas = document.querySelectorAll(".caja-contenidos");

cajas.forEach((caja, index) => {

    caja.textContent = "Caja Multiple #" + index;
    caja.style.color = "#b21414ff";
    caja.style.fontSize = "30px"; 
    caja.style.textAlign = "center";

}

);

// for para un limite en especifico
//foreach para todos . ambos se repiten, a nivel de arreglos se utiliza el FOR cuando me interesa definir un limite en la cantidad de veces que se repite esa ejecucion.
// si no me interesa definir un limite , si no recorrerr todo el arreglo usamos FOREACH
// arreglos = coleccion de valores, elementos u objetos