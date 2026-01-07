// Google Apps Script para receber dados do formulário
// e salvar na planilha do Google Sheets
//
// INSTRUÇÕES DE CONFIGURAÇÃO:
// 1. Acesse: https://script.google.com
// 2. Crie um novo projeto
// 3. Cole este código
// 4. Clique em "Implantar" > "Nova implantação"
// 5. Escolha "Aplicativo da Web"
// 6. Configure:
//    - Executar como: Eu (seu email)
//    - Quem tem acesso: Qualquer pessoa
// 7. Copie a URL gerada
// 8. Cole a URL no arquivo form-integration.js (variável GOOGLE_SCRIPT_URL)

// ID da sua planilha (já configurado)
const SPREADSHEET_ID = '17IHvJG8PpDrryrygIgvnya_pd24fGOjVMIqmMe7eJQo';

// Nome da aba onde os dados serão salvos
const SHEET_NAME = 'Página1';

function doPost(e) {
  try {
    // Abrir a planilha
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME);
    
    // Se a aba não existir, criar
    if (!sheet) {
      const newSheet = ss.insertSheet(SHEET_NAME);
      // Adicionar cabeçalhos
      newSheet.appendRow(['Nome completo', 'Telefone', 'Email', 'Área de atuação', 'Maior dificuldade com recursos', 'Data/Hora', 'Origem']);
    }
    
    // Parsear os dados recebidos
    const dados = JSON.parse(e.postData.contents);
    
    // Preparar linha para inserir
    const novaLinha = [
      dados.nomeCompleto || '',
      dados.telefone || '',
      dados.email || '',
      dados.areaAtuacao || '',
      dados.maiorDificuldade || '',
      dados.dataHora || new Date().toLocaleString('pt-BR'),
      dados.origem || 'Landing Page'
    ];
    
    // Adicionar nova linha na planilha
    const activeSheet = ss.getSheetByName(SHEET_NAME);
    activeSheet.appendRow(novaLinha);
    
    // Retornar sucesso
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'success', 'row': novaLinha }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Retornar erro
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'error', 'error': error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Função para testar (opcional)
function testarInsercao() {
  const dadosTeste = {
    nomeCompleto: 'Teste da Silva',
    telefone: '(11) 99999-9999',
    email: 'teste@example.com',
    areaAtuacao: 'Cível',
    maiorDificuldade: 'Escolha do recurso adequado',
    dataHora: new Date().toLocaleString('pt-BR'),
    origem: 'Teste Manual'
  };
  
  const e = {
    postData: {
      contents: JSON.stringify(dadosTeste)
    }
  };
  
  const resultado = doPost(e);
  Logger.log(resultado.getContent());
}
