const opcion = ["piedra", "papel", "tijera"];

let eleccionMaquina = null;
let eleccionUsuario = null;
let rounds = 0;
let conteoGanadas = 0;
let conteoPerdidas = 0;
let conteoEmpates = 0;
let history = [];
console.log(eleccionMaquina);
console.log(eleccionUsuario);

//Funcion con parametros para jugar piedra papel o tijera y retornar el resultado

/**
 * Evalua las elecciones del usuario y de la maquina, llevando el conteo de victorias, derrotas y empates
 *
 * @param {usuario} - simboliza la eleccion del usuario (piedra, papel o tijera)
 * @param {maquina} - simoliza la eleccion de la maquina (piedra, papel o tijera)
 * @returns {string} - retorna "usuario" si gana el usuario, "maquina" si gana la maquina o "empate" si son iguales
 */

function gamePpt(usuario, maquina) {
  if (usuario == maquina) {
    console.log(`empate`);
    conteoEmpates += 1;
    return "empate";
  } else if (usuario == "piedra" && maquina == "tijera") {
    console.log("Gana usuario");
    conteoGanadas += 1;
    return "usuario";
  } else if (usuario == "tijera" && maquina == "papel") {
    console.log("Gana usuario");
    conteoGanadas += 1;
    return "usuario";
  } else if (usuario == "papel" && maquina == "piedra") {
    console.log("Gana usuario");
    conteoGanadas += 1;
    return "usuario";
  } else {
    console.log("Gana maquina");
    conteoPerdidas += 1;
    return "maquina";
  }
}

const buttonPiedra = document.getElementById("piedra");
const buttonPapel = document.getElementById("papel");
const buttonTijera = document.getElementById("tijera");
const resultadoUsuario = document.getElementById("resultadoUsuario");
const resultadoMaquina = document.getElementById("resultadoMaquina");
const roundsJugados = document.getElementById("rounds");
const victorias = document.getElementById("victorias");
const derrotas = document.getElementById("derrotas");
const empates = document.getElementById("empates");
const nuevoJuego = document.getElementById("nuevoJuego");

// Función sin parámetros para asignar clave: valor en el localStorage 
/**
 * Guarda el estado del juego en localStorage
 * @param {void}
 * @returns {void}
 * 
 */

function guardarStado() {
  const estado = {
    rounds,
    conteoGanadas,
    conteoPerdidas,
    conteoEmpates,
    eleccionUsuario,
    eleccionMaquina,
    history,
  };
  try {
    localStorage.setItem("pptGameState", JSON.stringify(estado));
  } catch (e) {
    console.warn("No se pudo guardar en localStorage:", e);
  }
}


// Función sin parámetros para carga el estado del juego en localStorage 
/**
 * Carga el estado del juego y lo actualiza en la interfaz
 * @param {void}
 * @returns {void}
 * 
 */

function loadState() {
  try {
    const data = localStorage.getItem("pptGameState");
    if (!data) return;
    const estado = JSON.parse(data);
    rounds = estado.rounds || 0;
    conteoGanadas = estado.conteoGanadas || 0;
    conteoPerdidas = estado.conteoPerdidas || 0;
    conteoEmpates = estado.conteoEmpates || 0;
    eleccionUsuario = estado.eleccionUsuario || null;
    eleccionMaquina = estado.eleccionMaquina || null;
    history = estado.history || [];
    roundsJugados.innerHTML = `<span class="font-bold text-1xl l">RONDAS: ${rounds}</span>`;
    resultadoUsuario.innerHTML = `<span class="font-bold text-1xl l">USUARIO: ${
      eleccionUsuario || "-"
    } </span>`;
    resultadoMaquina.innerHTML = `<span class="font-bold text-1xl l">MAQUINA: ${
      eleccionMaquina || "-"
    } </span>`;
    victorias.innerHTML = `<span class="font-bold text-1xl l">VICTORIAS: ${conteoGanadas}</span>`;
    derrotas.innerHTML = `<span class="font-bold text-1xl l">DERROTAS: ${conteoPerdidas}</span>`;
    empates.innerHTML = `<span class="font-bold text-1xl l">EMPATES: ${conteoEmpates}</span>`;
    renderHistory();
  } catch (e) {
    console.warn("No se pudo cargar localStorage:", e);
  }
}

