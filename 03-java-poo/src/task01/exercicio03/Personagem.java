package task01.exercicio03;

public class Personagem {

    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public int getVida() {
        return vida;
    }

    public int getNivel() {
        return nivel;
    }

    public boolean estaVivo() {
        return vida > 0;
    }

    //Diminuição de vida e validação de vida válida
    public void receberDano(int dano) {
        if (dano > 0) {
            vida = vida - dano;
        }

        if (vida <= 0) {
            vida = 0;
            System.out.println(nome + " foi derrotado!");
        }
    }

    //Dano baseado no nível
    public int atacar(Personagem alvo) {
        int dano = 10 + (nivel * 2);
        System.out.println(nome + " ataca " + alvo.getNome() + " causando " + dano + " de dano.");
        alvo.receberDano(dano);
        return dano;
    }
}