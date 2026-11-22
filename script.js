const KEY = 'lepakot-signup-draft';
const form = document.querySelector('#signup-form');
const statusBox = document.querySelector('#form-status');
const names = { name: 'Nimi', email: 'Sähköposti', team: 'Joukkue' };

form.noValidate = true;

function showError(field, message) {
    document.querySelector(`#${field.id}-error`).textContent = message;
    field.setAttribute('aria-invalid', 'true');
}

function clearError(field) {
    document.querySelector(`#${field.id}-error`).textContent = '';
    field.removeAttribute('aria-invalid');
}

function messageFor(field) {
    const v = field.validity;
    if (v.valueMissing) {
        return field.tagName === 'SELECT'
            ? 'Valitse joukkue.'
            : `${names[field.id]} on pakollinen.`;
    }
    if (v.typeMismatch) return 'Kirjoita sähköposti muodossa nimi@example.fi.';
    return 'Tarkista tämä kenttä.';
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    statusBox.textContent = '';

    let firstInvalid = null;
    for (const field of form.querySelectorAll('input, select')) {
        if (field.validity.valid) {
            clearError(field);
        } else {
            showError(field, messageFor(field));
            firstInvalid ??= field;
        }
    }
    if (firstInvalid) {
        firstInvalid.focus();
        return;
    }

    const data = Object.fromEntries(new FormData(form));
    statusBox.textContent =
        `Kiitos, ${data.name}! Ilmoittautumisesi on tarkistettu ja valmis. ` +
        'Lomaketta ei ole vielä yhdistetty seuran sähköpostiin, joten tietoja ei ole lähetetty minnekään.';
    localStorage.removeItem(KEY);
    form.reset();
});

form.addEventListener('input', (event) => {
    const field = event.target;
    if (field.getAttribute('aria-invalid') === 'true' && field.validity.valid) {
        clearError(field);
    }
    const data = Object.fromEntries(new FormData(form));
    localStorage.setItem(KEY, JSON.stringify(data));
});

try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved) {
        for (const [name, value] of Object.entries(saved)) {
            if (form.elements[name]) form.elements[name].value = value;
        }
    }
} catch (error) {
    localStorage.removeItem(KEY);
}