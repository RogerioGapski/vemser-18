package task01.exercicio03;

public class Guerreiro extends Personagem {

    private int armadura;

    public Guerreiro(String nome, int vida, int nivel, int armadura) {
        super(nome, vida, nivel);
        this.armadura = armadura;
    }

    public int getArmadura() {
        return armadura;
    }

    public void setArmadura(int armadura) {
        this.armadura = armadura;
    }

    //Dano reduzido pela armadura do guerreiro
    @Override
    public void receberDano(int dano) {
        int danoReduzido = dano - armadura;

        if (danoReduzido < 0) {
            danoReduzido = 0;
        }

        if (armadura > 0) {
            System.out.println(getNome() + " absorveu " + (dano - danoReduzido) + " de dano com a armadura.");
        }

        super.receberDano(danoReduzido);
    }

    //Ataque do guerreiro
    @Override
    public int atacar(Personagem alvo) {
        int dano = 15 + (getNivel() * 2);
        System.out.println(getNome() + " golpeia " + alvo.getNome() + " com a espada causando " + dano + " de dano.");
        alvo.receberDano(dano);
        return dano;
    }
}