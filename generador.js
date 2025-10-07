// generador.js

import {
  nombresPersonas,
  verbos,
  sustantivos,
  partesCuerpo,
  adjetivosCalificativos
} from './aleatorio.js';

import { Persona } from './Persona.js';

// Función para obtener un elemento aleatorio
function obtenerAleatorio(array) {
  return array[Math.floor(Math.random() * array.length)];
}

window.generarFrases = function () {
  const contenedor = document.getElementById("resultado");
  contenedor.innerHTML = "";

  for (let i = 1; i <= 20; i++) {
    const persona = new Persona(
      obtenerAleatorio(nombresPersonas),
      obtenerAleatorio(adjetivosCalificativos),
      obtenerAleatorio(verbos),
      obtenerAleatorio(sustantivos),
      obtenerAleatorio(partesCuerpo)
    );

    const div = document.createElement("div");
    div.className = "frase";
    div.textContent = `${i}. ${persona.describir()}`;
    contenedor.appendChild(div);
  }
};