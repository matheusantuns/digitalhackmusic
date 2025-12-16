// server.js - Coloque isso em um arquivo e execute: node server.js
const http = require('http');

// Array para guardar os leads
const leads = [];

// Criar servidor MESMO SIMPLES
const server = http.createServer((req, res) => {
  // Permitir qualquer origem
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`
      <html>
        <body style="background: black; color: white; padding: 40px;">
          <h1>🎵 Digital Hack Music Backend</h1>
          <p>Online! Leads: ${leads.length}</p>
          <p>Use: POST /salvar-lead</p>
        </body>
      </html>
    `);
    return;
  }
  
  if (req.method === 'POST' && req.url === '/salvar-lead') {
    let body = '';
    
    req.on('data', chunk => {
      body += chunk.toString();
    });
    
    req.on('end', () => {
      try {
        const dados = JSON.parse(body);
        const telefone = dados.telefone || '';
        
        if (!telefone) {
          res.writeHead(400);
          res.end(JSON.stringify({ erro: 'Precisa do telefone' }));
          return;
        }
        
        const lead = {
          id: Date.now(),
          nome: dados.nome || 'Sem nome',
          telefone: telefone.replace(/\D/g, ''),
          data: new Date().toLocaleString('pt-BR'),
          whatsapp: `https://wa.me/55${telefone.replace(/\D/g, '')}`
        };
        
        leads.push(lead);
        console.log('✅ Lead salvo:', lead);
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          ok: true,
          whatsapp: lead.whatsapp,
          mensagem: 'Salvo!'
        }));
        
      } catch (erro) {
        res.writeHead(500);
        res.end(JSON.stringify({ erro: 'Deu ruim' }));
      }
    });
    
    return;
  }
  
  if (req.method === 'GET' && req.url === '/leads') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      total: leads.length,
      leads: leads
    }));
    return;
  }
  
  res.writeHead(404);
  res.end('Não achei');
});

// Rodar na porta 3001
server.listen(3001, () => {
  console.log(`
  ╔══════════════════════════════════╗
  ║   🎵 DIGITAL HACK MUSIC 🎵       ║
  ║   BACKEND RODANDO!               ║
  ║   http://localhost:3000          ║
  ║   POST /salvar-lead              ║
  ╚══════════════════════════════════╝
  `);
});