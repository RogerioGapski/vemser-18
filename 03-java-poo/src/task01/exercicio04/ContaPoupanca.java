package task01.exercicio04;

public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, int numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    //Bloqueia o saque se o saldo for insuficiente
    @Override
    public void sacar(double valor) {
        if (valor > getSaldo()) {
            System.out.println("Saque negado: saldo insuficiente.");
        }

        else {
            super.sacar(valor);
        }
    }

    public void renderRendimento(double taxa) {
        if (taxa > 0) {
            depositar(getSaldo() * taxa / 100);
        }
    }
}