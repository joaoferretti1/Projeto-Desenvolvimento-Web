const produtoRepository = require('../repositories/produtoRepository');

function validarProduto(nome, preco) {
    if (typeof nome !== 'string' || nome.trim() === '') {
        throw new Error('O nome do produto não pode ser vazio.');
    }

    if (typeof preco !== 'number' || !Number.isFinite(preco)) {
        throw new Error('O preço deve ser um número válido.');
    }

    if (preco < 0) {
        throw new Error('O preço não pode ser negativo.');
    }
}

function listarProdutos() {
    return produtoRepository.listarProdutos();
}

function buscarProdutoPorId(id) {
    return produtoRepository.buscarProdutoPorId(id);
}

function criarProduto(nome, preco) {
    validarProduto(nome, preco);

    return produtoRepository.criarProduto(nome.trim(), preco);
}

function atualizarProduto(id, nome, preco) {
    validarProduto(nome, preco);

    const produto = produtoRepository.buscarProdutoPorId(id);

    if (!produto) {
        return null;
    }

    return produtoRepository.atualizarProduto(id, nome.trim(), preco);
}

function excluirProduto(id) {
    return produtoRepository.excluirProduto(id);
}

module.exports = {
    listarProdutos,
    buscarProdutoPorId,
    criarProduto,
    atualizarProduto,
    excluirProduto
};