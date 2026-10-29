package task01.exercicio01;

public class ProdutoFisico extends Produto{

    private double peso;
    private float taxaFrete;

    public ProdutoFisico() {
    }

    public ProdutoFisico(String nome, float precoBase, double peso) {
        super(nome, precoBase);
        this.peso = peso;
    }

    public double getPeso() {
        return peso;
    }

    public void setPeso(double peso) {
        this.peso = peso;
    }

    public float getTaxaFrete() {
        return taxaFrete;
    }

    @Override
    public float calcularPrecoFinal(){
        if(peso >= 100){
            this.taxaFrete = 20.00F;
            return (getPrecoBase() + this.taxaFrete);
        } else {
            return getPrecoBase();
        }
    }
}
