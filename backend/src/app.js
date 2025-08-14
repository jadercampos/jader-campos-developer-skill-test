const express = require("express");
const cookieParser = require("cookie-parser"); 
const dotenv = require("dotenv");
dotenv.config();

const { handle404Error, handleGlobalError, } = require("./middlewares");
const { v1Routes } = require("./routes/v1");
const { cors } = require("./config");
const path = require("path");
const app = express();

app.use(cors)
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(cookieParser());

// Middleware de debug global - LOGS DETALHADOS
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const requestId = Math.random().toString(36).substr(2, 9);
  
  console.log(`\n🚀 [${timestamp}] [${requestId}] ===== NOVA REQUISIÇÃO =====`);
  console.log(`🌐 ${req.method} ${req.path}`);
  console.log(`🔗 URL completa: ${req.protocol}://${req.get('host')}${req.originalUrl}`);
  console.log(`👤 User-Agent: ${req.get('User-Agent')}`);
  console.log(`🍪 Cookies:`, req.cookies);
  
  if (req.body && Object.keys(req.body).length > 0) {
    console.log(`📦 Body:`, JSON.stringify(req.body, null, 2));
  }
  
  if (req.query && Object.keys(req.query).length > 0) {
    console.log(`🔍 Query Params:`, req.query);
  }
  
  if (req.params && Object.keys(req.params).length > 0) {
    console.log(`📍 Route Params:`, req.params);
  }
  
  console.log(`📋 Headers importantes:`, {
    'Content-Type': req.get('Content-Type'),
    'Authorization': req.get('Authorization') ? 'Presente' : 'Ausente',
    'X-CSRF-TOKEN': req.get('X-CSRF-TOKEN') ? 'Presente' : 'Ausente'
  });
  
  // Capturar quando a resposta termina
  res.on('finish', () => {
    const responseTimestamp = new Date().toISOString();
    console.log(`✅ [${responseTimestamp}] [${requestId}] ===== RESPOSTA ENVIADA =====`);
    console.log(`📊 Status: ${res.statusCode}`);
    console.log(`📏 Tamanho: ${res.get('Content-Length') || 'Desconhecido'}`);
    console.log(`[${responseTimestamp}] [${requestId}] ===== FIM DA RESPOSTA =====\n`);
  });
  
  next();
});

app.use("/api/v1", v1Routes);

// Middleware para capturar logs de resposta
app.use((req, res, next) => {
  const originalSend = res.send;
  const originalJson = res.json;
  
  res.send = function(data) {
    console.log(`📤 [${new Date().toISOString()}] Resposta enviada:`, data);
    return originalSend.call(this, data);
  };
  
  res.json = function(data) {
    console.log(`📤 [${new Date().toISOString()}] JSON enviado:`, JSON.stringify(data, null, 2));
    return originalJson.call(this, data);
  };
  
  next();
});

app.use(handle404Error);

// Middleware para capturar erros não tratados
app.use((error, req, res, next) => {
  console.error(`\n💥 [${new Date().toISOString()}] ===== ERRO NÃO TRATADO =====`);
  console.error(`🌐 ${req.method} ${req.path}`);
  console.error(`❌ Erro:`, error);
  console.error(`📋 Stack:`, error.stack);
  console.error(`[${new Date().toISOString()}] ===== FIM DO ERRO =====\n`);
  
  if (res.headersSent) {
    return next(error);
  }
  
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

app.use(handleGlobalError);

module.exports = { app };
