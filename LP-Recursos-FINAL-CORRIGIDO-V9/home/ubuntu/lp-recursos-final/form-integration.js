// Integração do Formulário com Google Sheets
// Landing Page: Recursos na Prática - Dr. Sergue Barros

// URL do Google Apps Script Web App (você precisará criar e configurar)
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby0vU9NqGY30eWdRjeAj-MCU2bfy36b_XmATbYJErKxglcyS6wc9tdrsiyF5b29ZHQa/exec';

// ID da planilha do Google Sheets
const SPREADSHEET_ID = '17IHvJG8PpDrryrygIgvnya_pd24fGOjVMIqmMe7eJQo';

// Função para enviar dados para o Google Sheets
async function enviarParaGoogleSheets(dados) {
    try {
        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Importante para Google Apps Script
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dados)
        });
        
        return { success: true };
    } catch (error) {
        console.error('Erro ao enviar para Google Sheets:', error);
        return { success: false, error: error.message };
    }
}

// Capturar envio do formulário
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('leadForm');
    
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Coletar dados do formulário
            const dados = {
                nomeCompleto: document.getElementById('nome').value,
                telefone: document.getElementById('telefone').value,
                email: document.getElementById('email').value,
                areaAtuacao: document.getElementById('area').value,
                maiorDificuldade: document.getElementById('dificuldade').value || 'Não informado',
                dataHora: new Date().toLocaleString('pt-BR'),
                origem: 'Landing Page - Recursos na Prática'
            };
            
            // Desabilitar botão durante envio
            const submitButton = form.querySelector('button[type="submit"]');
            const textoOriginal = submitButton.textContent;
            submitButton.disabled = true;
            submitButton.textContent = 'ENVIANDO...';
            
            // Enviar para Google Sheets
            const resultado = await enviarParaGoogleSheets(dados);
            
            if (resultado.success) {
                // Sucesso - Redirecionar para WhatsApp e remover a página de obrigado
                
                // Enviar evento para Google Tag Manager
                if (typeof dataLayer !== 'undefined') {
                    dataLayer.push({
                        'event': 'form_submit',
                        'form_name': 'lead_form',
                        'form_area': dados.areaAtuacao
                    });
                }
                
                // Limpar formulário (opcional, mas bom para UX)
                form.reset();
                
                // Redirecionamento ÚNICO para o WhatsApp (abrindo em nova guia)
                const whatsappUrl = 'https://api.whatsapp.com/send?phone=556792580509&text=me%20inscrevi%20para%20Mentoria%20Recursos%20na%20Pr%C3%A1tica%20e%20quero%20saber%20mais%20-%20Meu%20nome%20%C3%A9%20' + encodeURIComponent(dados.nomeCompleto) + '.';
                window.open(whatsappUrl, '_blank');
                
            } else {
                // Erro - Mostrar mensagem
                alert('⚠️ Houve um problema ao enviar seus dados. Por favor, tente novamente ou entre em contato via WhatsApp.');
                // Manter o redirecionamento para o WhatsApp mesmo em caso de erro no Sheets, para não perder o lead
                const whatsappUrl = 'https://api.whatsapp.com/send?phone=556792580509&text=me%20inscrevi%20para%20Mentoria%20Recursos%20na%20Pr%C3%A1tica%20e%20quero%20saber%20mais%20-%20Meu%20nome%20%C3%A9%20' + encodeURIComponent(dados.nomeCompleto) + '.';
                window.open(whatsappUrl, '_blank');
            }
            
            // Reabilitar botão
            submitButton.disabled = false;
            submitButton.textContent = textoOriginal;
        });
    }
});

// Máscara para telefone
document.addEventListener('DOMContentLoaded', function() {
    const telefoneInput = document.getElementById('telefone');
    
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function(e) {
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
});
