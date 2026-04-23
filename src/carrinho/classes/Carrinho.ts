class Carrinho {
  private produtos: object[] = [];

  adiciona(produto: object) {
    this.produtos.push(produto);
  }

  getProdutos() {
    return this.produtos;
  }
}

export { Carrinho };