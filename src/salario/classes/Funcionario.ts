export class Funcionario {
    private nome: string;
    private salario: number;
    private cargo: string;

    public constructor(nome: string, salario: number, cargo: string) {
        this.nome = nome;
        this.salario = salario;
        this.cargo = cargo;
    }

    public getNome(): string {
        return this.nome;
    }

    public getSalario(): number {
        return this.salario;
    }

    public getCargo(): string {
        return this.cargo;
    }
}