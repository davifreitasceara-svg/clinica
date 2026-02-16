// ===== TELA DE CARREGAMENTO =====
document.addEventListener('DOMContentLoaded', function() {
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingPercent = document.querySelector('.loading-percent');
    
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress > 100) progress = 100;
        loadingPercent.textContent = Math.floor(progress) + '%';
        
        if (progress >= 100) {
            clearInterval(progressInterval);
            loadingPercent.textContent = '100%';
        }
    }, 200);
    
    // Remover tela de carregamento após 2.5 segundos
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 2500);
});

// ===== MENU MOBILE =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fechar menu ao clicar em link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===== COMENTÁRIOS DO TABLET =====
const tabletComments = [
    {
        author: 'Maria Silva',
        type: 'user',
        text: 'Olá, tenho interesse em uma avaliação',
        initial: 'M'
    },
    {
        author: 'SonoClinica',
        type: 'clinic',
        text: 'Ótimo! Temos horários disponíveis esta semana. Quando você gostaria?',
        initial: 'S'
    },
    {
        author: 'Maria Silva',
        type: 'user',
        text: 'Terça-feira à tarde seria perfeito! 😊',
        initial: 'M'
    },
    {
        author: 'SonoClinica',
        type: 'clinic',
        text: 'Confirmado! Sua avaliação está marcada para terça às 14h. Até breve!',
        initial: 'S'
    },
    {
        author: 'João Santos',
        type: 'user',
        text: 'Meu filho fez terapia com vocês e melhorou muito!',
        initial: 'J'
    },
    {
        author: 'SonoClinica',
        type: 'clinic',
        text: 'Que alegria! Continuamos aqui para ajudar no desenvolvimento dele. 💙',
        initial: 'S'
    },
    {
        author: 'Ana Costa',
        type: 'user',
        text: 'Vocês têm horário disponível para hoje?',
        initial: 'A'
    }
];

// Função para criar bolhas de comentário
function createCommentBubble(comment, index) {
    const delay = index * 200; // Delay para animação sequencial
    
    setTimeout(() => {
        const bubble = document.createElement('div');
        bubble.className = `comment-bubble ${comment.type}`;
        bubble.innerHTML = `
            ${comment.type === 'clinic' ? `<div class="comment-avatar">${comment.initial}</div>` : ''}
            <div>
                <div class="comment-content">
                    ${comment.text}
                </div>
                <div class="comment-time">${new Date().getHours()}:${String(new Date().getMinutes()).padStart(2, '0')}</div>
            </div>
            ${comment.type === 'user' ? `<div class="comment-avatar">${comment.initial}</div>` : ''}
        `;
        
        const tabletBody = document.getElementById('tabletBody');
        tabletBody.appendChild(bubble);
        
        // Auto scroll para o última mensagem
        tabletBody.scrollTop = tabletBody.scrollHeight;
    }, delay);
}

// Preencher comentários quando a página carregar
window.addEventListener('load', () => {
    tabletComments.forEach((comment, index) => {
        createCommentBubble(comment, index);
    });
});

// ===== ANIMAÇÃO DE SCROLL DO TABLET =====
// Função de interpolação linear
function lerp(a, b, t) {
    return a + (b - a) * t;
}

// Detectar tamanho da viewport
function getDeviceType() {
    const width = window.innerWidth;
    if (width < 480) return 'mobile-small'; // Até 479px
    if (width < 768) return 'mobile'; // 480px - 767px
    if (width < 1024) return 'tablet'; // 768px - 1023px
    return 'desktop'; // 1024px+
}

// Configuração dos valores de transformação por dispositivo
const tabletConfig = {
    'mobile-small': {
        rotateStart: 0,
        rotateEnd: 0,
        scaleStart: 0.65,
        scaleEnd: 0.85,
        translateStart: 0,
        translateEnd: -30,
        opacityBase: 0.8,
        opacityRange: 0.2
    },
    'mobile': {
        rotateStart: 5,
        rotateEnd: 0,
        scaleStart: 0.75,
        scaleEnd: 0.95,
        translateStart: 0,
        translateEnd: -50,
        opacityBase: 0.75,
        opacityRange: 0.25
    },
    'tablet': {
        rotateStart: 12,
        rotateEnd: 0,
        scaleStart: 0.9,
        scaleEnd: 1,
        translateStart: 0,
        translateEnd: -80,
        opacityBase: 0.75,
        opacityRange: 0.25
    },
    'desktop': {
        rotateStart: 20,
        rotateEnd: 0,
        scaleStart: 1.05,
        scaleEnd: 1,
        translateStart: 0,
        translateEnd: -100,
        opacityBase: 0.7,
        opacityRange: 0.3
    }
};

// Função para calcular o progresso do scroll em relação ao tablet
function calculateTabletScrollProgress() {
    const tabletContainer = document.getElementById('tabletScrollContainer');
    if (!tabletContainer) return 0;
    
    const rect = tabletContainer.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Calcula o progresso (0 a 1) baseado na posição do elemento na viewport
    // Começa quando o tablet entra na viewport inferior e termina quando sai da superior
    const elementTop = rect.top;
    const elementHeight = rect.height;
    
    // Progress baseado em entrada/saída da viewport
    const progress = 1 - ((elementTop + elementHeight / 2) / (windowHeight + elementHeight / 2));
    
    // Clamp entre 0 e 1
    return Math.max(0, Math.min(1, progress));
}

