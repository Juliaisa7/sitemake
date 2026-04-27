const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/api/products', (req, res) => {
    const filePath = path.join(__dirname, 'data', 'products.json');
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            console.error('Erro ao ler arquivo de produtos:', err);
            return res.status(500).json({ error: 'Não foi possível carregar os produtos.' });
        }
        try {
            const products = JSON.parse(data);
            res.json(products);
        } catch (parseErr) {
            console.error('Erro ao parsear JSON de produtos:', parseErr);
            res.status(500).json({ error: 'Dados de produtos inválidos.' });
        }
    });
});

app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({ status: 'error', message: 'Preencha todos os campos.' });
    }
    return res.json({ status: 'success', message: 'Mensagem enviada com sucesso! Obrigada por entrar em contato.' });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
