package com.example.minimarket1.Strategy;

public class PromocionPorcentaje
        implements PromocionStrategy {

    private double porcentaje;

    public PromocionPorcentaje(
            double porcentaje) {

        this.porcentaje =
                porcentaje;
    }

    @Override
    public double aplicar(
            double precio,
            int cantidad) {

        double subtotal =
                precio * cantidad;

        return subtotal -
                (subtotal *
                 porcentaje / 100);
    }
}