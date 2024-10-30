const tekstitOnOff = document.getElementById('tekstitOnOff');
const tekstitkentta = document.getElementById('tekstit');
const etuala = document.getElementById('etuala');
const etualaMob = document.getElementById('etuala_mob');
let tekstitNakyvissa = true;

function suurennaNappi(button) {
    button.style.transform = "scale(1.1)";
    setTimeout(() => {
        button.style.transform = "scale(1)";
    }, 100);
}

tekstitOnOff.addEventListener('click', () => {
    suurennaNappi(tekstitOnOff);

    if (tekstitNakyvissa) {
        tekstitkentta.style.opacity = '0';
        tekstitOnOff.textContent = 'Näytä etuala';
        etuala.style.display = "none";
        etualaMob.style.display = "none";
    } else {
        tekstitkentta.style.opacity = '1';
        tekstitOnOff.textContent = 'Piilota etuala';
        etuala.style.display = "block";
        etualaMob.style.display = "block";
    }
    tekstitNakyvissa = !tekstitNakyvissa;
});
