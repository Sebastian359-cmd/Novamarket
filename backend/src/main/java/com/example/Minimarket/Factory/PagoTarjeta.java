package com.example.Minimarket.Factory;

public class PagoTarjeta
implements MetodoPago {

    @Override
    public double pagar(double monto) {

        return monto * 1.05;
    }
}