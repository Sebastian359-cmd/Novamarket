package com.example.minimarket1.Decorator;

public class EnvioNormalDecorator
extends PedidoDecorator {

    public EnvioNormalDecorator(
            Pedido pedido){

        super(pedido);
    }

    @Override
    public double obtenerTotal(){

        return pedido.obtenerTotal() + 15;
    }
}