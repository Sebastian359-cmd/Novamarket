package com.example.minimarket1.Factory;

public class PagoEfectivo
implements MetodoPago {

    @Override
    public double pagar(double monto) {

        return monto;
    }
}