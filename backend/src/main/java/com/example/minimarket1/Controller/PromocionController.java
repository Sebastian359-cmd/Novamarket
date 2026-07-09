package com.example.minimarket1.Controller;

import org.springframework.web.bind.annotation.*;

import com.example.minimarket1.DTO.PromocionRequest;
import com.example.minimarket1.Repository.ProductoRepository;
import com.example.minimarket1.Repository.PromocionRepository;
import com.example.minimarket1.Tablas.Producto;
import com.example.minimarket1.Tablas.Promocion;

import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@RestController
@RequestMapping("/api/promociones")
public class PromocionController {

        private final PromocionRepository promocionRepository;
        private final ProductoRepository productoRepository;

        public PromocionController(PromocionRepository promocionRepository, ProductoRepository productoRepository) {
                this.promocionRepository = promocionRepository;
                this.productoRepository = productoRepository;
        }

         private static final Logger logger = LoggerFactory.getLogger(PromocionController.class); // Único logger

        @GetMapping
        public List<Promocion> listarPromociones() {

                return promocionRepository.findAll();
        }

        @PostMapping
        public Promocion crearPromocion(
                        @RequestBody PromocionRequest request) {

                Producto producto = productoRepository.findById(
                                request.getProductoId()).orElseThrow();

                if (request.getTipo().equals("MONTO") && request.getValor() >= producto.getPrecio()) {
                        logger.error("Ocurrió un error inesperado al procesar la operación: {}", "El descuento no puede ser mayor al precio del producto");
                }

                Promocion promocion = new Promocion();

                promocion.setProducto(
                                producto);

                promocion.setNombre(
                                request.getNombre());

                promocion.setTipo(
                                request.getTipo());

                promocion.setValor(
                                request.getValor());

                return promocionRepository.save(
                                promocion);
        }

        @DeleteMapping("/{id}")
        public void eliminarPromocion(
                        @PathVariable Long id) {

                promocionRepository.deleteById(id);
        }

        @PutMapping("/{id}/activar")
        public Promocion activarPromocion(
                        @PathVariable Long id) {

                Promocion promocion = promocionRepository.findById(id)
                                .orElseThrow();

                promocion.setActiva(true);

                return promocionRepository.save(promocion);
        }

        @PutMapping("/{id}/desactivar")
        public Promocion desactivarPromocion(
                        @PathVariable Long id) {

                Promocion promocion = promocionRepository.findById(id)
                                .orElseThrow();

                promocion.setActiva(false);

                return promocionRepository.save(promocion);
        }

        @GetMapping("/activas")
        public List<Promocion> promocionesActivas() {

                return promocionRepository.findByActivaTrue();
        }

}