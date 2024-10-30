const tekstitOnOff = document.getElementById('tekstitOnOff');
const tekstitkentta = document.getElementById('tekstit');
let tekstitNakyvissa = true;

tekstitOnOff.addEventListener('click', () => {
    if (tekstitNakyvissa) {
        tekstitkentta.style.opacity = '0';
        tekstitOnOff.textContent = 'Näytä tekstit';
    } else {
        tekstitkentta.style.opacity = '1';
        tekstitOnOff.textContent = 'Piilota tekstit';
    }
    tekstitNakyvissa = !tekstitNakyvissa;
});
