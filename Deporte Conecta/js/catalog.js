document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".button");
  buttons.forEach(btn => {
    btn.addEventListener("click", e => {
      const sport = e.target.parentElement.querySelector("h3").textContent;
      alert(`En la versión completa, aquí se mostrarán tutoriales, reglas y videos sobre ${sport}.`);
    });
  });
});
