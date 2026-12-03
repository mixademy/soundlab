// Mini LED kivezérlésjelző animáció az előnézeti ablak fejlécében (a szoftver LED sorát idézve)
const ledContainer = document.getElementById('hero-leds');
if (ledContainer) {
    const leds = ledContainer.querySelectorAll('span');
    setInterval(() => {
        const level = Math.floor(Math.random() * (leds.length + 1));
        leds.forEach((led, idx) => {
            if (idx < level) {
                if (idx < 3) led.style.background = '#2ecc71';
                else if (idx < 5) led.style.background = '#f1c40f';
                else led.style.background = '#e74c3c';
            } else {
                led.style.background = 'rgba(255, 255, 255, 0.15)';
            }
        });
    }, 180);
}

// Letöltés gomb visszajelzés
const downloadBtn = document.getElementById('btn-download-exe');
const dlFeedback = document.getElementById('dl-feedback');

if (downloadBtn && dlFeedback) {
    downloadBtn.addEventListener('click', () => {
        dlFeedback.textContent = 'A letöltés elindult (Mixademy_SoundLab_Pro.exe)...';
        dlFeedback.style.color = '#2ecc71';
        setTimeout(() => {
            dlFeedback.textContent = 'Ha a letöltés nem indult el automatikusan, kattints újra a gombra.';
            dlFeedback.style.color = 'rgba(255, 255, 255, 0.72)';
        }, 5000);
    });
}