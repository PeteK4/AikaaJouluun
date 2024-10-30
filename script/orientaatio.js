function onkoMobiililaite() {
  return /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

function tarkistaOrientaatio() {
  const onVaaka = window.matchMedia("(orientation: landscape)").matches;
  const planeetta = document.getElementById("planeetta");

  if (onkoMobiililaite()) {
      if (onVaaka) {
          planeetta.style.display = "block";
      } else {
          planeetta.style.display = "none";
      }
  }
}

tarkistaOrientaatio();
window.addEventListener("resize", tarkistaOrientaatio);
