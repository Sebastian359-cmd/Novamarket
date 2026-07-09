package com.example.minimarket1.Controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.minimarket1.Repository.CarritoRepository;
import com.example.minimarket1.Repository.ProductoRepository;
import com.example.minimarket1.Repository.PromocionRepository;
import com.example.minimarket1.Repository.UsuarioRepository;
import com.example.minimarket1.Tablas.Carrito;
import com.example.minimarket1.Tablas.Producto;
import com.example.minimarket1.Tablas.Promocion;
import com.example.minimarket1.Tablas.Usuario;

import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.List;

@RestController
@RequestMapping("/api/carrito")
public class CarritoController {

        private final PromocionRepository promocionRepository;
        private final CarritoRepository carritoRepository;
        private final UsuarioRepository usuarioRepository;
        private final ProductoRepository productoRepository;

        public CarritoController(
                        PromocionRepository promocionRepository,
                        CarritoRepository carritoRepository,
                        UsuarioRepository usuarioRepository,
                        ProductoRepository productoRepository) {

                this.promocionRepository = promocionRepository;
                this.carritoRepository = carritoRepository;
                this.usuarioRepository = usuarioRepository;
                this.productoRepository = productoRepository;
        }

        private static final Logger logger = LoggerFactory.getLogger(CarritoController.class); // Único logger

        @PostMapping("/agregar")
        public ResponseEntity<Object> agregarProducto(@RequestBody Map<String, Object> payload) {
                try {

                        Integer cantidad = (Integer) payload.get("cantidad");

                        Object usuarioObj = payload.get("usuario");
                        Object productoObj = payload.get("producto");

                        if (!(usuarioObj instanceof Map<?, ?> usuarioMapRaw) ||
                                        !(productoObj instanceof Map<?, ?> productoMapRaw)) {

                                return ResponseEntity.badRequest()
                                                .body("Formato inválido.");
                        }

                        Long uId = Long.valueOf(
                                        usuarioMapRaw.get("id").toString());

                        Long pId = Long.valueOf(
                                        productoMapRaw.get("id").toString());

                        Usuario usuario = usuarioRepository.findById(uId).orElseThrow();
                        Producto producto = productoRepository.findById(pId).orElseThrow();

                        Carrito existente = carritoRepository.findByUsuario_IdAndProducto_Id(uId, pId);
                        if (existente != null) {
                                existente.setCantidad(existente.getCantidad() + cantidad);
                                return ResponseEntity.ok(carritoRepository.save(existente));
                        }

                        Carrito nuevo = new Carrito();
                        nuevo.setUsuario(usuario);
                        nuevo.setProducto(producto);
                        nuevo.setCantidad(cantidad);
                        return ResponseEntity.ok(carritoRepository.save(nuevo));

                } catch (Exception e) {
                        logger.error("Error al agregar producto: {}", e.getMessage(), e);
                        return ResponseEntity.badRequest().body("Error al procesar la solicitud.");
                }
        }

        @GetMapping("/{usuarioId}")
        public List<Carrito> obtenerCarrito(@PathVariable Long usuarioId) {

                try {

                        List<Carrito> carrito = carritoRepository.findByUsuario_IdOrderByIdAsc(usuarioId);

                        for (Carrito item : carrito) {

                                Producto producto = item.getProducto();

                                Promocion promo = promocionRepository
                                                .findFirstByProductoIdAndActivaTrueOrderByIdDesc(producto.getId())
                                                .orElse(null);

                                if (promo != null) {

                                        producto.setPromocion(promo);

                                        double precioFinal;

                                        switch (promo.getTipo()) {

                                                case "PORCENTAJE":
                                                        precioFinal = producto.getPrecio()
                                                                        - (producto.getPrecio() * promo.getValor()
                                                                                        / 100);
                                                        break;

                                                case "MONTO":
                                                        precioFinal = Math.max(0.01,
                                                                        producto.getPrecio() - promo.getValor());
                                                        break;

                                                case "DOSXUNO":
                                                        precioFinal = producto.getPrecio();
                                                        break;
                                                default:
                                                        precioFinal = producto.getPrecio();
                                                        break;
                                        }

                                        producto.setPrecioFinal(precioFinal);

                                } else {

                                        producto.setPrecioFinal(producto.getPrecio());
                                }
                        }

                        return carrito;

                } catch (Exception e) {

                        logger.error("Ocurrió un error inesperado al procesar la operación: {}", e.getMessage());
                }
                return List.of();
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