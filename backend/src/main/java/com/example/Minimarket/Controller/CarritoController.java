package com.example.Minimarket.Controller;

import com.example.Minimarket.Repository.CarritoRepository;
import com.example.Minimarket.Repository.ProductoRepository;
import com.example.Minimarket.Repository.UsuarioRepository;
import com.example.Minimarket.Tablas.Carrito;
import com.example.Minimarket.Tablas.Producto;
import com.example.Minimarket.Tablas.Usuario;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/carrito")
@CrossOrigin("*")
public class CarritoController {

    @Autowired
    private CarritoRepository carritoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private ProductoRepository productoRepository;

    // =========================
    // AGREGAR AL CARRITO
    // =========================

    @PostMapping("/agregar")
    public Carrito agregarProducto(
            @RequestBody Carrito datos){

        Usuario usuario =
            usuarioRepository.findById(
                datos.getUsuario().getId()
            ).get();

        Producto producto =
            productoRepository.findById(
                datos.getProducto().getId()
            ).get();

        Carrito carrito =
            new Carrito();

        carrito.setUsuario(usuario);

        carrito.setProducto(producto);

        carrito.setCantidad(
            datos.getCantidad()
        );

        return carritoRepository.save(carrito);
    }

    // =========================
    // OBTENER CARRITO
    // =========================

    @GetMapping("/{usuarioId}")
    public List<Carrito> obtenerCarrito(
            @PathVariable Long usuarioId){

        return carritoRepository
                .findByUsuarioId(usuarioId);
    }
}