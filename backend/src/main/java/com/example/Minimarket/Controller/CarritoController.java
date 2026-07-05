package com.example.Minimarket.Controller;

import com.example.Minimarket.Repository.CarritoRepository;
import com.example.Minimarket.Repository.ProductoRepository;
import com.example.Minimarket.Repository.UsuarioRepository;
import com.example.Minimarket.Tablas.Carrito;
import com.example.Minimarket.Tablas.Producto;
import com.example.Minimarket.Tablas.Promocion;
import com.example.Minimarket.Tablas.Usuario;
import com.example.Minimarket.Repository.PromocionRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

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
        public ResponseEntity<?> agregarProducto(@RequestBody Map<String, Object> payload) {
                try {
                        // Obtenemos los IDs del mapa (más seguro que confiar en objetos anidados)
                        Map<String, Object> usuarioMap = (Map<String, Object>) payload.get("usuario");
                        Map<String, Object> productoMap = (Map<String, Object>) payload.get("producto");
                        Integer cantidad = (Integer) payload.get("cantidad");

                        Long uId = Long.valueOf(usuarioMap.get("id").toString());
                        Long pId = Long.valueOf(productoMap.get("id").toString());

                        // Buscamos
                        Usuario usuario = usuarioRepository.findById(uId).orElseThrow();
                        Producto producto = productoRepository.findById(pId).orElseThrow();

                        // Lógica de existencia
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
                        System.out.println("ERROR CRÍTICO: " + e.getMessage());
                        return ResponseEntity.badRequest().body("Error en el formato de datos: " + e.getMessage());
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

                                        double precioFinal = producto.getPrecio();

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
                                        }

                                        producto.setPrecioFinal(precioFinal);

                                } else {

                                        producto.setPrecioFinal(producto.getPrecio());
                                }
                        }

                        return carrito;

                } catch (Exception e) {

                        e.printStackTrace();

                        throw e;

                }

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