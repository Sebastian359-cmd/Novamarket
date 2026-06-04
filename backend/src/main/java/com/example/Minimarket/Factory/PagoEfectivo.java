package com.example.Minimarket.Factory;

public class PagoEfectivo
implements MetodoPago {

    @Override
    public double pagar(double monto) {

        return monto;
    }
}