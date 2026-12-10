import { db } from "./firebase-config.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const botonesSubdivision = document.querySelectorAll(".subdivisiones");
const contenedorBotones = document.querySelector(".contenedorbotones");

contenedorBotones.addEventListener("click", (event) => {
  const botonApretado = event.target.closest(".subdivisiones");
  if (!botonApretado) return;


  botonesSubdivision.forEach((boton) => {
    boton.classList.remove("activo");
  });

  botonApretado.classList.add("activo");
});

function showMatchInfo() {
  document.getElementById("matchinfo").style.display = "block";
  document.getElementById("autoinfo").style.display = "none";
  document.getElementById("teleopinfo").style.display = "none";
  document.getElementById("finalinfo").style.display = "none";

  document.getElementById("btnmatch").classList.add("activo");
  document.getElementById("btnauto").classList.remove("activo");
  document.getElementById("btnteleop").classList.remove("activo");
  document.getElementById("btnfinal").classList.remove("activo");
}

function showAutoInfo() {
  document.getElementById("autoinfo").style.display = "block";
  document.getElementById("matchinfo").style.display = "none";
  document.getElementById("teleopinfo").style.display = "none";
  document.getElementById("finalinfo").style.display = "none";

  document.getElementById("btnauto").classList.add("activo");
  document.getElementById("btnmatch").classList.remove("activo");
  document.getElementById("btnteleop").classList.remove("activo");
  document.getElementById("btnfinal").classList.remove("activo");
}

function showTeleopInfo() {
  document.getElementById("teleopinfo").style.display = "block";
  document.getElementById("matchinfo").style.display = "none";
  document.getElementById("autoinfo").style.display = "none";
  document.getElementById("finalinfo").style.display = "none";

  document.getElementById("btnteleop").classList.add("activo");
  document.getElementById("btnmatch").classList.remove("activo");
  document.getElementById("btnauto").classList.remove("activo");
  document.getElementById("btnfinal").classList.remove("activo");
}

function showFinalInfo() {
  document.getElementById("finalinfo").style.display = "block";
  document.getElementById("matchinfo").style.display = "none";
  document.getElementById("autoinfo").style.display = "none";
  document.getElementById("teleopinfo").style.display = "none";

  document.getElementById("btnfinal").classList.add("activo");
  document.getElementById("btnmatch").classList.remove("activo");
  document.getElementById("btnauto").classList.remove("activo");
  document.getElementById("btnteleop").classList.remove("activo");
}

document.addEventListener("click", (event) => {
  if (!event.target.classList.contains("suma-resta")) return;

  const boton = event.target;
  
  const contenedor = boton.closest(".divisions");
  const input = contenedor.querySelector("input");

  let valorActual = Number(input.value) || 0;

  
  if (boton.textContent.trim() === "+") {
    valorActual += 1;
  } else if (boton.textContent.trim() === "-") {
    
    valorActual = Math.max(0, valorActual - 1);
  }

 
  input.value = valorActual;
});

const Total_ciclos = document.getElementById("ciclos-final");
const Total_discos_arriba = document.getElementById("discos-arriba-final");
const Total_discos_abajo = document.getElementById("discos-abajo-final");
const Total_cubos = document.getElementById("cubos-final");
const Total_trono = document.getElementById("trono-final");


setInterval(() => {
  const Tciclos = Number(document.getElementById("teleop-ciclos").value);
  Total_ciclos.textContent = Tciclos;
  const Tdiscos_arriba_auto = Number(document.getElementById("auto-discos-arriba").value);
  const Tdiscos_arriba_teleop = Number(document.getElementById("teleop-discos-arriba").value);
  Total_discos_arriba.textContent = Tdiscos_arriba_auto + Tdiscos_arriba_teleop;
   const Tdiscos_abajo_auto = Number(document.getElementById("auto-discos-abajo").value);
  const Tdiscos_abajo_teleop = Number(document.getElementById("teleop-discos-abajo").value);
  Total_discos_abajo.textContent = Tdiscos_abajo_auto + Tdiscos_abajo_teleop;
  const cubos_auto = Number(document.getElementById("auto-cubos").value);
  const cubos_teleop = Number(document.getElementById("teleop-cubos").value);
  Total_cubos.textContent = cubos_teleop  + cubos_auto;
  const trono_teleop = Number(document.getElementById("teleop-trono").value);
  Total_trono.textContent = trono_teleop * 50;
}, 100);

async function mandarDatos() {
  const partida = Number(document.getElementById("match-partida").value);
  const equipo = Number(document.getElementById("match-equipo").value);
  const evento = document.getElementById("match-evento").value;
  const semana = Number(document.getElementById("match-semana").value);
  const dia = Number(document.getElementById("match-dia").value);

  // Validación para asegurar que la ruta en Firebase esté completa
  if (!equipo || !semana || !dia || !partida) {
    alert("Por favor completa Equipo, Semana, Día y Partida antes de enviar.");
    return;
  }

  const discosArriba = Number(document.getElementById("auto-discos-arriba").value);
  const discosAbajo = Number(document.getElementById("auto-discos-abajo").value);
  const cubos = Number(document.getElementById("auto-cubos").value);

  const ciclos = Number(document.getElementById("teleop-ciclos").value);
  const teleopDiscosArriba = Number(document.getElementById("teleop-discos-arriba").value);
  const teleopDiscosAbajo = Number(document.getElementById("teleop-discos-abajo").value);
  const teleopCubos = Number(document.getElementById("teleop-cubos").value);
  const teleopTrono = Number(document.getElementById("teleop-trono").value);

  const comentarios = document.getElementById("final-comments").value;

  try {
    // Ruta: scouting (col) -> equipo (doc) -> semana_X (col) -> dia_X (doc) -> partidas (col) -> match_X (doc)
    const rutaMatch = doc(
      db,
      "scouting",
      String(equipo),
      `semana_${semana}`,
      `dia_${dia}`,
      "partidas",
      `match_${partida}`
    );

    await setDoc(rutaMatch, {
      matchInfo: {
        partida,
        equipo,
        evento,
        semana,
        dia
      },
      auto: {
        discosArriba,
        discosAbajo,
        cubos
      },
      teleop: {
        ciclos,
        discosArriba: teleopDiscosArriba,
        discosAbajo: teleopDiscosAbajo,
        cubos: teleopCubos,
        trono: teleopTrono
      },
      final: {
        ciclosFinal: ciclos,
        discosArribaFinal: discosArriba + teleopDiscosArriba,
        discosAbajoFinal: discosAbajo + teleopDiscosAbajo,
        cubosFinal: cubos + teleopCubos,
        tronoFinal: teleopTrono * 50,
        comentarios
      },
      creadoEn: serverTimestamp()
    });

    alert(`Equipo ${equipo} | Semana ${semana}, Día ${dia} | Match ${partida} guardado.`);
  } catch (error) {
    console.error("Error al guardar:", error);
  }
}

window.showMatchInfo = showMatchInfo;
window.showAutoInfo = showAutoInfo;
window.showTeleopInfo = showTeleopInfo;
window.showFinalInfo = showFinalInfo;
window.mandarDatos = mandarDatos; 