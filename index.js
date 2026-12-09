const textBox = document.querySelector('#next-match-text');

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

function toDate(text) {
    if (!text) return null;
    const fi = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(text.trim());
    const date = fi
        ? new Date(Number(fi[3]), Number(fi[2]) - 1, Number(fi[1]))
        : new Date(text);
    return Number.isNaN(date.getTime()) ? null : date;
}

async function loadNextMatch() {
    const baseUrl = 'https://vectorsigma.org/briefer/api/v1/items?customer=2&lang=fi';
    let nextUrl = baseUrl;
    const upcoming = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    try {
        while (nextUrl) {
            const res = await fetchWithRetry(nextUrl);
            const data = await res.json();

            for (const match of data.items ?? []) {
                if (!match || match.result != null) continue;
                const date = toDate(match.date);
                if (date && date < today) continue;
                upcoming.push({ match, date });
            }

            nextUrl = data.next ? `${baseUrl}&cursor=${encodeURIComponent(data.next)}` : null;
        }
    } catch (error) {
        return; // varasisältö jää näkyviin
    }

    if (upcoming.length === 0) {
        textBox.textContent = 'Tulevia otteluita ei ole juuri nyt listalla. Katso koko otteluohjelma alta.';
        return;
    }

    upcoming.sort((a, b) => (a.date ?? Infinity) - (b.date ?? Infinity));
    const m = upcoming[0].match;

    const aika = [m.date, m.time && `klo ${m.time}`].filter(Boolean).join(' ');
    const ottelu = [m.team, m.opponent].filter(Boolean).join(' – ');

    const rivit = [aika, ottelu, m.venue && `Paikka: ${m.venue}`].filter(Boolean);
    if (rivit.length === 0) return;

    const section = textBox.parentElement;
    textBox.remove();
    for (const rivi of rivit) {
        const p = document.createElement('p');
        p.textContent = rivi;
        section.append(p);
    }
}

loadNextMatch();