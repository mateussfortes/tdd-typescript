class CalculadoraDeSalario {
    public calculaSalario(funcionario: any): number {
        if(funcionario.cargo == 'PROGRAMADOR') {
            if(funcionario.salario > 3000) {
                return funcionario.salario * 0.80;
            }
            return funcionario.salario * 0.90;
        }
        return funcionario.salario * 0.85;
    }
}

export { CalculadoraDeSalario };
