import { describe, expect, it } from "vitest";
import { CalculadoraDeSalario } from "../classes/CalculadoraDeSalario";
import { Funcionario } from "../classes/Funcionario";


describe("CalculadoraDeSalario", () => {
  it("para_desenvolvedores_com_salario_abaixo_do_limite", () => {
    const calculadoraDeSalario = new CalculadoraDeSalario;
    
    const funcionario = new Funcionario(
      'Yuri',
      1500,
      'PROGRAMADOR'
    );

    const salario = calculadoraDeSalario.calculaSalario(funcionario);

    expect(salario).toBe(1500 * 0.9);
  });

  it("para_desenvolvedores_com_salario_acima_do_limite", () => {
    const calculadoraDeSalario = new CalculadoraDeSalario;
    
    const funcionario = new Funcionario(
      'Mateus',
      10000,
      'PROGRAMADOR'
    );

    const salario = calculadoraDeSalario.calculaSalario(funcionario);

    expect(salario).toBe(10000 * 0.8);
  });

  it("para_dbas_com_salario_abaixo_do_limite", () => {
    const calculadoraDeSalario = new CalculadoraDeSalario;
    
    const funcionario = new Funcionario(
      'Edu',
      1500,
      'DBA'
    );

    const salario = calculadoraDeSalario.calculaSalario(funcionario);

    expect(salario).toBe(1500 * 0.85);
  });
});
