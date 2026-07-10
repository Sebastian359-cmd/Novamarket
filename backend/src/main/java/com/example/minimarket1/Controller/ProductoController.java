package com.example.minimarket1.Controller;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.minimarket1.DTO.ProductoResponse;
import com.example.minimarket1.Repository.ProductoRepository;
import com.example.minimarket1.Repository.PromocionRepository;
import com.example.minimarket1.Tablas.Producto;
import com.example.minimarket1.Tablas.Promocion;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
public class ProductoController {

    private final ProductoRepository productoRepository;
    private final PromocionRepository promocionRepository;

    public ProductoController(ProductoRepository productoRepository, PromocionRepository promocionRepository) {
        this.productoRepository = productoRepository;
        this.promocionRepository = promocionRepository;
    }

    @GetMapping("/api/productos")
    public List<ProductoResponse> obtenerTodosLosProductos() {

        long inicio = System.currentTimeMillis();

        List<Producto> productos = productoRepository.findAllWithMarcaAndCategoria();

        List<Promocion> promociones = promocionRepository.findActivasConProducto();

        Map<Long, Promocion> promocionesMap = promociones.stream()
                .filter(p -> p.getProducto() != null)
                .collect(Collectors.toMap(
                        p -> p.getProducto().getId(),
                        p -> p,
                        (promo1, promo2) -> promo1));

        List<ProductoResponse> resultado = productos.stream()
                .map(producto -> {
                    Double precioFinal = producto.getPrecio();
                    Promocion promo = promocionesMap.get(producto.getId());

                    if (promo != null) {
                        switch (promo.getTipo()) {
                            case "PORCENTAJE":
                                precioFinal = producto.getPrecio()
                                        - (producto.getPrecio() * promo.getValor() / 100);
                                break;

                            case "MONTO":
                                precioFinal = producto.getPrecio() - promo.getValor();
                                break;

                            case "DOSXUNO":
                                precioFinal = producto.getPrecio();
                                break;
                        }
                    }

                    return new ProductoResponse(producto, precioFinal, promo);
                })
                .toList();

        System.out.println(
                "Tiempo backend productos: "
                        + (System.currentTimeMillis() - inicio)
                        + " ms");

        return resultado;
    }

    @PostMapping("/api/productos")
    public Producto guardarProducto(@RequestBody Producto producto) {
        return productoRepository.save(producto);
    }

    @PutMapping("/api/productos/{id}")
    public Producto actualizarProducto(@PathVariable Long id, @RequestBody Producto producto) {
        producto.setId(id);
        return productoRepository.save(producto);
    }

    @DeleteMapping("/api/productos/{id}")
    public void eliminarProducto(@PathVariable Long id) {
        productoRepository.deleteById(id);
    }
}