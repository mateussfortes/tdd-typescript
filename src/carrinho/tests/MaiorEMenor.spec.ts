import { describe, expect, it } from "vitest";
import { MaiorEMenor } from "../classes/MaiorEMenor";
import { Carrinho } from "../classes/Carrinho";
import { Produto } from "../classes/Produto";

describe("MaiorEMenor", () => {
  it("deve instanciar a classe", () => {
    const maiorEMenor = new MaiorEMenor();
    expect(maiorEMenor).toBeInstanceOf(MaiorEMenor);
  });

  it("teste_apenas_um_produto_no_carrinho", () => {
    const carrinho = new Carrinho();
    carrinho.adiciona(new Produto("Playstation 5", 1000));
    const algoritmo = new MaiorEMenor();
    algoritmo.encontra(carrinho);
    expect(algoritmo.getMaior()).toStrictEqual(new Produto("Playstation 5", 1000));
    expect(algoritmo.getMenor()).toStrictEqual(new Produto("Playstation 5", 1000));
  });
});
