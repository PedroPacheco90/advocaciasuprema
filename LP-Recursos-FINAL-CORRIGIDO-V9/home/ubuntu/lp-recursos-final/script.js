// ========================================
// SMOOTH SCROLL PARA ÂNCORAS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// MÁSCARA DE TELEFONE
// ========================================

const phoneInput = document.getElementById('telefone');

if (phoneInput) {
    phoneInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            if (value.length <= 2) {
                value = value.replace(/^(\d{0,2})/, '($1');
            } else if (value.length <= 6) {
                value = value.replace(/^(\d{2})(\d{0,4})/, '($1) $2');
            } else if (value.length <= 10) {
                value = value.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
            } else {
                value = value.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
            }
        }
        
        e.target.value = value;
    });
}

// ========================================
// VALIDAÇÃO E ENVIO DO FORMULÁRIO
// ========================================

const leadForm = document.getElementById('leadForm');

if (leadForm) {
    leadForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        
        const submitButton = this.querySelector('.form-submit');
        const originalText = submitButton.textContent;
        
        // Desabilita o botão durante o envio
        submitButton.disabled = true;
        submitButton.textContent = 'ENVIANDO...';
        
        // Coleta os dados do formulário
        const formData = {
            nome: document.getElementById('nome').value,
            telefone: document.getElementById('telefone').value,
            email: document.getElementById('email').value,
            area: document.getElementById('area').value,
            dificuldade: document.getElementById('dificuldade').value,
            timestamp: new Date().toISOString(),
            origem: 'LP Recursos na Prática'
        };
        
        try {
            // AQUI VOCÊ PODE INTEGRAR COM:
            // - RD Station
            // - HubSpot
            // - ActiveCampaign
            // - Google Sheets
            // - Webhook personalizado
            
            // Exemplo de integração com webhook (substitua pela sua URL)
            // const response = await fetch('SUA_URL_DE_WEBHOOK', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(formData)
            // });
            
            // Simulação de envio (remova em produção)
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Exibe mensagem de sucesso
            showSuccessMessage();
            
            // Limpa o formulário
            leadForm.reset();
            
            // Redireciona para página de agradecimento (opcional)
            // window.location.href = '/obrigado.html';
            
            // Envia evento para Google Analytics (se configurado)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'conversion', {
                    'send_to': 'AW-CONVERSION_ID/CONVERSION_LABEL',
                    'value': 997.00,
                    'currency': 'BRL'
                });
            }
            
            // Envia evento para Facebook Pixel (se configurado)
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead', {
                    content_name: 'Recursos na Prática',
                    content_category: 'Formulário Lead',
                    value: 997.00,
                    currency: 'BRL'
                });
            }
            
        } catch (error) {
            console.error('Erro ao enviar formulário:', error);
            alert('Ocorreu um erro ao enviar o formulário. Por favor, tente novamente ou entre em contato via WhatsApp.');
        } finally {
            // Reabilita o botão
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}

// ========================================
// MENSAGEM DE SUCESSO
// ========================================

function showSuccessMessage() {
    // Remove mensagem existente se houver
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Cria nova mensagem
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <h3>✅ Cadastro Realizado com Sucesso!</h3>
        <p>Em breve nossa equipe entrará em contato via WhatsApp para agendar sua consultoria gratuita.</p>
        <p><strong>Fique atento ao seu telefone!</strong></p>
    `;
    
    // Insere após o formulário
    leadForm.parentNode.insertBefore(successMessage, leadForm.nextSibling);
    
    // Mostra com animação
    setTimeout(() => {
        successMessage.classList.add('show');
    }, 100);
    
    // Rola até a mensagem
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ========================================
// ANIMAÇÃO DE SCROLL (FADE IN)
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observa elementos que devem ter animação
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll(
        '.pain-item, .benefit-item, .testimonial-card, .step-item, .faq-item'
    );
    
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
});

// ========================================
// CONTADOR DE VAGAS (OPCIONAL)
// ========================================

function updateVagasCounter() {
    const vagasElements = document.querySelectorAll('.urgency-badge, .form-urgency, .urgency-text');
    
    // Simula vagas restantes (você pode buscar de uma API real)
    const vagasRestantes = Math.floor(Math.random() * 5) + 8; // Entre 8 e 12
    
    vagasElements.forEach(element => {
        if (element.textContent.includes('15')) {
            element.textContent = element.textContent.replace('15', vagasRestantes);
        }
    });
}

// Atualiza contador ao carregar (opcional, descomente se quiser usar)
// document.addEventListener('DOMContentLoaded', updateVagasCounter);

// ========================================
// RASTREAMENTO DE SCROLL DEPTH
// ========================================

let scrollDepths = [25, 50, 75, 100];
let scrollDepthsReached = [];

window.addEventListener('scroll', function() {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    
    scrollDepths.forEach(depth => {
        if (scrollPercentage >= depth && !scrollDepthsReached.includes(depth)) {
            scrollDepthsReached.push(depth);
            
            // Envia para Google Analytics (se configurado)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    'event_category': 'Engagement',
                    'event_label': depth + '%',
                    'value': depth
                });
            }
            
            console.log('Scroll depth reached:', depth + '%');
        }
    });
});

// ========================================
// RASTREAMENTO DE CLIQUES EM CTAs
// ========================================

document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function() {
        const buttonText = this.textContent.trim();
        
        // Envia para Google Analytics (se configurado)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'cta_click', {
                'event_category': 'CTA',
                'event_label': buttonText,
                'value': 1
            });
        }
        
        console.log('CTA clicked:', buttonText);
    });
});

// ========================================
// PREVENÇÃO DE SAÍDA (EXIT INTENT) - OPCIONAL
// ========================================

let exitIntentShown = false;

document.addEventListener('mouseleave', function(e) {
    if (e.clientY <= 0 && !exitIntentShown) {
        exitIntentShown = true;
        
        // Aqui você pode mostrar um popup de saída
        // Por exemplo: modal com oferta especial
        
        console.log('Exit intent detected');
        
        // Envia evento para Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'exit_intent', {
                'event_category': 'Engagement',
                'event_label': 'Mouse Leave',
                'value': 1
            });
        }
    }
});

// ========================================
// UTILITÁRIOS
// ========================================

// Função para validar email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Função para validar telefone brasileiro
function isValidPhone(phone) {
    const cleanPhone = phone.replace(/\D/g, '');
    return cleanPhone.length >= 10 && cleanPhone.length <= 11;
}

// Adiciona validação em tempo real (opcional)
document.getElementById('email')?.addEventListener('blur', function() {
    if (this.value && !isValidEmail(this.value)) {
        this.style.borderColor = '#FF6B6B';
    } else {
        this.style.borderColor = '';
    }
});

document.getElementById('telefone')?.addEventListener('blur', function() {
    if (this.value && !isValidPhone(this.value)) {
        this.style.borderColor = '#FF6B6B';
    } else {
        this.style.borderColor = '';
    }
});

// ========================================
// LOG DE INICIALIZAÇÃO
// ========================================

console.log('✅ Landing Page Recursos na Prática carregada com sucesso!');
console.log('📊 Versão: 1.0');
console.log('🎯 Objetivo: Captura de Leads para Infoproduto');

