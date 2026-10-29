package task01.exercicio05;

public class Casa extends Imovel {

    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(String endereco, double areaTotal,
                double valorBaseAluguel, double tamanhoQuintal,
                boolean possuiPiscina) {

        super(endereco, areaTotal, valorBaseAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao() {
        if (possuiPiscina) {
            return getValorBaseAluguel() * 1.10;
        }

        return getValorBaseAluguel();
    }
}
