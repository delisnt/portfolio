const anno = document.getElementById("anno");
if (anno) {
  anno.textContent = new Intl.DateTimeFormat("it-IT", { year: "numeric" }).format(new Date());
}
