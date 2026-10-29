package task01.exercicio03;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        Personagem[] jogadores = new Personagem[2];

        //Criação dos dois personagens
        for (int i = 0; i < 2; i++) {
            System.out.println("JOGADOR " + (i + 1));

            //Escolha da classe
            System.out.print("Classe: \n1. Guerreiro\n2. Mago\n3. Arqueiro\n: ");
            int classe = sc.nextInt();
            sc.nextLine();

            while(classe < 1 || classe > 3) {
                System.out.println("Escolha inválida, tente novamente.");
                classe = sc.nextInt();
                sc.nextLine();
            }

            System.out.println();

            //Preenchimento dos status do personagem
            System.out.print("Nome: ");
            String nome = sc.nextLine();

            System.out.print("Nível: ");
            int nivel = sc.nextInt();

            System.out.print("Vida: ");
            int vida = sc.nextInt();

            if (classe == 1) {
                System.out.print("Armadura: ");
                jogadores[i] = new Guerreiro(nome, vida, nivel, sc.nextInt());
            }

            else if (classe == 2) {
                System.out.print("Mana: ");
                jogadores[i] = new Mago(nome, vida, nivel, sc.nextInt());
            }

            else {
                System.out.print("Chance de crítico (0 a 100): ");
                jogadores[i] = new Arqueiro(nome, vida, nivel, sc.nextInt());
            }

            System.out.println();
        }

        //Os jogadores se atacam até alguém morrer
        int atual = 0;

        while (jogadores[0].estaVivo() && jogadores[1].estaVivo()) {
            Personagem atacante = jogadores[atual];
            Personagem alvo = jogadores[1 - atual];

            System.out.println("-----------------------------------");
            System.out.println(atacante.getNome() + " (vida " + atacante.getVida() + ") ataca "
                    + alvo.getNome() + " (vida " + alvo.getVida() + ")");

            atacante.atacar(alvo);
            atual = 1 - atual;
        }

        System.out.println("===================================");

        if (jogadores[0].estaVivo()) {
            System.out.println("Vencedor: " + jogadores[0].getNome());
        }

        else {
            System.out.println("Vencedor: " + jogadores[1].getNome());
        }

        sc.close();
    }
}