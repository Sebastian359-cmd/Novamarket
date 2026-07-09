package com.example.minimarket1.Decorator;

public class PedidoBase
implements Pedido {

    private double total;

    public PedidoBase(double total){

        this.total = total;
    }

    @Override
    public double obtenerTotal(){

        return total;
    }
}