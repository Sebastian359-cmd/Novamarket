package com.example.Minimarket.Controller;

import com.example.Minimarket.DTO.PagoRequest;

import com.example.Minimarket.Factory.MetodoPago;
import com.example.Minimarket.Factory.MetodoPagoFactory;

import com.example.Minimarket.Decorator.*;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController

@RequestMapping("/api")

@CrossOrigin(origins = "*")

public class PagoController {

    @PostMapping("/pago")

    public Map<String,Object> procesarPago(

        @RequestBody PagoRequest request
    ){

        // =========================
        // DECORATOR
        // =========================

        Pedido pedido =

            new PedidoBase(
                request.getTotal()
            );

        switch(
            request.getEnvio()
        ){

            case "normal":

                pedido =

                    new EnvioNormalDecorator(
                        pedido
                    );

                break;

            case "express":

                pedido =

                    new EnvioExpressDecorator(
                        pedido
                    );

                break;

            default:

                pedido =

                    new RecojoTiendaDecorator(
                        pedido
                    );
        }

        double totalDecorado =

            pedido.obtenerTotal();

        // =========================
        // FACTORY
        // =========================

        MetodoPago metodo =

            MetodoPagoFactory
            .crearMetodo(

                request.getMetodo()
            );

        double totalFinal =

            metodo.pagar(
                totalDecorado
            );

        // =========================
        // RESPUESTA
        // =========================

        Map<String,Object> respuesta =

            new HashMap<>();

        respuesta.put(

            "metodo",

            request.getMetodo()
        );

        respuesta.put(

            "envio",

            request.getEnvio()
        );

        respuesta.put(

            "total",

            String.format(
                "%.2f",
                totalFinal
            )
        );

        return respuesta;
    }
}