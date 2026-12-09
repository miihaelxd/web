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

const NEWS_KEY = 'lepakot-news-read';

function loadReadIds() {
    try {
        const saved = JSON.parse(localStorage.getItem(NEWS_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function saveReadIds(ids) {
    try {
        localStorage.setItem(NEWS_KEY, JSON.stringify(ids));
    } catch (error) {
        // tallennus ei onnistunut, uutinen himmenee silti tällä kertaa
    }
}

function formatDate(text) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text ?? '');
    return m ? `${Number(m[3])}.${Number(m[2])}.${m[1]}` : (text ?? '');
}

function renderNews(item, readIds) {
    const article = document.createElement('article');
    article.className = 'news-item';
    article.dataset.id = item.id;

    const heading = document.createElement('h3');
    heading.textContent = item.title ?? '';

    const date = document.createElement('p');
    date.textContent = formatDate(item.date);

    const text = document.createElement('p');
    text.textContent = item.text ?? '';

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Merkitse luetuksi';

    if (readIds.includes(String(item.id))) {
        article.dataset.read = 'true';
        button.setAttribute('aria-pressed', 'true');
    }

    button.addEventListener('click', () => {
        article.dataset.read = 'true';
        button.setAttribute('aria-pressed', 'true');
        const ids = loadReadIds();
        if (!ids.includes(String(item.id))) {
            ids.push(String(item.id));
            saveReadIds(ids);
        }
    });

    article.append(heading, date, text, button);
    return article;
}

async function loadNews() {
    const section = document.querySelector('#news');
    const status = document.querySelector('#news-status');
    if (!section || !status) return;

    status.textContent = 'Ladataan uutisia...';

    let items;
    try {
        const res = await fetchWithRetry('https://vectorsigma.org/briefer/api/v1/news?customer=2&lang=fi');
        const data = await res.json();
        items = (data.items ?? [])
            .filter((item) => item && item.id != null)
            .slice(0, 3);
    } catch (error) {
        status.textContent = 'Uutiset eivät ole juuri nyt saatavilla.';
        return;
    }

    if (items.length === 0) {
        status.textContent = 'Uutisia ei ole juuri nyt.';
        return;
    }

    const readIds = loadReadIds();
    status.remove();
    for (const item of items) {
        section.append(renderNews(item, readIds));
    }
}

loadNews();