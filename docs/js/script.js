document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. MENU DROPDOWN (HAMBÚRGUER)
    // ==========================================
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active')) {
                if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });

        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // ==========================================
    // 2. FILTRO DE PROJETOS (compatível com .filters button + .card[data-cat])
    // ==========================================
    const filterBtns = document.querySelectorAll('.filters button');
    const projectCards = document.querySelectorAll('.card[data-cat]');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
            btn.setAttribute('aria-pressed', 'true');

            const filterValue = btn.getAttribute('data-f');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-cat');

                if (filterValue === 'todos' || category === filterValue) {
                    card.hidden = false;
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.hidden = true;
                    }, 300);
                }
            });
        });
    });

    // ==========================================
    // 3. MODAL DE CONTATO (mantido para compatibilidade)
    // ==========================================
    const modal = document.getElementById('contactModal');
    const openModalBtns = document.querySelectorAll('.open-modal, .btn-contato-nav');
    const closeModalBtn = document.querySelector('.close-modal');

    if (modal) {
        openModalBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.style.display = 'flex';
                if(navMenu) navMenu.classList.remove('active');
                if(hamburger) hamburger.classList.remove('active');
            });
        });

        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // ==========================================
    // 4. ROLAGEM SUAVE (SCROLL)
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});