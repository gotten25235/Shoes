(function () {
    function syncViewportHeight() {
        document.documentElement.style.setProperty('--app-height', window.innerHeight + 'px');
    }

    syncViewportHeight();
    window.addEventListener('resize', syncViewportHeight);
    window.addEventListener('orientationchange', syncViewportHeight);
})();
