package com.example.Minimarket;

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

    public Map<String, Object> procesarPago(

            @RequestBody PagoRequest request) {

        MetodoPago metodo =

                MetodoPagoFactory
                        .crearMetodo(
                                request.getMetodo());

        double totalFinal =

                metodo.pagar(
                        request.getTotal());

        Map<String, Object> respuesta = new HashMap<>();

        respuesta.put(
                "metodo",
                request.getMetodo());

        respuesta.put(
                "total",
                String.format("%.2f", totalFinal));

        return respuesta;
    }
}