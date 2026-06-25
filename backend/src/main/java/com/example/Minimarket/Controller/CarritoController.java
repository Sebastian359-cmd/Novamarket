package com.example.Minimarket.Controller;

import com.example.Minimarket.Repository.CarritoRepository;
import com.example.Minimarket.Repository.ProductoRepository;
import com.example.Minimarket.Repository.UsuarioRepository;
import com.example.Minimarket.Tablas.Carrito;
import com.example.Minimarket.Tablas.Producto;
import com.example.Minimarket.Tablas.Promocion;
import com.example.Minimarket.Tablas.Usuario;
import com.example.Minimarket.Repository.PromocionRepository;
import com.example.Minimarket.Tablas.Promocion;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/carrito")
@CrossOrigin("*")
public class CarritoController {

        @Autowired
        private PromocionRepository promocionRepository;

        @Autowired
        private CarritoRepository carritoRepository;

        @Autowired
        private UsuarioRepository usuarioRepository;

        @Autowired
        private ProductoRepository productoRepository;

        @PostMapping("/agregar")
        public Carrito agregarProducto(@RequestBody Carrito datos) {

                Usuario usuario = usuarioRepository.findById(
                                datos.getUsuario().getId()).get();

                Producto producto = productoRepository.findById(
                                datos.getProducto().getId()).get();

                Carrito existente = carritoRepository.findByUsuarioIdAndProductoId(
                                usuario.getId(),
                                producto.getId());

                if (existente != null) {
                        existente.setCantidad(
                                        existente.getCantidad() + datos.getCantidad());
                        return carritoRepository.save(existente);
                }

                Carrito carrito = new Carrito();
                carrito.setUsuario(usuario);
                carrito.setProducto(producto);
                carrito.setCantidad(datos.getCantidad());

                return carritoRepository.save(carrito);
        }

        @GetMapping("/{usuarioId}")
        public List<Carrito> obtenerCarrito(
                        @PathVariable Long usuarioId) {

                List<Carrito> carrito = carritoRepository
                                .findByUsuarioIdOrderByIdAsc(
                                                usuarioId);

                for (Carrito item : carrito) {

                        Producto producto = item.getProducto();

                        Promocion promo = promocionRepository
                                        .findByProductoIdAndActivaTrue(
                                                        producto.getId());

                        if (promo != null) {

                                double precioFinal = producto.getPrecio();

                                switch (promo.getTipo()) {

                                        case "PORCENTAJE":

                                                precioFinal = producto.getPrecio()
                                                                -
                                                                (producto.getPrecio()
                                                                                * promo.getValor()/ 100);

                                                break;

                                        case "MONTO":

                                                precioFinal = Math.max(
                                                                0.01,
                                                                producto.getPrecio() - promo.getValor());

                                                break;

                                        case "DOSXUNO":

                                                precioFinal = producto.getPrecio();

                                                break;
                                }

                                producto.setPrecioFinal(
                                                precioFinal);
                        } else {

                                producto.setPrecioFinal(
                                                producto.getPrecio());
                        }
                }

                return carrito;
        }

        @PutMapping("/{id}")
        public Carrito actualizarCantidad(
                        @PathVariable Long id,
                        @RequestBody Carrito datos) {

                Carrito carrito = carritoRepository.findById(id)
                                .orElseThrow();

                carrito.setCantidad(
                                datos.getCantidad());

                return carritoRepository.save(
                                carrito);
        }

        @DeleteMapping("/{id}")
        public void eliminarProducto(
                        @PathVariable Long id) {

                carritoRepository.deleteById(id);
        }
}