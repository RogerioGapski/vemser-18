package task01.exercicio03;

public class Mago extends Personagem {

    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    //Se tiver mana usa ataque especial
    @Override
    public int atacar(Personagem alvo) {
        int custoMana = 20;
        int dano;

        if (mana >= custoMana) {
            mana = mana - custoMana;
            dano = 25 + (getNivel() * 3);
            System.out.println(getNome() + " lança uma bola de fogo em " + alvo.getNome()
                    + " causando " + dano + " de dano. (Mana restante: " + mana + ")");
        }

        else {
            dano = 10 + (getNivel() * 2);
            System.out.println(getNome() + " está sem mana e ataca com o cajado em "
                    + alvo.getNome() + " causando " + dano + " de dano.");
        }

        alvo.receberDano(dano);
        return dano;
    }
}