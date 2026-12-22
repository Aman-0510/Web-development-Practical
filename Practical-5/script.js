document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener("click", function(event) {
        const target = document.getElementById(link.hash.slice(1));

        if (!target) {
            return;
        }

        event.preventDefault();
        history.pushState(null, "", link.hash);

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    });
});
