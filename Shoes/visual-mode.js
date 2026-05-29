(function () {
    const STORAGE_KEY = 'shoeVisualMode';

    function esc(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
        });
    }

    function mode() {
        try {
            return localStorage.getItem(STORAGE_KEY) === 'svg' ? 'svg' : 'image';
        } catch (error) {
            return 'image';
        }
    }

    function setMode(nextMode) {
        try {
            localStorage.setItem(STORAGE_KEY, nextMode);
        } catch (error) {
            // Ignore storage failures; the current click still updates the view.
        }
    }

    function render(item, options) {
        const svg = ShoeArt.render(item, options);
        const imageUrl = mode() === 'image' && item.imageUrl ? item.imageUrl : '';
        if (!imageUrl) return svg;
        return `
            <div class="visual-stack">
                <img class="object-image" src="${esc(imageUrl)}" alt="${esc(item.brand + ' ' + item.model)}" loading="lazy" referrerpolicy="no-referrer"
                     onerror="this.closest('.visual-stack').classList.add('image-failed')">
                <div class="svg-fallback">${svg}</div>
            </div>
        `;
    }

    function syncToggle(button) {
        const current = mode();
        button.dataset.mode = current;
        button.setAttribute('aria-checked', current === 'image' ? 'true' : 'false');
    }

    function setup(onChange) {
        const button = document.getElementById('visual-mode-toggle');
        if (!button) return;
        syncToggle(button);
        button.addEventListener('click', () => {
            setMode(mode() === 'image' ? 'svg' : 'image');
            syncToggle(button);
            if (onChange) onChange();
        });
    }

    window.ShoeVisual = { render, setup, mode };
})();
