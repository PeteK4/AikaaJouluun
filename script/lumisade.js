let hiutaleLkm = 60;
let hiutaleKokoSkaalaus = 1;
const maxHiutaleet = 2310;
const minimiHiutaleet = 10;
const hiutaleKuva = new Image();
hiutaleKuva.src = "./kuva/lumihiutale.webp";

const canvas = document.getElementById("lumiCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const container_1 = document.querySelector(".container-1")
let varjonKoko = 5;
let suunta = true;

function varjoAnimaatio() {
  if (suunta) {
    varjonKoko += 0.3;
    if (varjonKoko >= 35) {
      suunta = false;
    }
  } else {
    varjonKoko -= 0.3;
    if (varjonKoko <= 5) {
      suunta = true;
    }
  }

  container_1.style.textShadow = `0px -2px ${varjonKoko}px white`;
  requestAnimationFrame(varjoAnimaatio);
}
varjoAnimaatio();


function asetaHiutaleKoko() {
  if (window.innerWidth > 1920) {
    hiutaleKokoSkaalaus = 2; 
  } else if (window.innerWidth > 1080) {
    hiutaleKokoSkaalaus = 1.5;
  } else { 
    hiutaleKokoSkaalaus = 1; 
  }
}

asetaHiutaleKoko();
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  asetaHiutaleKoko();
});

let hiutaleTaulukko = Array.from({ length: hiutaleLkm }, () => alustus());

function alustus() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    Y_nopeus: 1 + Math.random() * 3,
    X_huojuntaNopeus: Math.random() * 0.01,
    X_huojuntaKoko: Math.random() * 2,
    hiutaleKoko: (20 + Math.random() * 35) * hiutaleKokoSkaalaus,
    rotaatio: Math.random() * 360,
    rotaatioNopeus: Math.random() * 3 - 1.5
  };
}

function lumuhiutaleAnimaatio() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  hiutaleTaulukko.forEach((hiutale) => {
    hiutale.y += hiutale.Y_nopeus;
    hiutale.x += Math.sin(hiutale.y * hiutale.X_huojuntaNopeus) * hiutale.X_huojuntaKoko - .35;
    hiutale.rotaatio += hiutale.rotaatioNopeus;

    if (hiutale.y > canvas.height) {
      hiutale.x = Math.random() * canvas.width;
      hiutale.y = -hiutale.hiutaleKoko;
      hiutale.Y_nopeus = 1 + Math.random() * 3;
      hiutale.X_huojuntaNopeus = Math.random() * 0.01;
      hiutale.X_huojuntaKoko = Math.random() * 2;
      hiutale.rotaatio = Math.random() * 360;
      hiutale.rotaatioNopeus = Math.random() * 3 - 1.5;
      hiutale.hiutaleKoko = (20 + Math.random() * 35) * hiutaleKokoSkaalaus;
    }

    ctx.save();
    ctx.translate(hiutale.x + hiutale.hiutaleKoko / 2, hiutale.y + hiutale.hiutaleKoko / 2);
    ctx.rotate((hiutale.rotaatio * Math.PI) / 180);
    ctx.drawImage(
      hiutaleKuva,
      -hiutale.hiutaleKoko / 2,
      -hiutale.hiutaleKoko / 2,
      hiutale.hiutaleKoko,
      hiutale.hiutaleKoko
    );
    ctx.restore();
  });

  requestAnimationFrame(lumuhiutaleAnimaatio);
}

function suurennaNapit(button) {
  button.style.transform = "scale(1.3)";
  setTimeout(() => {
    button.style.transform = "scale(1)";
  }, 100);
}

document.getElementById('lisaaHiutaleita').addEventListener('click', () => {
  if (hiutaleLkm + 50 <= maxHiutaleet) {
    for (let i = 0; i < 50; i++) {
      hiutaleTaulukko.push(alustus());
    }
    hiutaleLkm += 50;
    tekstinVari();
    suurennaNapit(document.getElementById('lisaaHiutaleita'));
  }
});

document.getElementById('vahennaHiutaleita').addEventListener('click', () => {
  if (hiutaleLkm - 50 >= minimiHiutaleet) {
    hiutaleTaulukko.splice(0, 50);
    hiutaleLkm -= 50;
    tekstinVari();
    suurennaNapit(document.getElementById('vahennaHiutaleita'));
  }
});

function tekstinVari() {
  if (hiutaleLkm > 300) {
    document.body.style.color = 'red';
  } else {
    document.body.style.color = 'white';
  }
}

hiutaleKuva.onload = lumuhiutaleAnimaatio;
