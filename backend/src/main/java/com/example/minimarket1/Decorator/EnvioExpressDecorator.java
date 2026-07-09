package com.example.minimarket1.Decorator;

public class EnvioExpressDecorator
extends PedidoDecorator {

    public EnvioExpressDecorator(
            Pedido pedido){

        super(pedido);
    }

    @Override
    public double obtenerTotal(){

        return pedido.obtenerTotal() + 30;
    }
}