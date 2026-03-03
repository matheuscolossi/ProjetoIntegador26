const jwt = require('jsonwebtoken');

// No mundo real, esta chave secreta estaria num ficheiro .env
const SECRET_KEY = 'fanaticos_super_secreto_2026';

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
        return res.status(401).json({ error: 'Acesso negado. Token não fornecido.' });
    }

    // O formato esperado é "Bearer token_aqui"
    const token = authHeader.split(' ')[1];

    try {
        // Valida o token e extrai os dados do utilizador (id)
        const decoded = jwt.verify(token, SECRET_KEY);
        req.userId = decoded.id; // Guarda o ID do utilizador no request para usarmos nas rotas
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Token inválido ou expirado.' });
    }
};

module.exports = { authMiddleware, SECRET_KEY };