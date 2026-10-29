package task01.exercicio03;

import java.util.Random;

public class Arqueiro extends Personagem {

    private int chanceCritico; //de 0 a 100
    private Random sorteio = new Random(); // Permite gerar um número inteiro aleatório

    public Arqueiro(String nome, int vida, int nivel, int chanceCritico) {
        super(nome, vida, nivel);
        this.chanceCritico = chanceCritico;
    }

    public int getChanceCritico() {
        return chanceCritico;
    }

    //Sorteia de 0 a 99 se for menor que a chance o dano é dobrado
    @Override
    public int atacar(Personagem alvo) {
        int dano = 12 + (getNivel() * 2);
        int numeroSorteado = sorteio.nextInt(100);

        if (numeroSorteado < chanceCritico) {
            dano = dano * 2;
            System.out.println(getNome() + " acerta um crítico em " + alvo.getNome()
                    + " causando " + dano + " de dano.");
        }

        else {
            System.out.println(getNome() + " atira uma flecha em " + alvo.getNome()
                    + " causando " + dano + " de dano.");
        }

        alvo.receberDano(dano);
        return dano;
    }
}