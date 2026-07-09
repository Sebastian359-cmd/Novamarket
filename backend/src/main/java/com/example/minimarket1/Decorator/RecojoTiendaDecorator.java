package com.example.minimarket1.Decorator;

public class RecojoTiendaDecorator
extends PedidoDecorator {

    public RecojoTiendaDecorator(
            Pedido pedido){

        super(pedido);
    }

    @Override
    public double obtenerTotal(){

        return pedido.obtenerTotal();
    }
}