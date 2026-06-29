const carrinho = [];

const adicionarProduto = ( nome , preco ) => {
    carrinho.push({ nome, preco }); // adiciona um item ao carrinho
    console.log("Produto adicionado ao carrinho:", nome, "Preço:", preco);
};

const calcularTotal = () => {
    return carrinho.reduce((total, produto) => total + produto.preco, 0); // calcula o total do carrinho
};

const aplicarDesconto = (porcentagem) => {
    const total = calcularTotal ();
    const desconto = total * ( porcentagem /100 );
    return total - desconto;
};

const listarProdutos = () => {
    console.log("Produtos no carrinho:")
    carrinho.forEach((produto) => {
        console.log("Nome:", produto.nome, "Preço:", produto.preco);
    });
    console.log(`Total: R$ ${calcularTotal().toFixed(2)}`);
    console.log(`Total com desconto: R$ ${aplicarDesconto(10).toFixed(2)}`); // exemplo de desconto de 10%

};

adicionarProduto("Camisa", 50.00);
adicionarProduto("Calça", 80.00);
listarProdutos();

