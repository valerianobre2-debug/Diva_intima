// Smooth scroll navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Active nav link on scroll
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Carousel dots functionality
const dots = document.querySelectorAll('.dot');
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        dots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
    });
});

// Auto carousel (optional)
let currentDot = 0;
setInterval(() => {
    dots[currentDot].classList.remove('active');
    currentDot = (currentDot + 1) % dots.length;
    dots[currentDot].classList.add('active');
}, 5000);

// Botão WhatsApp
document.querySelector('.btn-secondary').addEventListener('click', () => {
    const message = encodeURIComponent('Olá! Gostaria de mais informações sobre os produtos Diva Íntima.');
    window.open(`https://wa.me/5571999999999?text=${message}`, '_blank');
});

// Adicionar ao carrinho
document.querySelectorAll('.colecao-card').forEach(card => {
    card.addEventListener('click', () => {
        const cartCount = document.querySelector('.cart-count');
        let count = parseInt(cartCount.textContent);
        count++;
        cartCount.textContent = count;
        
        // Animação de feedback
        const cartBtn = document.querySelector('.cart-btn');
        cartBtn.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartBtn.style.transform = 'scale(1)';
        }, 300);

        // Notificação
        showNotification('Produto adicionado ao carrinho!');
    });
});

// Função de notificação
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: #c94563;
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        z-index: 1000;
        animation: slideIn 0.3s ease, slideOut 0.3s ease 2.7s forwards;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Estilos de animação
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    .btn {
        transition: all 0.3s ease;
    }

    .btn-primary:active {
        transform: scale(0.98);
    }

    .btn-secondary:active {
        transform: scale(0.98);
    }
`;
document.head.appendChild(style);

// Mobile menu (caso seja implementado no futuro)
let mobileMenuOpen = false;

function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    mobileMenuOpen = !mobileMenuOpen;
    
    if (mobileMenuOpen) {
        navMenu.style.display = 'flex';
    } else {
        navMenu.style.display = 'none';
    }
}

// Fechar menu ao redimensionar
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        mobileMenuOpen = false;
    }
});

// Inicializar
console.log('Diva Íntima - Site carregado com sucesso!');