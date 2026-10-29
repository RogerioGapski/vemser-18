package task01.exercicio01;

public class Produto {

    private String nome;
    private float precoBase;

    public Produto() {
    }

    public Produto(String nome, float precoBase) {
        this.nome = nome;
        this.precoBase = precoBase;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public float getPrecoBase() {
        return precoBase;
    }

    public float calcularPrecoFinal(){
        return this.precoBase;
    }
}
