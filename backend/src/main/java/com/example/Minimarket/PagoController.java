package com.example.Minimarket;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Minimarket.DTO.PagoRequest;
import com.example.Minimarket.Decorator.EnvioExpressDecorator;
import com.example.Minimarket.Decorator.EnvioNormalDecorator;
import com.example.Minimarket.Decorator.Pedido;
import com.example.Minimarket.Decorator.PedidoBase;
import com.example.Minimarket.Decorator.RecojoTiendaDecorator;
import com.example.Minimarket.Factory.MetodoPago;
import com.example.Minimarket.Factory.MetodoPagoFactory;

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

        pedido = switch (request.getEnvio()) {
            case "normal" -> new EnvioNormalDecorator(
                    pedido
            );
            case "express" -> new EnvioExpressDecorator(
                    pedido
            );
            default -> new RecojoTiendaDecorator(
                    pedido
            );
        };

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