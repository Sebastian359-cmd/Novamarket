package com.example.Minimarket.Strategy;

public class PromocionDosPorUno
        implements PromocionStrategy {

    @Override
    public double aplicar(
            double precio,
            int cantidad) {

        int unidadesPagadas =
                (cantidad / 2)
                + (cantidad % 2);

        return unidadesPagadas
                * precio;
    }
}