buttonPiedra.addEventListener("click", () => {
  eleccionMaquina = opcion[Math.round(Math.random() * 2)];
  eleccionUsuario = "piedra";
  rounds += 1;
  roundsJugados.innerHTML = `<span class="font-bold text-1xl l">RONDAS: ${rounds}</span>`;
  console.log(rounds);
  console.log(eleccionMaquina);
  const result = gamePpt(eleccionUsuario, eleccionMaquina);
  resultadoUsuario.innerHTML = `<span class="font-bold text-1xl l">USUARIO: ${eleccionUsuario}</span>`;
  resultadoMaquina.innerHTML = `<span class="font-bold text-1xl l">MAQUINA: ${eleccionMaquina}</span>`;
  victorias.innerHTML = `<span class="font-bold text-1xl l">VICTORIAS: ${conteoGanadas}</span>`;
  derrotas.innerHTML = `<span class="font-bold text-1xl l">DERROTAS: ${conteoPerdidas}</span>`;
  empates.innerHTML = `<span class="font-bold text-1xl l">EMPATES: ${conteoEmpates}</span>`;
  history.push({
    round: rounds,
    user: eleccionUsuario,
    machine: eleccionMaquina,
    result,
  });
  if (history.length > 5) history.shift();
  renderHistory();
  guardarStado();
});

buttonPapel.addEventListener("click", () => {
  eleccionMaquina = opcion[Math.round(Math.random() * 2)];
  eleccionUsuario = "papel";
  rounds += 1;
  roundsJugados.innerHTML = `<span class="font-bold text-1xl l">RONDAS: ${rounds}</span>`;
  console.log(rounds);
  console.log(eleccionMaquina);
  const result = gamePpt(eleccionUsuario, eleccionMaquina);
  resultadoUsuario.innerHTML = `<span class="font-bold text-1xl l">USUARIO: ${eleccionUsuario}</span>`;
  resultadoMaquina.innerHTML = `<span class="font-bold text-1xl l">MAQUINA: ${eleccionMaquina}</span>`;
  victorias.innerHTML = `<span class="font-bold text-1xl l">VICTORIAS: ${conteoGanadas}</span>`;
  derrotas.innerHTML = `<span class="font-bold text-1xl l">DERROTAS: ${conteoPerdidas}</span>`;
  empates.innerHTML = `<span class="font-bold text-1xl l">EMPATES: ${conteoEmpates}</span>`;
  history.push({
    round: rounds,
    user: eleccionUsuario,
    machine: eleccionMaquina,
    result,
  });
  if (history.length > 5) history.shift();
  renderHistory();
  guardarStado();
});

buttonTijera.addEventListener("click", () => {
  eleccionMaquina = opcion[Math.round(Math.random() * 2)];
  eleccionUsuario = "tijera";
  rounds += 1;
  roundsJugados.innerHTML = `<span class="font-bold text-1xl l">RONDAS: ${rounds}</span>`;
  console.log(rounds);
  console.log(eleccionMaquina);
  const result = gamePpt(eleccionUsuario, eleccionMaquina);
  resultadoUsuario.innerHTML = `<span class="font-bold text-1xl l">USUARIO: ${eleccionUsuario}</span>`;
  resultadoMaquina.innerHTML = `<span class="font-bold text-1xl l">MAQUINA: ${eleccionMaquina}</span>`;
  victorias.innerHTML = `<span class="font-bold text-1xl l">VICTORIAS: ${conteoGanadas}</span>`;
  derrotas.innerHTML = `<span class="font-bold text-1xl l">DERROTAS: ${conteoPerdidas}</span>`;
  empates.innerHTML = `<span class="font-bold text-1xl l">EMPATES: ${conteoEmpates}</span>`;
  history.push({
    round: rounds,
    user: eleccionUsuario,
    machine: eleccionMaquina,
    result,
  });
  if (history.length > 5) history.shift();
  renderHistory();
  guardarStado();
});

nuevoJuego.addEventListener("click", () => {
  rounds = 0;
  conteoGanadas = 0;
  conteoPerdidas = 0;
  conteoEmpates = 0;
  roundsJugados.innerHTML = `<span class="font-bold text-1xl l">RONDAS: ${rounds}</span>`;
  victorias.innerHTML = `<span class="font-bold text-1xl l">VICTORIAS: ${conteoGanadas}</span>`;
  derrotas.innerHTML = `<span class="font-bold text-1xl l">DERROTAS: ${conteoPerdidas}</span>`;
  empates.innerHTML = `<span class="font-bold text-1xl l">EMPATES: ${conteoEmpates}</span>`;
});

// Carga el estado guardado al iniciar
loadState();


// Función para el historial de las ultimas 5 rondas
/**
 * el historial de las ultimas 5 rondas los muestra en la interfaz usando la manipulación del DOM
 * 
 * @param {void}
 * @returns {void}
 */

function renderHistory() {
  const container = document.getElementById("historyList");
  container.innerHTML = "";
  // Mostrar del más reciente al más antiguo
  const list = [...history].slice(-5).reverse();
  list.forEach((item) => {
    const li = document.createElement("li");
    const labelResult =
      item.result === "usuario"
        ? "Gana usuario"
        : item.result === "maquina"
        ? "Gana máquina"
        : "Empate";
    li.textContent = `R${item.round}: Usuario=${item.user} · Máquina=${item.machine} · ${labelResult}`;
    container.appendChild(li);
  });
}
