const KEY = 'lepakot-listing-filter';
const form = document.querySelector('#filter-form');
const items = document.querySelectorAll('#match-list li');
const statusBox = document.querySelector('#list-status');

function update() {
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
update();