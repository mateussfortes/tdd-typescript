import { Carrinho } from "./Carrinho";

export class MaiorEMenor {
    private maior: object;
    private menor: object;

    constructor() {
        this.maior = null;
        this.menor = null;
    }    

    encontra(carrinho: Carrinho) {
        for (const produto of carrinho.getProdutos()) {
            if (this.maior === null || produto.getValor() > this.maior.getValor()) {
                this.maior = produto;
            }
            if (this.menor === null || produto.getValor() < this.menor.getValor()) {
                this.menor = produto;
            }
        }
    }

    getMaior() {
        return this.maior;
    }

    getMenor() {
        return this.menor;
    }
}
