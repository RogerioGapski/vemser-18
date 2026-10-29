package task01.exercicio01;

public class ProdutoDigital extends Produto {

    private int tamanhoArquivoMb;

    public ProdutoDigital() {
    }

    public ProdutoDigital(String nome, float precoBase, int tamanhoArquivoMb) {
        super(nome, precoBase);
        this.tamanhoArquivoMb = tamanhoArquivoMb;
    }

    public float getTamanhoArquivoMb() {
        return tamanhoArquivoMb;
    }

    public void setTamanhoArquivoMb(int tamanhoArquivoMb) {
        this.tamanhoArquivoMb = tamanhoArquivoMb;
    }

    @Override
    public float calcularPrecoFinal(){
        if(this.tamanhoArquivoMb > 1000) {
            return (getPrecoBase() + 10.00F);
        } else {
            return getPrecoBase();
        }
    }
}
