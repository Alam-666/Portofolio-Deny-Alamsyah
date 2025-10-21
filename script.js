document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.animate');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
    });

    const languageSwitcher = document.querySelector('.language-switcher');
    const langElements = document.querySelectorAll('[data-lang]');
    const langPlaceholderElements = document.querySelectorAll('[data-lang-placeholder]');

    languageSwitcher.addEventListener('click', (e) => {
        if (e.target.dataset.langSwitch) {
            const lang = e.target.dataset.langSwitch;
            fetch(`${lang}.json`)
                .then(response => response.json())
                .then(data => {
                    langElements.forEach(element => {
                        const key = element.dataset.lang;
                        if (data[key]) {
                            element.textContent = data[key];
                        }
                    });
                    langPlaceholderElements.forEach(element => {
                        const key = element.dataset.langPlaceholder;
                        if (data[key]) {
                            element.placeholder = data[key];
                        }
                    });
                });
        }
    });
});