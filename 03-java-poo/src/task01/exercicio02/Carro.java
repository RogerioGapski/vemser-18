package task01.exercicio02;

public class Carro extends Veiculo{

    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro() {
    }

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public void setQuantidadePortas(int quantidadePortas) {
        this.quantidadePortas = quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    public void setTemArCondicionado(boolean temArCondicionado) {
        this.temArCondicionado = temArCondicionado;
    }

    @Override
    public double calcularImposto(){
        if(getQuantidadePortas() > 4 || temArCondicionado) {
            return 400.00;
        } else {
            return 150.00;
        }
    }
}
