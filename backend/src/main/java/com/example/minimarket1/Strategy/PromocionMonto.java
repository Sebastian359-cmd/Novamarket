package com.example.minimarket1.Strategy;

public class PromocionMonto
        implements PromocionStrategy {

    private double monto;

    public PromocionMonto(
            double monto) {

        this.monto = monto;
    }

    @Override
    public double aplicar(
            double precio,
            int cantidad) {

        double subtotal =
                precio * cantidad;

        return subtotal - monto;
    }
}