package task01.exercicio05;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        System.out.print("Quantidade de imóveis que será cadastrado: ");
        int quantidade = sc.nextInt();

        Imovel[] portfolio = new Imovel[quantidade];

        //Cadastro dos imóveis
        for (int i = 0; i < portfolio.length; i++) {
            System.out.println("================================================");
            System.out.print("1. Apartamento\n2. Casa\n: ");
            int tipo = sc.nextInt();
            sc.nextLine();
            System.out.println();

            System.out.print("Endereço: ");
            String endereco = sc.nextLine();

            System.out.print("Área total em m2: ");
            double area = sc.nextDouble();

            System.out.print("Aluguel base: ");
            double aluguel = sc.nextDouble();

            //Cria o objeto e preenche os dados como apartamento
            if (tipo == 1) {
                System.out.print("Andar: ");
                int andar = sc.nextInt();

                System.out.print("Condomínio: ");
                double condominio = sc.nextDouble();

                portfolio[i] = new Apartamento(endereco, area, aluguel, andar, condominio);
            }

            //Cria o objeto e preenche os dados como casa
            else {
                System.out.print("Tamanho do quintal: ");
                double quintal = sc.nextDouble();
                sc.nextLine();

                System.out.print("Possui piscina (s/n): ");
                String escolha = sc.nextLine();

                boolean piscina;

                //Valida se existe piscina
                if(escolha.equals("s")){
                    piscina = true;
                }

                else{
                    piscina = false;
                }

                portfolio[i] = new Casa(endereco, area, aluguel, quintal, piscina);
            }
        }

        //Printa os imóveis cadastrados e suas informações
        for (int i = 0; i < portfolio.length; i++) {
            System.out.print("================================================");
            System.out.println("\nEndereço: " + portfolio[i].getEndereco());
            System.out.println("Área em m2: " + portfolio[i].getAreaTotal() + "m2");
            System.out.printf("Aluguel total: R$ %.2f%n", portfolio[i].calcularValorTotalLocacao());
        }

        System.out.println("================================================");

        sc.close();
    }
}