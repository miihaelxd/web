const KEY = 'lepakot-listing-filter';
const form = document.querySelector('#filter-form');
const statusBox = document.querySelector('#list-status');
form.hidden = false;

function update() {
    const items = document.querySelectorAll('#match-list li');
    const text = form.elements.search.value.trim().toLowerCase();
    const type = form.elements.type.value;
    let shown = 0;

    for (const item of items) {
        const matchesType = type === 'all' || item.dataset.type === type;
        const matchesText = item.textContent.toLowerCase().includes(text);
        item.hidden = !(matchesType && matchesText);
        if (!item.hidden) shown++;
    }

    statusBox.textContent = shown === 0
        ? 'Ei otteluita hakuehdoilla.'
        : `Näytetään ${shown} / ${items.length} ottelua.`;
    localStorage.setItem(KEY, JSON.stringify({ type, search: form.elements.search.value }));
}

form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('input', update);

try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved) {
        form.elements.type.value = saved.type;
        form.elements.search.value = saved.search;
    }
} catch (error) {
    localStorage.removeItem(KEY);
}


async function fetchWithRetry(url) {
    let palvelinVirheet = 0;
    for (let yritys = 1; yritys <= 6; yritys++) {
        const res = await fetch(url);
        if (res.status === 429) {
            const retryAfter = Number(res.headers.get('Retry-After')) || 2;
            await new Promise((r) => setTimeout(r, retryAfter * 1000));
            continue;
        }
        if (res.status >= 500) {
            palvelinVirheet++;
            if (palvelinVirheet >= 2) {
                throw new Error(`Palvelinvirhe: ${res.status}`);
            }
            await new Promise((r) => setTimeout(r, 500));
            continue;
        }
        if (!res.ok) {
            throw new Error(`Virhe: ${res.status}`);
        }
        return res;
    }
    throw new Error('Haku epäonnistui usean yrityksen jälkeen.');
}

function matchText(match) {
    const aika = [match.date, match.time].filter(Boolean).join(' ');
    const ottelu = [match.team, match.opponent].filter(Boolean).join(' – ');
    let paikkaTyyppi = '';
    if (match.home === true) paikkaTyyppi = 'Koti';
    if (match.home === false) paikkaTyyppi = 'Vieras';
    const paikka = [match.venue, paikkaTyyppi && `(${paikkaTyyppi})`]
        .filter(Boolean)
        .join(' ');
    const tulos = match.result ? `tulos ${match.result}` : '';

    return [aika, ottelu, paikka, tulos].filter(Boolean).join(' | ')
        || 'Ottelun tiedot puuttuvat';
}

async function loadMatches() {
    statusBox.textContent = 'Ladataan...';
    const baseUrl = 'https://vectorsigma.org/briefer/api/v1/items?customer=2&lang=fi';
    let nextUrl = baseUrl;

    try {
        while (nextUrl) {
            const res = await fetchWithRetry(nextUrl);
            const data = await res.json();
            const matches = data.items ?? [];

            for (const match of matches) {
                if (!match) continue;
                const li = document.createElement('li');
                li.dataset.type = match.result == null ? 'upcoming' : 'past';
                li.textContent = matchText(match);
                document.querySelector('#match-list').append(li);
            }

            update();
            document.querySelector('#list-fallback')?.remove();
            nextUrl = data.next ? `${baseUrl}&cursor=${encodeURIComponent(data.next)}` : null;
        }
    } catch (error) {
        statusBox.textContent = 'Otteluiden lataus epäonnistui. Yritä päivittää sivu.';
    }
}

loadMatches();

async function loadCustomer() {
    const box = document.createElement('section');
    document.querySelector('#match-list').after(box);

    try {
        const res = await fetchWithRetry('https://vectorsigma.org/briefer/api/v1/customer?customer=2&lang=fi');
        const data = await res.json();

        const heading = document.createElement('h2');
        heading.textContent = data.company || 'Seuran tiedot';
        box.append(heading);

        const info = document.createElement('p');
        info.textContent = [data.type, data.town, data.contact ? `Yhteyshenkilö: ${data.contact}` : null]
            .filter(Boolean)
            .join(' • ');
        box.append(info);

        if (Array.isArray(data.training) && data.training.length > 0) {
            const subHeading = document.createElement('h3');
            subHeading.textContent = 'Harjoitusajat';
            box.append(subHeading);

            const list = document.createElement('ul');
           for (const slot of data.training) {
    if (!slot) continue;
    const li = document.createElement('li');
    const aika = [slot.day, slot.time && `klo ${slot.time}`].filter(Boolean).join(' ');
    const paikka = slot.place ? `(${slot.place})` : '';
    li.textContent = [slot.team && `${slot.team}:`, aika, paikka]
        .filter(Boolean)
        .join(' ');
    list.append(li);
}
            box.append(list);
        }
    } catch (error) {
        const p = document.createElement('p');
        p.textContent = 'Seuran tiedot eivät ole juuri nyt saatavilla.';
        box.append(p);
    }
}

loadCustomer();

