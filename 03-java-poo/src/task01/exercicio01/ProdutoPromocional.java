package task01.exercicio01;

public class ProdutoPromocional extends Produto{

    private byte descontoPercentual;

    public ProdutoPromocional() {
    }

    public ProdutoPromocional(String nome, float precoBase, byte descontoPercentual) {
        super(nome, precoBase);
        this.descontoPercentual = descontoPercentual;
    }

    public byte getDescontoPercentual() {
        return descontoPercentual;
    }

    @Override
    public float calcularPrecoFinal(){
        float desconto = getPrecoBase() * (getDescontoPercentual() / 100F);
        return (getPrecoBase() - desconto);
    }
}
