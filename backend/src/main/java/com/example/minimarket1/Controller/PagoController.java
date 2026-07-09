package com.example.minimarket1.Controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.minimarket1.DTO.PagoRequest;
import com.example.minimarket1.Decorator.EnvioExpressDecorator;
import com.example.minimarket1.Decorator.EnvioNormalDecorator;
import com.example.minimarket1.Decorator.Pedido;
import com.example.minimarket1.Decorator.PedidoBase;
import com.example.minimarket1.Decorator.RecojoTiendaDecorator;
import com.example.minimarket1.Factory.MetodoPago;
import com.example.minimarket1.Factory.MetodoPagoFactory;

@RestController
@RequestMapping("/api")

public class PagoController {

    @PostMapping("/pago")

    public Map<String,Object> procesarPago(

        @RequestBody PagoRequest request
    ){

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

        MetodoPago metodo =

            MetodoPagoFactory
            .crearMetodo(

                request.getMetodo()
            );

        double totalFinal =

            metodo.pagar(
                totalDecorado
            );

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