package task01.exercicio01;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Locale.setDefault(Locale.US);
        Scanner sc = new Scanner(System.in);

        //Escolha do tipo do produto
        System.out.println("==========================");
        System.out.println("Escolha o tipo do produto:");
        System.out.printf("1. Produto digital\n2. Produto Fisico\n3. Produto Promocional\n");
        System.out.println("==========================");

        int escolha = sc.nextInt();

        //Validação de escolha válida
        while (escolha < 1 || escolha > 3) {
            System.out.println("Escolha inválida, tente novamente!");
            escolha = sc.nextInt();
        }

        //Bloco de código para montagem de especificações de produto digital
        if (escolha == 1) {
            System.out.print("Tamanho do arquivo em MB: ");
            int tamanhoMb = sc.nextInt();
            Produto produto = new ProdutoDigital("Livro digital do Star Wars", 30.00F, tamanhoMb);

            System.out.println("====================================================");
            System.out.println("Nome do produto: " + produto.getNome());
            System.out.printf("Preço base do produto: R$ %.2f%n", produto.getPrecoBase());
            System.out.printf("Tamanho em MB do produto: %dMB%n", tamanhoMb);
            System.out.printf("Preço final com a taxa de armazenamento: R$ %.2f%n", produto.calcularPrecoFinal());
            System.out.printf("====================================================");
        }

        //Bloco de código para montagem de especificações de produto fisico
        else if (escolha == 2) {
            System.out.print("Peso do produto em KG: ");
            double peso = sc.nextDouble();
            Produto produto = new ProdutoFisico("Geladeira", 500.00F, peso);

            System.out.println("====================================================");
            System.out.println("Nome do produto: " + produto.getNome());
            System.out.printf("Preço base do produto: R$ %.2f%n", produto.getPrecoBase());
            System.out.printf("Peso do produto em KG: %.2fKG%n", peso);
            System.out.printf("Preço final com o frete: R$ %.2f%n", produto.calcularPrecoFinal());
            System.out.printf("====================================================");
        }

        //Bloco de código para montagem de especificações de produto promocional
        else {
            System.out.print("Desconto do produto em %: ");
            byte descontoPorcentagem = sc.nextByte();
            Produto produto = new ProdutoPromocional("Fogão", 700.00F, descontoPorcentagem);

            System.out.println("====================================================");
            System.out.println("Nome do produto: " + produto.getNome());
            System.out.printf("Preço base do produto: R$ %.2f%n", produto.getPrecoBase());
            System.out.println("Desconto em porcentagem do produto: " + descontoPorcentagem + "%");
            System.out.printf("Preço final com o desconto: R$ %.2f%n", produto.calcularPrecoFinal());
            System.out.printf("====================================================");
        }

        sc.close();
    }
}
