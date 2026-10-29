package task01.exercicio02;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        //Confirmação de quantidade de veículos que serão cadastrados
        int quantidade;
        System.out.print("Quantidade de veículos que serão cadastrados: ");
        quantidade = sc.nextInt();

        while (quantidade < 1) {
            System.out.print("Quantidade inválida, tente novamente: ");
            quantidade = sc.nextInt();
        }

        Veiculo[] frota = new Veiculo[quantidade];

        //Looping para cadastro de veículos
        for (int i = 0; i < frota.length; i++) {

            //Instanciação dos atributos padrões de veículos
            String marca;
            String modelo;
            int anoFabricacao;
            double precoBase;
            int escolha;

            //Escolha de tipo de veículo
            System.out.println("===================================");
            System.out.println("1. Carro\n2. Caminhão");
            System.out.println("===================================");

            escolha = sc.nextInt();

            //Validação se escolha é válida
            while (escolha > 2 || escolha < 1) {
                System.out.print("Escolha inválida, tente novamente: ");
                escolha = sc.nextInt();
            }

            sc.nextLine();

            //Bloco de montagem de especificações de carro
            if (escolha == 1) {
                int quantidadePortas;
                int opcaoAr;
                boolean temArCondicionado;

                System.out.println("===================================");

                System.out.print("Marca do carro: ");
                marca = sc.nextLine();

                System.out.print("Modelo do carro: ");
                modelo = sc.nextLine();

                System.out.print("Ano de fabricação: ");
                anoFabricacao = sc.nextInt();

                System.out.print("Preço base do carro: ");
                precoBase = sc.nextDouble();

                System.out.print("Quantidade de portas: ");
                quantidadePortas = sc.nextInt();

                System.out.print("Tem ar condicionado (1 - Sim, 2 - Não): ");
                opcaoAr = sc.nextInt();

                while (opcaoAr != 1 && opcaoAr != 2) {
                    System.out.print("Opção inválida, digite 1 para Sim ou 2 para Não: ");
                    opcaoAr = sc.nextInt();
                }

                if (opcaoAr == 1) {
                    temArCondicionado = true;
                } else {
                    temArCondicionado = false;
                }

                System.out.println("===================================");

                //Montagem do objeto veículo
                Veiculo carro = new Carro(
                        marca, modelo, anoFabricacao, precoBase, quantidadePortas, temArCondicionado);

                //Adição no array de veículos
                frota[i] = carro;
            }

            //Bloco de montagem de especificações de caminhão
            else {
                double capacidadeCargaToneladas;
                int quantidadeEixos;

                System.out.println("===================================");

                System.out.print("Marca do caminhão: ");
                marca = sc.nextLine();

                System.out.print("Modelo do caminhão: ");
                modelo = sc.nextLine();

                System.out.print("Ano de fabricação: ");
                anoFabricacao = sc.nextInt();

                System.out.print("Preço base do caminhão: ");
                precoBase = sc.nextDouble();

                System.out.print("Capacidade de carga em toneladas: ");
                capacidadeCargaToneladas = sc.nextDouble();

                System.out.print("Quantidade de eixos: ");
                quantidadeEixos = sc.nextInt();

                System.out.println("===================================");

                //Montagem do objeto caminhão
                Veiculo caminhao = new Caminhao(
                        marca, modelo, anoFabricacao, precoBase, capacidadeCargaToneladas, quantidadeEixos);

                //Adição no array de veículos
                frota[i] = caminhao;
            }
        }

        //Exibição dos veículos cadastrados
        for (int i = 0; i < frota.length; i++) {
            System.out.printf("Veículo %d:%n", i + 1);
            System.out.println("Marca: " + frota[i].getMarca());
            System.out.println("Modelo: " + frota[i].getModelo());
            System.out.println("Ano de fabricação: " + frota[i].getAnoFabricacao());
            System.out.printf("Preço base do veículo: R$ %.2f%n", frota[i].getPrecoBase());
            System.out.printf("Imposto do veículo: R$ %.2f%n", frota[i].calcularImposto());
            System.out.println("-----------------------------------");
        }

        System.out.println("===================================");
        sc.close();
    }
}