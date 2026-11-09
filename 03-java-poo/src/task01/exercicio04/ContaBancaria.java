package task01.exercicio04;

public class ContaBancaria {

    private String titular;
    private int numeroConta;
    private double saldo;

    public ContaBancaria(String titular, int numeroConta, double saldo) {
        this.titular = titular;
        this.numeroConta = numeroConta;
        this.saldo = saldo;
    }

    public String getTitular() {
        return titular;
    }

    public int getNumeroConta() {
        return numeroConta;
    }

    public double getSaldo() {
        return saldo;
    }

    //Deposita um valor e aumenta o saldo na conta
    public void depositar(double valor) {
        if (valor > 0) {
            saldo = saldo + valor;
        }

        else {
            System.out.println("Valor de depósito inválido.");
        }
    }

    //Diminuí o saldo e "saca" o valor
    public void sacar(double valor) {
        if (valor > 0 && saldo > valor) {
            saldo = saldo - valor;
        }

        else {
            System.out.println("Valor de saque inválido.");
        }
    }
}