// Função para atualizar a transformação do tablet
function updateTabletTransform() {
    const tabletWrapper = document.getElementById('tabletWrapper');
    if (!tabletWrapper) return;
    
    const progress = calculateTabletScrollProgress();
    const deviceType = getDeviceType();
    const config = tabletConfig[deviceType];
    
    // Interpolar valores
    const rotate = lerp(config.rotateStart, config.rotateEnd, progress);
    const scale = lerp(config.scaleStart, config.scaleEnd, progress);
    const translate = lerp(config.translateStart, config.translateEnd, progress);
    const opacity = config.opacityBase + (progress * config.opacityRange);
    
    // Aplicar transformações com suavização
    tabletWrapper.style.transform = `
        perspective(1200px)
        rotateX(${rotate * 0.6}deg)
        scale(${scale})
        translateY(${translate}px)
    `;
    
    tabletWrapper.style.opacity = opacity;
}

// Listener de scroll com requestAnimationFrame para melhor performance
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(() => {
            updateTabletTransform();
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

// Inicializar posição do tablet no load
window.addEventListener('load', () => {
    // Aguardar um pouco para garantir que o DOM está totalmente renderizado
    setTimeout(() => {
        updateTabletTransform();
    }, 100);
});

// Atualizar ao redimensionar janela com debounce
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        updateTabletTransform();
    }, 250);
}, { passive: true });

// ===== TOGGLE DETALHES DOS SERVIÇOS =====
function toggleServiceDetails(index) {
    const details = document.getElementById(`details-${index}`);
    details.classList.toggle('show');
    
    // Efeito visual
    event.currentTarget.style.transform = 'scale(0.98)';
    setTimeout(() => {
        event.currentTarget.style.transform = 'scale(1)';
    }, 200);
}

// ===== FORMULÁRIO DE CONTATO =====
const contatoForm = document.getElementById('contatoForm');

if (contatoForm) {
    contatoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Animar envio
        const btn = contatoForm.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = '✓ Enviando...';
        btn.style.pointerEvents = 'none';
        btn.style.opacity = '0.7';
        
        // Simular envio
        setTimeout(() => {
            btn.textContent = '✓ Mensagem Enviada!';
            btn.style.background = '#10B981';
            
            // Resetar após 3 segundos
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.style.pointerEvents = 'auto';
                btn.style.opacity = '1';
                contatoForm.reset();
            }, 3000);
        }, 1500);
        
        showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    });
}

// ===== NOTIFICAÇÃO =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #A91D3A 0%, #0F1B4C 100%);
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 8px 32px rgba(169, 29, 58, 0.3);
        z-index: 9999;
        animation: slideInRight 0.5s ease-out;
        max-width: 400px;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.5s ease-out reverse';
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .testimonial-card, .info-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// ===== CONTADOR DE ANIMAÇÃO (opcional) =====
function animateCountUp(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 30);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// ===== EFEITO PARALLAX =====
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundPosition = `0 ${scrollY * 0.5}px`;
    }
});

// ===== SMOOTH SCROLL PARA NAVEGAÇÃO =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offsetTop = target.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== VERIFICA CONEXION E MOSTRA MENSAGEM =====
window.addEventListener('online', () => {
    showNotification('✓ Conexão restaurada!');
});

window.addEventListener('offline', () => {
    showNotification('⚠ Sem conexão com a internet');
});

// ===== LOAD ANIMATIONS =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ===== INTERATIVIDADE NOS CARDS =====
document.querySelectorAll('.service-card, .testimonial-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// ===== VALIDAÇÃO EM TEMPO REAL =====
const inputs = document.querySelectorAll('.contato-form input, .contato-form textarea');
inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value.trim() !== '') {
            this.style.borderColor = '#10B981';
        } else {
            this.style.borderColor = 'var(--light)';
        }
    });
    
    input.addEventListener('focus', function() {
        this.style.borderColor = '#A91D3A';
    });
});

// ===== VALIDAÇÃO DO FORMULÁRIO DE CONTATO =====
const contatoForm = document.getElementById('contatoForm');
if (contatoForm) {
    contatoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefone = document.getElementById('telefone').value.trim();
        const servico = document.getElementById('servico').value;
        const mensagem = document.getElementById('mensagem').value.trim();
        
        // Validações básicas
        if (!nome || !email || !telefone || !servico) {
            alert('Por favor, preencha todos os campos obrigatórios (*)');
            return;
        }
        
        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Por favor, insira um email válido');
            return;
        }
        
        // Validar telefone (apenas números e símbolos permitidos)
        const telefoneRegex = /^[\d\s\-\(\)]+$/;
        if (!telefoneRegex.test(telefone)) {
            alert('Por favor, insira um telefone válido');
            return;
        }
        
        // Se passou em todas validações, exibir mensagem de sucesso
        const botaoOriginal = this.querySelector('button[type="submit"]');
        const botaoTextoOriginal = botaoOriginal.textContent;
        
        // Mudar texto do botão
        botaoOriginal.textContent = '✓ Mensagem Enviada com Sucesso!';
        botaoOriginal.style.background = 'linear-gradient(135deg, #10B981, #059669)';
        
        // Limpar formulário
        this.reset();
        
        // Restabelecer botão após 3 segundos
        setTimeout(() => {
            botaoOriginal.textContent = botaoTextoOriginal;
            botaoOriginal.style.background = '';
        }, 3000);
        
        // Aqui você pode adicionar código para enviar os dados para um servidor
        console.log('Formulário enviado:', {
            nome,
            email,
            telefone,
            servico,
            mensagem,
            data: new Date().toLocaleString('pt-BR')
        });
    });
}

// ===== MODO ESCURO (OPCIONAL) =====
function toggleDarkMode() {
    const isDark = document.body.style.backgroundColor === 'rgb(26, 26, 26)';
    
    if (isDark) {
        document.body.style.backgroundColor = '#FFFFFF';
        document.body.style.color = '#333333';
    } else {
        document.body.style.backgroundColor = '#1A1A1A';
        document.body.style.color = '#FFFFFF';
    }
}

console.log('SonoClinica website loaded successfully! 🎙️');

