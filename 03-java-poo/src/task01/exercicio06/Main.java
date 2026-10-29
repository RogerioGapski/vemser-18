package task01.exercicio06;

import java.util.ArrayList;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        ArrayList<Ingresso> ingressos = new ArrayList<>();

        //Define a quantidade de ingressos a serem comprados
        System.out.print("Quantidade de ingressos: ");
        int quantidade = sc.nextInt();

        System.out.print("===========================================");

        //Looping para definir o tipo, atributos e valores dos ingressos
        for (int i = 0; i < quantidade; i++) {
            System.out.print("\n1. Ingresso VIP\n2. Ingresso meia\n: ");
            int tipo = sc.nextInt();
            sc.nextLine();

            System.out.print("Nome do evento: ");
            String evento = sc.nextLine();

            System.out.print("Preço base: ");
            double preco = sc.nextDouble();

            //Faz o preenchimento dos atributos do ingresso VIP
            if (tipo == 1) {
                System.out.print("Valor do camarote: ");
                double camarote = sc.nextDouble();
                boolean openBar;
                sc.nextLine();

                //Validação se possuí open bar
                System.out.print("Possui open bar (s/n): ");
                String escolha = sc.nextLine();

                if(escolha.equals("s")){
                    openBar = true;
                }

                else {
                    openBar = false;
                }

                ingressos.add(new IngressoVIP(evento, preco, camarote, openBar));
            }

            //Faz o preenchimento dos atributos do ingresso meia
            else {
                sc.nextLine();

                System.out.print("Documento comprobatório: ");
                String documento = sc.nextLine();

                System.out.print("Desconto em porcentagem: ");
                double desconto = sc.nextDouble();

                ingressos.add(new IngressoMeia(evento, preco, documento, desconto));
            }
        }

        System.out.print("===========================================");

        //Lista os ingressos e o preço final de cada um
        for (Ingresso ingresso : ingressos) {
            System.out.println("\nEvento: " + ingresso.getNomeEvento());
            System.out.printf("Preço final: R$ %.2f%n", ingresso.calcularPrecoFinal());
            System.out.print("-------------------------------------------");
        }

        sc.close();
    }
}