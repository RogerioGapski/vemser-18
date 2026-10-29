package task01.exercicio04;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        //Escolhe o tipo de conta
        System.out.print("Tipo de conta: \n1. Corrente\n2. Poupança\n: ");
        int tipo = sc.nextInt();
        sc.nextLine();

        //Insere os dados da conta e do titular
        System.out.print("Titular: ");
        String titular = sc.nextLine();

        System.out.print("Número da conta: ");
        int numero = sc.nextInt();

        System.out.print("Saldo inicial: ");
        double saldo = sc.nextDouble();

        ContaBancaria conta;

        //Válida se tem cheque especial e define o valor
        if (tipo == 1) {
            System.out.print("Limite do cheque especial: ");
            conta = new ContaCorrente(titular, numero, saldo, sc.nextDouble());
        }

        else {
            conta = new ContaPoupanca(titular, numero, saldo);
        }

        int opcao;

        //Faz um do-while para operações na conta
        do {
            System.out.println("===================================");
            System.out.printf("Saldo R$ %.2f:%n", conta.getSaldo());
            System.out.println("1. Depositar\n2. Sacar\n3. Render (só poupança)\n0. Sair");
            opcao = sc.nextInt();

            if (opcao == 1) {
                System.out.print("Valor: ");
                conta.depositar(sc.nextDouble());
            }

            else if (opcao == 2) {
                System.out.print("Valor: ");
                conta.sacar(sc.nextDouble());
            }

            else if (opcao == 3) {
                if (tipo == 2) {
                    System.out.print("Taxa em %: ");

                    //Faz um casting para dar acesso ao metodo da classe poupança
                    ((ContaPoupanca) conta).renderRendimento(sc.nextDouble());
                }

                else {
                    System.out.println("Rendimento só existe na poupança.");
                }
            }
        } while (opcao != 0);

        //Printa o saldo final
        System.out.printf("Saldo final: R$ %.2f", conta.getSaldo());
        sc.close();
    }
}