package com.example.Minimarket.Controller;

import com.example.Minimarket.Repository.*;
import com.example.Minimarket.Tablas.*;

import com.example.Minimarket.DTO.CompraRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/compras")
@CrossOrigin("*")
public class CompraController {

    @Autowired
    private CompraRepository compraRepository;

    @Autowired
    private DetalleCompraRepository detalleCompraRepository;

    @Autowired
    private CarritoRepository carritoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private ProductoRepository productoRepository;

    @PostMapping("/finalizar")
    public Compra finalizarCompra(
            @RequestBody CompraRequest request
    ) {

        Usuario usuario =
                usuarioRepository.findById(
                        request.getUsuarioId()
                ).get();

        List<Carrito> carrito =
                carritoRepository.findByUsuarioId(
                        usuario.getId()
                );

        double total = 0;

        for (Carrito item : carrito) {

            total +=
                    item.getProducto().getPrecio()
                            * item.getCantidad();
        }

        Compra compra = new Compra();

        compra.setUsuario(usuario);

        compra.setTotal(total);

        compra = compraRepository.save(compra);

        for (Carrito item : carrito) {

            DetalleCompra detalle =
                    new DetalleCompra();

            detalle.setCompra(compra);

            detalle.setProducto(
                    item.getProducto()
            );

            detalle.setCantidad(
                    item.getCantidad()
            );

            detalle.setPrecio_unitario(
                    item.getProducto().getPrecio()
            );

            detalleCompraRepository.save(
                    detalle
            );

            Producto producto =
                    item.getProducto();

            producto.setStock(
                    producto.getStock()
                            - item.getCantidad()
            );

            productoRepository.save(
                    producto
            );
        }

        carritoRepository.deleteByUsuarioId(
                usuario.getId()
        );

        return compra;
    }
}