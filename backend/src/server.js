const { app } = require("./app.js");
const { env } = require("./config");

const PORT = env.PORT;

console.log(`🚀 Iniciando servidor na porta ${PORT}...`);
console.log(`🔧 NODE_ENV: ${process.env.NODE_ENV || 'development'}`);

const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Servidor rodando na porta ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`📝 Logs de requisições serão exibidos abaixo:`);
  console.log(`🔍 Para testar, faça uma requisição HTTP para o servidor`);
  console.log(`💡 Exemplo: curl http://localhost:${PORT}/api/v1/students`);
});

// Capturar erros não tratados do servidor
server.on('error', (error) => {
  console.error(`💥 [${new Date().toISOString()}] Erro no servidor:`, error);
});

// Capturar quando o servidor é fechado
process.on('SIGTERM', () => {
  console.log(`🛑 [${new Date().toISOString()}] Servidor sendo encerrado...`);
  server.close(() => {
    console.log(`✅ [${new Date().toISOString()}] Servidor encerrado com sucesso`);
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log(`🛑 [${new Date().toISOString()}] Servidor sendo interrompido...`);
  server.close(() => {
    console.log(`✅ [${new Date().toISOString()}] Servidor encerrado com sucesso`);
    process.exit(0);
  });
});
