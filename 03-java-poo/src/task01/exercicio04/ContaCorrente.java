package task01.exercicio04;

public class ContaCorrente extends ContaBancaria {

    private double limite;

    public ContaCorrente(String titular, int numeroConta, double saldo, double limite) {
        super(titular, numeroConta, saldo);
        this.limite = limite;
    }

    //Permite usar o cheque especial até o limite
    @Override
    public void sacar(double valor) {
        if (valor > getSaldo() + limite) {
            System.out.println("Saque negado por limite do cheque especial.");
        }

        else {
            if (valor > getSaldo()) {
                System.out.println("Usando cheque especial.");
            }

            super.sacar(valor);
        }
    }
}