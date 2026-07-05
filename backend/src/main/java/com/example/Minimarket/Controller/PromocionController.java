package com.example.Minimarket.Controller;

import com.example.Minimarket.DTO.PromocionRequest;
import com.example.Minimarket.Repository.ProductoRepository;
import com.example.Minimarket.Repository.PromocionRepository;
import com.example.Minimarket.Tablas.Producto;
import com.example.Minimarket.Tablas.Promocion;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/promociones")
@CrossOrigin("*")
public class PromocionController {

        @Autowired
        private PromocionRepository promocionRepository;

        @Autowired
        private ProductoRepository productoRepository;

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
                        throw new RuntimeException("El descuento no puede ser mayor al precio del producto");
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