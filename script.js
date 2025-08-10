// Função para observar elementos e ativar animações
function initScrollAnimations() {
    // Configuração do Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // Trigger quando o elemento está 100px na viewport
        threshold: 0.1
    };

    // Callback para quando elementos entram/saem da viewport
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Para economizar performance, pode parar de observar após a animação
                // observer.unobserve(entry.target);
            }
        });
    };

    // Criar o observer
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Adicionar classes de animação aos elementos específicos
    const aboutImg = document.querySelector('.about-img');
    const aboutText = document.querySelector('.about-text');
    const creationsHeader = document.querySelector('.creations-header');
    const cards = document.querySelectorAll('.card');

    // Aplicar classes de animação
    if (aboutImg) {
        aboutImg.classList.add('fade-in-left');
        observer.observe(aboutImg);
    }

    if (aboutText) {
        aboutText.classList.add('fade-in-right');
        observer.observe(aboutText);
    }

    if (creationsHeader) {
        creationsHeader.classList.add('fade-in-element');
        observer.observe(creationsHeader);
    }

    // Aplicar animação aos cards
    cards.forEach((card, index) => {
        card.classList.add('card-animate');
        observer.observe(card);
    });

    // Animação especial para o hero text (aparece com delay após o carregamento)
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        heroText.style.opacity = '0';
        heroText.style.transform = 'translateY(50px)';
        heroText.style.transition = 'all 1s ease-out';

        setTimeout(() => {
            heroText.style.opacity = '1';
            heroText.style.transform = 'translateY(0)';
        }, 500);
    }

    // Animação para navegação no header
    const navLinks = document.querySelectorAll('.nav-links');
    navLinks.forEach((link, index) => {
        link.style.opacity = '0';
        link.style.transform = 'translateY(-20px)';
        link.style.transition = 'all 0.5s ease-out';

        setTimeout(() => {
            link.style.opacity = '1';
            link.style.transform = 'translateY(0)';
        }, 200 + index * 100);
    });

    // Animação para o logo
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.style.opacity = '0';
        logo.style.transform = 'scale(0.8)';
        logo.style.transition = 'all 0.8s ease-out';

        setTimeout(() => {
            logo.style.opacity = '1';
            logo.style.transform = 'scale(1)';
        }, 100);
    }
}

// Função para animação de scroll suave nos links internos
function initSmoothScrolling() {
    // Adicionar scroll suave para qualquer link interno futuro
    document.addEventListener('click', (e) => {
        const target = e.target.closest('a[href^="#"]');
        if (target) {
            e.preventDefault();
            const targetId = target.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
}

// Função para adicionar efeito parallax sutil ao hero
function initParallaxEffect() {
    const hero = document.querySelector('.hero-banner');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;

        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Função para revelar elementos do footer quando visíveis
function initFooterAnimations() {
    const footerElements = document.querySelectorAll('footer .top-footer, footer .bottom-footer');

    const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    footerElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `all 0.8s ease-out ${index * 0.2}s`;

        footerObserver.observe(element);
    });
}

// Função para adicionar counter animado (se quiser adicionar contadores no futuro)
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60; // 60 frames para 1 segundo

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

// Inicializar todas as animações quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    // Verificar se o browser suporta Intersection Observer
    if ('IntersectionObserver' in window) {
        initScrollAnimations();
        initFooterAnimations();
    } else {
        // Fallback para browsers mais antigos - mostrar todos os elementos
        console.log('Intersection Observer não suportado, mostrando todos os elementos');
        const animatedElements = document.querySelectorAll('.fade-in-element, .fade-in-left, .fade-in-right, .card-animate');
        animatedElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    }

    initSmoothScrolling();
    initParallaxEffect();
});

// Adicionar um pequeno delay para elementos que carregam depois
window.addEventListener('load', () => {
    // Pequena animação adicional após tudo carregar
    document.body.style.overflow = 'auto';
});

document.querySelector('.menu-mobile').addEventListener('click', () => {

    if (document.body.style.overflow === 'auto') {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }

    document.querySelector('.inner-ul').classList.toggle('mobile-show')
    document.querySelector('body').classList.toggle('mobile-lock')
})