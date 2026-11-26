const db = require('../data/database');

function listarProdutos() {
    return db.prepare('SELECT * FROM products').all();
}

function buscarProdutoPorId(id) {
    return db.prepare('SELECT * FROM products WHERE id = ?').get(id);
}

function criarProduto(nome, preco) {
    const comando = db.prepare(
        'INSERT INTO products (nome, preco) VALUES (?, ?)'
    );

    const resultado = comando.run(nome, preco);

    return buscarProdutoPorId(resultado.lastInsertRowid);
}

function atualizarProduto(id, nome, preco) {
    const comando = db.prepare(
        'UPDATE products SET nome = ?, preco = ? WHERE id = ?'
    );

    comando.run(nome, preco, id);

    return buscarProdutoPorId(id);
}

function excluirProduto(id) {
    const comando = db.prepare(
        'DELETE FROM products WHERE id = ?'
    );

    const resultado = comando.run(id);

    return resultado.changes > 0;
}

module.exports = {
    listarProdutos,
    buscarProdutoPorId,
    criarProduto,
    atualizarProduto,
    excluirProduto
};