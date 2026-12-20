const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
const links = Array.from(navigation.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));
const themeToggle = document.querySelector('.theme-toggle');
const storage = getStorage();

document.getElementById('year').textContent = new Date().getFullYear();
menuToggle.hidden = false;
themeToggle.hidden = false;

function setMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('click', event => {
    if (!menuToggle.contains(event.target)) setMenu(false);
});

document.addEventListener('focusin', event => {
    if (!menuToggle.contains(event.target) && !navigation.contains(event.target)) setMenu(false);
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuToggle.focus();
    }
});

let currentLink = links[0];

function highlightSection() {
    const threshold = Math.max(130, window.innerHeight / 3);
    const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= threshold);
    const link = links[index] ?? links[0];
    if (currentLink !== link) {
        currentLink.removeAttribute('aria-current');
        link.setAttribute('aria-current', 'location');
        currentLink = link;
    }
}

highlightSection();
window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);

function getStorage() {
    try {
        const probe = 'portfolio:storage-check';
        localStorage.setItem(probe, '1');
        localStorage.removeItem(probe);
        return localStorage;
    } catch (error) {
        console.warn('Storage unavailable. Theme changes will not persist and visits will not be added.', error);
        return null;
    }
}

function setTheme(dark) {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeToggle.setAttribute('aria-pressed', String(dark));
}

const savedTheme = storage?.getItem('portfolio:theme');
setTheme(savedTheme ? savedTheme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);

themeToggle.addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme !== 'dark');
    storage?.setItem('portfolio:theme', document.documentElement.dataset.theme);
});

async function showVisitors() {
    const output = document.getElementById('visitor-count');
    const canonical = new URL(document.querySelector('link[rel="canonical"]').href);
    const live = location.origin === canonical.origin && location.pathname.startsWith(canonical.pathname);
    const key = live ? 'portfolio_396239061_visitors' : 'portfolio_396239061_preview';
    output.parentElement.hidden = false;

    async function readTotal() {
        const firstVisit = storage !== null && storage.getItem(key) === null;
        const action = firstVisit ? 'hit' : 'get';
        const response = await fetch(`https://countapi.mileshilliard.com/api/v1/${action}/${key}`, {
            cache: 'no-store',
            credentials: 'omit',
            referrerPolicy: 'no-referrer',
            signal: AbortSignal.timeout(8000)
        });
        if (!response.ok) throw new Error(`Counter returned HTTP ${response.status}`);

        const { value } = await response.json();
        const count = typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : value;
        if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid visitor count');
        if (firstVisit) storage.setItem(key, 'counted');
        return count;
    }

    try {
        // Serialize the first visit across tabs so only one increments the shared total.
        const count = navigator.locks && storage
            ? await navigator.locks.request(key, readTotal)
            : await readTotal();
        output.textContent = `${count.toLocaleString('en-US')} ${count === 1 ? 'visitor' : 'visitors'}`;
    } catch (error) {
        output.textContent = 'Visitor count unavailable';
        console.warn('Could not load the portfolio visitor count.', error);
    }
}

showVisitors();
