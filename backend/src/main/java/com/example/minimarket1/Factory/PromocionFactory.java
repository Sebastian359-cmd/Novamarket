package com.example.minimarket1.Factory;

import com.example.minimarket1.Strategy.*;

public class PromocionFactory {

    public static PromocionStrategy crearPromocion(
            String tipo,
            double valor) {

        switch (tipo.toUpperCase()) {

            case "PORCENTAJE":

                return new PromocionPorcentaje(
                        valor);

            case "MONTO":

                return new PromocionMonto(
                        valor);

            case "DOSXUNO":

                return new PromocionDosPorUno();

            default:

                return null;
        }
    }
}