import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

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



async function mandarDatos() {
  const partida = Number(document.getElementById("match-partida").value);
  const equipo = Number(document.getElementById("match-equipo").value);
  const evento = document.getElementById("match-evento").value;
  const semana = Number(document.getElementById("match-semana").value);
  const dia = Number(document.getElementById("match-dia").value);
  const discosArriba = Number(document.getElementById("auto-discos-arriba").value);
  const discosAbajo = Number(document.getElementById("auto-discos-abajo").value);
  const cubos = Number(document.getElementById("auto-cubos").value);
  const ciclos = Number(document.getElementById("teleop-ciclos").value);
  const teleopDiscosArriba = Number(document.getElementById("teleop-discos-arriba").value);
  const teleopDiscosAbajo = Number(document.getElementById("teleop-discos-abajo").value);
  const teleopCubos = Number(document.getElementById("teleop-cubos").value);
  const teleopTorre = Number(document.getElementById("teleop-torre").value);

  try {
    await addDoc(collection(db, "scouting"), {
      partida,
      equipo,
      evento,
      semana,
      dia,
      discosArriba,
      discosAbajo,
      cubos,
      ciclos,
      teleopDiscosArriba,
      teleopDiscosAbajo,
      teleopCubos,
      teleopTorre,
      creadoEn: serverTimestamp()
    });
    alert("Datos enviados");
  } catch (error) {
    console.error("Error al guardar:", error);
  }
}
window.showMatchInfo = showMatchInfo;
window.showAutoInfo = showAutoInfo;
window.showTeleopInfo = showTeleopInfo;
window.showFinalInfo = showFinalInfo;
window.mandarDatos = mandarDatos; 