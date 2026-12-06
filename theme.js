(() => {
    const root = document.documentElement;
    const key = "portfolio-theme";
    let theme = "light";

    try {
        if (localStorage.getItem(key) === "dark") theme = "dark";
    } catch {
        // The switch still works when storage is unavailable.
    }

    root.dataset.theme = theme;

    document.addEventListener("DOMContentLoaded", () => {
        const languageSwitch = document.querySelector(".language-switch");
        if (!languageSwitch) return;

        const label = root.lang === "en" ? "Dark theme" : "Тёмная тема";
        const button = document.createElement("button");
        button.type = "button";
        button.className = "theme-toggle";
        button.title = label;
        button.setAttribute("aria-label", label);
        button.setAttribute("aria-pressed", String(theme === "dark"));
        // Sun and Moon icons from Lucide.
        button.innerHTML = `
            <svg class="theme-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6.5 6.5 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>
            </svg>
            <svg class="theme-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4"/>
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>
            </svg>`;
        languageSwitch.after(button);

        button.addEventListener("click", () => {
            theme = theme === "light" ? "dark" : "light";
            root.dataset.theme = theme;
            button.setAttribute("aria-pressed", String(theme === "dark"));
            try {
                localStorage.setItem(key, theme);
            } catch {
                // The selected theme remains active on this page.
            }
        });
    });
})();
