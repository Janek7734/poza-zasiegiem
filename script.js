// Wpisz tutaj prawdziwe dane kontaktowe apartamentów.
const emailRezerwacji = '';
const telefonRezerwacji = '';

const formularz = document.querySelector('#formularz-zapytania');
const przyjazd = document.querySelector('#przyjazd');
const wyjazd = document.querySelector('#wyjazd');
const goscie = document.querySelector('#goscie');
const daneKontaktowe = document.querySelector('#dane-kontaktowe');
const brakKontaktu = document.querySelector('#brak-kontaktu');
const wynik = document.querySelector('#wynik-zapytania');
const wiadomosc = document.querySelector('#gotowa-wiadomosc');
const przyciskKopiuj = document.querySelector('#kopiuj-wiadomosc');
const stanKopiowania = document.querySelector('#stan-kopiowania');

if (emailRezerwacji) {
    const linkEmail = document.querySelector('#link-email');
    linkEmail.href = 'mailto:' + emailRezerwacji;
    linkEmail.textContent = emailRezerwacji;
    linkEmail.hidden = false;

    document.querySelector('#przycisk-zapytania').textContent =
        'Otwórz wiadomość e-mail';
    document.querySelector('#opis-formularza').textContent =
        'Otworzymy przygotowane zapytanie w Twojej aplikacji pocztowej.';
}

if (telefonRezerwacji) {
    const linkTelefon = document.querySelector('#link-telefon');
    linkTelefon.href = 'tel:' + telefonRezerwacji.replace(/[^\d+]/g, '');
    linkTelefon.textContent = telefonRezerwacji;
    linkTelefon.hidden = false;
}

if (emailRezerwacji || telefonRezerwacji) {
    daneKontaktowe.hidden = false;
    brakKontaktu.hidden = true;
}

const dzis = new Intl.DateTimeFormat('sv-SE').format(new Date());
przyjazd.min = dzis;
wyjazd.min = dzis;

przyjazd.addEventListener('change', () => {
    if (!przyjazd.value) {
        wyjazd.min = dzis;
        return;
    }

    const najwczesniejszyWyjazd = new Date(przyjazd.value + 'T12:00:00Z');
    najwczesniejszyWyjazd.setUTCDate(najwczesniejszyWyjazd.getUTCDate() + 1);
    wyjazd.min = najwczesniejszyWyjazd.toISOString().slice(0, 10);
});

function zapiszDatePoPolsku(data) {
    const [rok, miesiac, dzien] = data.split('-');
    return [dzien, miesiac, rok].join('.');
}

formularz.hidden = false;

formularz.addEventListener('submit', (event) => {
    event.preventDefault();

    const tresc = [
        'Dzień dobry,',
        '',
        'proszę o informację o dostępności apartamentu w wybranym terminie.',
        '',
        'Przyjazd: ' + zapiszDatePoPolsku(przyjazd.value),
        'Wyjazd: ' + zapiszDatePoPolsku(wyjazd.value),
        'Liczba gości: ' + goscie.value,
        '',
        'Pozdrawiam',
    ].join('\n');

    wiadomosc.value = tresc;
    wynik.hidden = false;
    stanKopiowania.textContent = '';
    wiadomosc.focus();

    if (emailRezerwacji) {
        const temat = encodeURIComponent('Zapytanie o pobyt – Poza Zasięgiem');
        const tekstWiadomosci = encodeURIComponent(tresc);

        window.location.href =
            'mailto:' + emailRezerwacji + '?subject=' + temat + '&body=' + tekstWiadomosci;
    }
});

przyciskKopiuj.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(wiadomosc.value);
        stanKopiowania.textContent = 'Skopiowano treść zapytania.';
    } catch {
        wiadomosc.focus();
        wiadomosc.select();
        stanKopiowania.textContent = 'Zaznaczyliśmy treść. Skopiuj ją z menu urządzenia.';
    }
});