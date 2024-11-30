document.addEventListener('DOMContentLoaded', () => {
let hiutaleLkm = 110;
let hiutaleKokoSkaalaus = 1;
const maxHiutaleet = 3500;
const minHiutaleet = 0;
const hiutaleKuva = new Image();
hiutaleKuva.src = "./images/lumihiutale.webp";

const canvas = document.getElementById("lumiCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let hiutaleTaulukko = Array.from({ length: hiutaleLkm }, () => alustus());

const tekstitOnOff = document.getElementById('tekstitOnOff');
const tekstitkentta = document.getElementById('tekstit');
const musiikkiOnOff = document.getElementById('musiikkiOnOff');
const etuala = document.getElementById('etuala');
const etualaMob = document.getElementById('etuala_mob');
const container_1 = document.querySelector(".container-1")
const lisaaNappi = document.getElementById("lisaaHiutaleita")
const vahennaNappi = document.getElementById("vahennaHiutaleita")
const hyvaaJoulua = document.getElementById('hyvaaJoulua')
const suomiNappi = document.getElementById("lippuFin")
const englantiNappi = document.getElementById("lippuEng")
const musiikki = new Audio('sound/musiikki1.mp3');

let tekstitNakyvissa = true;
let glowTekstiSuunta = true;
let musiikkiSoi = false;
let varjonKoko = 5;
let staraOff = .9
musiikki.loop = true;

function asetaHiutaleKoko() {
  if (window.innerWidth > 1920) {
    hiutaleKokoSkaalaus = 2;
    staraOff = .92
  } else if (window.innerWidth > 1080) {
    hiutaleKokoSkaalaus = 1.5
    staraOff = .9
  } else { 
    hiutaleKokoSkaalaus = 1;
    staraOff = .8
  }
}

asetaHiutaleKoko();
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  asetaHiutaleKoko();
});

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

function suurennaNapit(nappi) {
  nappi.style.transform = "scale(1.2)";
  setTimeout(() => {
    nappi.style.transform = "scale(1)";
  }, 100);
}

document.getElementById('lisaaHiutaleita').addEventListener('click', () => {
  if (hiutaleLkm <= maxHiutaleet) {
    nappiAani();
    for (let i = 0; i < 50; i++) {
      hiutaleTaulukko.push(alustus());
    }
    hiutaleLkm += 100;
    tekstinVari();
    suurennaNapit(lisaaNappi);
  }
  if (hiutaleLkm >= minHiutaleet) {
    vahennaNappi.style.opacity = .9;
  }
  if (hiutaleLkm >= maxHiutaleet) {
    lisaaNappi.style.opacity = 0.4;
  }
});

document.getElementById('vahennaHiutaleita').addEventListener('click', () => {
  if (hiutaleLkm >= minHiutaleet) {
    nappiAani();
    hiutaleTaulukko.splice(0, 50);
    hiutaleLkm -= 100;
    tekstinVari();
    suurennaNapit(vahennaNappi);
  }
  if (hiutaleLkm <= minHiutaleet) {
    vahennaNappi.style.opacity = 0.4;
  }
  if (hiutaleLkm <= maxHiutaleet) {
    lisaaNappi.style.opacity = .9;
  }
});

tekstitOnOff.addEventListener('click', () => {
    nappiAani();
    suurennaNapit(tekstitOnOff);

    if (tekstitNakyvissa) {
        tekstitkentta.style.opacity = '0';
        tekstitOnOff.textContent = 'Näytä etuala';
        if (window.innerWidth > 1080){
          etuala.style.display = "block";
          etualaMob.style.display = "none"; 
        } else {
          etuala.style.display = "none"; 
          etualaMob.style.display = "block"; 
        }     
        etuala.style.display = "none";
        etualaMob.style.display = "none";
    } else {
        tekstitkentta.style.opacity = '1';
        tekstitOnOff.textContent = 'Piilota etuala';        
        etuala.style.display = "block";
        etualaMob.style.display = "block";
        if (window.innerWidth > 1080){
          etuala.style.display = "block";
          etualaMob.style.display = "none"; 
        } else {
          etuala.style.display = "none"; 
          etualaMob.style.display = "block"; 
        }       
    }
    tekstitNakyvissa = !tekstitNakyvissa;
});

musiikkiOnOff.addEventListener('click', () => {
  suurennaNapit(musiikkiOnOff);
  soitaKeskeytaMusiikki();
});

function soitaKeskeytaMusiikki() {
  if (musiikkiSoi) {
    musiikki.pause();
    musiikkiOnOff.textContent = 'Toista';
  } else {
    musiikki.play();
    musiikkiOnOff.textContent = 'Keskeytä';
  }
  musiikkiSoi = !musiikkiSoi;
}

function tekstinVari() {
  if (hiutaleLkm > 1000) {
    document.body.style.color = 'red';
  } else {
    document.body.style.color = 'white';
  }
}

function glowAnimaatio() {
  if (glowTekstiSuunta) {
    varjonKoko += 0.3;
    if (varjonKoko >= 35) {
      glowTekstiSuunta = false;
    }
  } else {
    varjonKoko -= 0.3;
    if (varjonKoko <= 1) {
      glowTekstiSuunta = true;
    }
  }

  container_1.style.textShadow = `0px -2px ${varjonKoko}px white`;
  hyvaaJoulua.style.textShadow = `0px -2px ${varjonKoko}px white`;
  requestAnimationFrame(glowAnimaatio);
}

function nappiAani() {
  const nappiAani = new Audio('sound/nappi.mp3');
  nappiAani.play();
}

function vaihdaSivua(url) {
  const nappi = url === "index_eng.html" ? englantiNappi : suomiNappi;
  setTimeout(() => {
    nappiAani();
    suurennaNapit(nappi);
    setTimeout(() => {
      window.location.href = url;
    }, 50);
  }, 50);
}


englantiNappi.addEventListener("click", function() {
  vaihdaSivua("index_eng.html");
});

suomiNappi.addEventListener("click", function() {
  vaihdaSivua("index.html");
});


const piirtoKuva = new Image();
piirtoKuva.src = "./images/stara.gif";

const kuvaStyle = {
    position: "absolute",
    width: "80px",
};

let pensseli = false;
document.addEventListener("mousedown", function(ruutu) {
    pensseli = true;
    maalaa(ruutu);
});

document.addEventListener("mouseup", function() {
    pensseli = false;
});
document.addEventListener("mousemove", function(ruutu) {
    if (pensseli) {
        maalaa(ruutu);
    }
});

function maalaa(event) {
    const windowHeight = window.innerHeight;
    const windowWidth = window.innerWidth;
    const lowerThreshold = windowHeight * staraOff
    const rightThreshold = windowWidth * .97

    if (event.clientY > lowerThreshold || event.clientX > rightThreshold) {
        return;
    }

    const gif = document.createElement("img");
    gif.src = piirtoKuva.src;
    Object.assign(gif.style, kuvaStyle);
    gif.style.left = (event.clientX - gif.width / 2.5) + "px";
    gif.style.top = (event.clientY - gif.height / 2.5) + "px";
    gif.style.zIndex = "8";
    gif.draggable = false;
    document.body.appendChild(gif);

    setTimeout(function () {
        document.body.removeChild(gif);
    }, 400);
}


hiutaleKuva.onload = lumuhiutaleAnimaatio;
glowAnimaatio();
});