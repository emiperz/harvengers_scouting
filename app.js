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

