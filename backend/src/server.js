const express = require('express');
const cors = require('cors');
const routes = require('./routes'); // Importando nossas rotas!

const app = express();
const PORT = process.env.PORT || 3000;

// A MÁGICA DA SEGURANÇA E DO TAMANHO DA FOTO ESTÃO AQUI:
app.use(cors()); // Permite o Front-end conversar com o Back-end
app.use(express.json({ limit: '50mb' })); // Permite fotos pesadas de até 50MB
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Usar as rotas
app.use('/', routes);

app.listen(PORT, () => {
    console.log(`🚀 Back-end rodando na porta ${PORT}`);
});