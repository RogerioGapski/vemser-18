package task01.exercicio02;

public class Caminhao extends Veiculo{

    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao() {
    }

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public void setCapacidadeCargaToneladas(double capacidadeCargaToneladas) {
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    public void setQuantidadeEixos(int quantidadeEixos) {
        this.quantidadeEixos = quantidadeEixos;
    }

    @Override
    public double calcularImposto(){
        if(getCapacidadeCargaToneladas() > 100 || getQuantidadeEixos() > 3) {
            return 900.00;
        } else {
            return 400.00;
        }
    }
}
