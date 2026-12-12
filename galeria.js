const oknoGalerii = document.querySelector('#okno-galerii');

if (oknoGalerii && typeof oknoGalerii.showModal === 'function') {
    const tytul = document.querySelector('#galeria-tytul');
    const duzeZdjecie = document.querySelector('#galeria-duze-zdjecie');
    const licznik = document.querySelector('#galeria-licznik');
    const poprzednie = document.querySelector('#galeria-poprzednie');
    const nastepne = document.querySelector('#galeria-nastepne');
    const zamknij = document.querySelector('#galeria-zamknij');

    const limitMiniatur = 5;
    let aktywneZdjecia = [];
    let indeksZdjecia = 0;
    let otwierajacaMiniatura = null;

    function pokazZdjecie() {
        const link = aktywneZdjecia[indeksZdjecia];
        duzeZdjecie.src = link.href;
        duzeZdjecie.alt = link.querySelector('img').alt;
        licznik.textContent = (indeksZdjecia + 1) + ' / ' + aktywneZdjecia.length;
    }

    function zmienZdjecie(krok) {
        const liczbaZdjec = aktywneZdjecia.length;
        indeksZdjecia = (indeksZdjecia + krok + liczbaZdjec) % liczbaZdjec;
        pokazZdjecie();
    }

    document.querySelectorAll('[data-galeria]').forEach((galeria) => {
        const zdjecia = Array.from(galeria.querySelectorAll('a'));
        const dodatkoweZdjecia = zdjecia.length - limitMiniatur;

        zdjecia.slice(limitMiniatur).forEach((link) => {
            link.hidden = true;
        });

        if (dodatkoweZdjecia > 0) {
            const ostatniaMiniatura = zdjecia[limitMiniatur - 1];
            const plus = document.createElement('span');

            plus.className = 'galeria-podglad__plus';
            plus.textContent = '+' + dodatkoweZdjecia;
            plus.setAttribute('aria-hidden', 'true');
            ostatniaMiniatura.append(plus);

            ostatniaMiniatura.setAttribute(
                'aria-label',
                'Otwórz zdjęcie ' + limitMiniatur + ' z ' + zdjecia.length
            );
        }

        zdjecia.slice(0, limitMiniatur).forEach((link, indeks) => {
            link.setAttribute('aria-haspopup', 'dialog');

            link.addEventListener('click', (event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
                    return;
                }

                event.preventDefault();
                aktywneZdjecia = zdjecia;
                indeksZdjecia = indeks;
                otwierajacaMiniatura = link;

                tytul.textContent = galeria.dataset.galeria;
                poprzednie.hidden = zdjecia.length < 2;
                nastepne.hidden = zdjecia.length < 2;

                pokazZdjecie();
                oknoGalerii.showModal();
            });
        });
    });

    poprzednie.addEventListener('click', () => zmienZdjecie(-1));
    nastepne.addEventListener('click', () => zmienZdjecie(1));
    zamknij.addEventListener('click', () => oknoGalerii.close());

    oknoGalerii.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            zmienZdjecie(-1);
        }

        if (event.key === 'ArrowRight') {
            event.preventDefault();
            zmienZdjecie(1);
        }
    });

    oknoGalerii.addEventListener('close', () => otwierajacaMiniatura?.focus());
}