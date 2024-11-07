document.addEventListener('DOMContentLoaded', () => {
function aikaLaskuri() {
    const nytHetki = new Date();
    const kuluvaVuosi = nytHetki.getFullYear();
    const jouluaatto = new Date(`December 24, ${kuluvaVuosi} 00:00:00`);
    if (nytHetki > jouluaatto) {
        jouluaatto.setFullYear(kuluvaVuosi + 1);
    }

    const kaikkiSekunnit = (jouluaatto - nytHetki) / 1000;
    const paivatLkm = Math.floor(kaikkiSekunnit / 3600 / 24);
    const tunnitLkm = Math.floor(kaikkiSekunnit / 3600) % 24;
    const minuutitLkm = Math.floor(kaikkiSekunnit / 60) % 60;
    const sekunnitLkm= Math.floor(kaikkiSekunnit) % 60;

    const yot = document.getElementById('yot')
    const paivat = document.getElementById('paivat')
    const tunnit = document.getElementById('tunnit')
    const minuutit = document.getElementById('minuutit')
    const sekunnit = document.getElementById('sekunnit')
    
    const yo = document.getElementById('yo')
    const pva = document.getElementById('pva')
    const tun = document.getElementById('tun')
    const min = document.getElementById('min')
    const sek = document.getElementById('sek')

    const otsikko = document.getElementById('otsikko')
    const hyvaaJoulua = document.getElementById('hyvaaJoulua')
    const valiLause = document.getElementById('valiLause')
    const ptms = document.getElementById('ptms')

    const staraA = document.getElementById('staraA')
    const staraB = document.getElementById('staraB')
    const staraC = document.getElementById('staraC')

    yot.innerHTML = paivatLkm + 1;
    paivat.innerHTML = paivatLkm;
    tunnit.innerHTML = tunnitLkm;
    minuutit.innerHTML = minuutitLkm;
    sekunnit.innerHTML = sekunnitLkm;

    if (nytHetki.getDate() == 24 &&
        nytHetki.getMonth() == 11) {
        otsikko.innerHTML = "It's Christmas Eve"
        hyvaaJoulua.innerHTML = "Happy and Peaceful Christmas!";
        hyvaaJoulua.style = "display: block"
        yot.style = "display: none"
        yo.style = "display: none"
        valiLause.style = "display: none"
        ptms.style = "display: none"
        return
    }

    if (paivatLkm => 0) { 
        otsikko.innerHTML = "Christmas Eve is in"
        hyvaaJoulua.style = "display: none"     
        yot.style = "display: span"
        yo.style = "display: span"
        valiLause.style = "display: block"
        ptms.style = "display: span"
    }

    if (paivatLkm == 0) {
        yo.innerHTML = " night"
        paivat.style = "display: none"
        pva.style = "display: none"
    } else {
        yo.innerHTML = " nights"
        paivat.style = "display: span"
        pva.style = "display: span"
    }

    if (paivatLkm == 1) {
         pva.innerHTML = " day&nbsp;"
    } else {
        pva.innerHTML = " days"
    }

    if (tunnitLkm == 0) {
        tunnit.style = "display: none"
        tun.style = "display: none"
        staraA.style = "display: inline-block"
    } else {
        tunnit.style = "display: span"
        tun.style = "display: span"
         staraA.style = "display: none"  
    }

    if (tunnitLkm == 1) {
        tun.innerHTML = " hour&nbsp;"
    } else {
        tun.innerHTML = " hours"
    }

    if (minuutitLkm == 0) {
        minuutit.style = "display: none"
        min.style = "display: none"
        staraB.style = "display: inline-block"
    } else {
        minuutit.style = "display: span"
        min.style = "display: span"
        staraB.style = "display: none"
    }

    if (minuutitLkm == 1) {
        min.innerHTML = " minute&nbsp;"
    } else {
        min.innerHTML = " minutes"
    }

    if (sekunnitLkm == 0) {
        sekunnit.style = "display: none"
        sek.style = "display: none"
        staraC.style = "display: inline-block"
    } else {
        sekunnit.style = "display: span"
        sek.style = "display: span"
        staraC.style = "display: none"
    }

    if (sekunnitLkm == 1) {
        sek.innerHTML = " second&nbsp;"
    } else {
        sek.innerText = " seconds"
    }
}  

setInterval(aikaLaskuri, 1000); 
aikaLaskuri();
});
