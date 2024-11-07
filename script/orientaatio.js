document.addEventListener('DOMContentLoaded', () => {
function onkoMobiililaite() {
  return /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

function tarkistaOrientaatio() {
  const onVaaka = window.matchMedia("(orientation: landscape)").matches;
  const logo = document.getElementById("logo");

  if (onkoMobiililaite()) {
      if (onVaaka) {
          logo.style.display = "block";
      } else {
          logo.style.display = "none";
      }
  }
}

tarkistaOrientaatio();
window.addEventListener("resize", tarkistaOrientaatio);
});