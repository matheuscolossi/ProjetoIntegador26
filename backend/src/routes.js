const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./database');

const router = express.Router();
const SECRET_KEY = 'fanaticos_super_secret'; 

function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'Token não fornecido' });

    const token = authHeader.split(' ')[1];
    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) return res.status(401).json({ error: 'Token inválido' });
        req.userId = decoded.id;
        next();
    });
}

// Rotas de Usuário
router.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    const hash = bcrypt.hashSync(password, 10);
    db.run(`INSERT INTO users (name, email, password) VALUES (?, ?, ?)`, [name, email, hash], function(err) {
        if (err) return res.status(400).json({ error: 'E-mail já cadastrado' });
        res.json({ message: 'Usuário criado com sucesso!' });
    });
});

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, user) => {
        if (!user || !bcrypt.compareSync(password, user.password)) return res.status(401).json({ error: 'Credenciais inválidas' });
        const token = jwt.sign({ id: user.id }, SECRET_KEY, { expiresIn: '1d' });
        res.json({ token, name: user.name });
    });
});

// Rotas de Catálogo
router.get('/search', (req, res) => {
    let { query, cat, limit } = req.query;
    let sql = `SELECT * FROM products WHERE 1=1`;
    let params = [];
    if (query) { sql += ` AND name LIKE ?`; params.push(`%${query}%`); }
    if (cat) { sql += ` AND category = ?`; params.push(cat); }
    if (limit) { sql += ` LIMIT ?`; params.push(parseInt(limit)); }

    db.all(sql, params, (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

router.get('/product/:id', (req, res) => {
    const { id } = req.params;
    db.get(`SELECT * FROM products WHERE id = ?`, [id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: 'Produto não encontrado' });
        res.json(row);
    });
});

// Rotas de Carrinho
router.get('/cart', authenticate, (req, res) => {
    db.all(`SELECT c.id as cart_id, p.*, c.size, c.custom_name, c.custom_number, c.qty FROM cart_items c JOIN products p ON c.product_id = p.id WHERE c.user_id = ?`, [req.userId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ items: rows });
    });
});

router.put('/cart/items', authenticate, (req, res) => {
    const { productId, qty, size, custom_name, custom_number } = req.body;
    db.get(`SELECT * FROM cart_items WHERE user_id = ? AND product_id = ? AND size = ? AND custom_name = ?`, [req.userId, productId, size, custom_name || ''], (err, item) => {
        if (item) {
            db.run(`UPDATE cart_items SET qty = qty + ? WHERE id = ?`, [qty, item.id], (err) => {
                if (err) return res.status(500).json({ error: err.message });
                res.json({ message: 'Quantidade atualizada' });
            });
        } else {
            db.run(`INSERT INTO cart_items (user_id, product_id, size, custom_name, custom_number, qty) VALUES (?, ?, ?, ?, ?, ?)`, [req.userId, productId, size, custom_name || '', custom_number || '', qty], (err) => {
                if (err) return res.status(500).json({ error: err.message });
                res.json({ message: 'Adicionado ao carrinho' });
            });
        }
    });
});

router.delete('/cart/items/:id', authenticate, (req, res) => {
    const { id } = req.params;
    db.run(`DELETE FROM cart_items WHERE id = ? AND user_id = ?`, [id, req.userId], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Removido' });
    });
});

// ==========================================
// ROTAS DO PAINEL ADMIN (AGORA COM 4 FOTOS)
// ==========================================
router.post('/products', authenticate, (req, res) => {
    const { name, price, category, image, image2, image3, image4, description } = req.body;
    db.run(`INSERT INTO products (name, price, category, image, image2, image3, image4, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [name, price, category, image, image2 || '', image3 || '', image4 || '', description], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Produto cadastrado' });
    });
});

router.put('/products/:id', authenticate, (req, res) => {
    const { id } = req.params;
    const { name, price, category, image, image2, image3, image4, description } = req.body;
    db.run(`UPDATE products SET name = ?, price = ?, category = ?, image = ?, image2 = ?, image3 = ?, image4 = ?, description = ? WHERE id = ?`,
        [name, price, category, image, image2 || '', image3 || '', image4 || '', description, id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Produto atualizado' });
    });
});

router.delete('/products/:id', authenticate, (req, res) => {
    const { id } = req.params;
    db.run(`DELETE FROM products WHERE id = ?`, [id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: 'Produto removido' });
    });
});

module.exports = router;