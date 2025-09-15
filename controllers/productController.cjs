const Product = require('../models/Product.cjs');

// Listar todos os produtos
exports.getAll = async (req, res) => {
    const produtos = await Product.findAll();
    res.json(produtos);
};

// Buscar por EAN
exports.getByEan = async (req, res) => {
    const produto = await Product.findOne({ where: { ean: req.params.ean } });
    if (!produto) return res.status(404).json({ mensagem: 'Produto não encontrado' });
    res.json(produto);
};

// Criar produto
exports.create = async (req, res) => {
    try {
        const produto = await Product.create(req.body);
        res.status(201).json(produto);
    } catch (err) {
        res.status(400).json({ erro: err.message });
    }
};

// Atualizar (sem alterar EAN)
exports.update = async (req, res) => {
    const produto = await Product.findByPk(req.params.id);
    if (!produto) return res.status(404).json({ mensagem: 'Produto não encontrado' });

    if (req.body.ean && req.body.ean !== produto.ean) {
        return res.status(400).json({ erro: 'EAN não pode ser alterado' });
    }

    await produto.update(req.body);
    res.json(produto);
};

// Deletar
exports.delete = async (req, res) => {
    const produto = await Product.findByPk(req.params.id);
    if (!produto) return res.status(404).json({ mensagem: 'Produto não encontrado' });

    await produto.destroy();
    res.json({ mensagem: 'Produto deletado com sucesso' });
};