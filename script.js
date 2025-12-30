const body = document.body;
const buttonDark = document.getElementById("darkModeButton")
const buttons = document.querySelectorAll("#buttonArea button");
const colorInput = document.getElementById("colorInput");
const buttonConfig = document.getElementById("configButton");
const divConfig = document.getElementById("config");

function hourText() {
  const textData = document.querySelectorAll(".textHour");
  //Criação da data
  const time = new Date();
  horas = time.getHours();
  minutos = time.getMinutes();
  segundos = time.getSeconds();

  textData.forEach((el) => {
    el.innerHTML = `${horas}:${minutos}:${segundos}`;
  });
}

setInterval(hourText, 1000);

particlesJS("particles-js", {
  background: {
    color: {
      value: "#fff", // cor de fundo correta aqui!
    },
  },
  particles: {
    number: { value: 80, density: { enable: true, value_area: 900 } },
    color: { value: "#000" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 4, random: true },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#000",
      opacity: 0.9,
      width: 1,
    },
    move: {
      enable: true,
      speed: 6,
      direction: "none",
      out_mode: "out",
    },
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "grab" },
      onclick: { enable: true, mode: "push" },
    },
  },
  retina_detect: true,
});

buttonDark.addEventListener("click", () => {
  const body = document.body;
  const divParticles = document.getElementById("particles-js");
  const pJS = pJSDom[0].pJS;

  body.classList.toggle("darkMode");

  if (body.classList.contains("darkMode")) {
    // Mudança no botao
    buttonDark.classList.add("bx-sun");
    buttonDark.classList.remove("bx-moon");

    divParticles.style.background = "#000";

    pJS.particles.color.value = "#ffffff";
    pJS.particles.line_linked.color = "#ffffff";
    pJS.fn.particlesRefresh();
  } else {
    buttonDark.classList.add("bx-moon");

    buttonDark.classList.remove("bx-sun");
    divParticles.style.background = "#ffffff";

    pJS.particles.color.value = "#000000";
    pJS.particles.line_linked.color = "#000000";
    pJS.fn.particlesRefresh();
  }
});
