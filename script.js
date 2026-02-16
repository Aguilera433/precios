// Versión simplificada con organización básica
(function() {
    const elements = {
        cardsContainer: document.querySelector(".cards"),
        overlay: document.querySelector(".overlay"),
        cards: Array.from(document.querySelectorAll(".card"))
    };

    // Configurar ResizeObserver
    const observer = new ResizeObserver((entries) => {
        entries.forEach((entry) => {
            const cardIndex = elements.cards.indexOf(entry.target);
            if (cardIndex >= 0 && elements.overlay.children[cardIndex]) {
                const width = entry.contentRect.width;
                const height = entry.contentRect.height;
                
                elements.overlay.children[cardIndex].style.width = `${width}px`;
                elements.overlay.children[cardIndex].style.height = `${height}px`;
            }
        });
    });

    // Crear overlay CTA
    const createOverlayCta = (overlayCard, ctaEl) => {
        const overlayCta = document.createElement("div");
        overlayCta.classList.add("cta");
        overlayCta.textContent = ctaEl.textContent;
        overlayCta.setAttribute("aria-hidden", "true");
        overlayCard.appendChild(overlayCta);
    };

    // Inicializar tarjeta overlay
    const initOverlayCard = (cardEl) => {
        const overlayCard = document.createElement("div");
        overlayCard.classList.add("card");
        
        const ctaEl = cardEl.querySelector(".card__cta, .cta");
        if (ctaEl) createOverlayCta(overlayCard, ctaEl);
        
        elements.overlay.appendChild(overlayCard);
        observer.observe(cardEl);
    };

    // Aplicar máscara overlay
    const applyOverlayMask = (e) => {
        if (!elements.cardsContainer || !elements.overlay) return;
        
        const rect = elements.cardsContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
            elements.overlay.style.setProperty('--opacity', '1');
            elements.overlay.style.setProperty('--x', `${x}px`);
            elements.overlay.style.setProperty('--y', `${y}px`);
        } else {
            elements.overlay.style.setProperty('--opacity', '0');
        }
    };

    // Inicializar todo
    const init = () => {
        elements.cards.forEach(initOverlayCard);
        document.body.addEventListener("pointermove", applyOverlayMask);
    };

    // Ejecutar cuando el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();