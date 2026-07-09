package com.example.minimarket1.Factory;

public class MetodoPagoFactory {

    public static MetodoPago crearMetodo(
            String tipo){

        switch(tipo.toLowerCase()){

            case "yape":
                return new PagoYape();

            case "tarjeta":
                return new PagoTarjeta();

            case "efectivo":
                return new PagoEfectivo();

            default:
                throw new IllegalArgumentException(
                    "Método inválido"
                );
        }
    }
}