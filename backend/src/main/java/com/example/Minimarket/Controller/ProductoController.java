package com.example.Minimarket.Controller;

import com.example.Minimarket.Repository.ProductoRepository;
import com.example.Minimarket.Tablas.Producto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class ProductoController {

    // Conectamos la base de datos al controlador
    @Autowired
    private ProductoRepository productoRepository;

    // Método para enviar la lista a la página web
    @GetMapping("/api/productos")
    public List<Producto> obtenerTodosLosProductos() {
        return productoRepository.findAllWithMarcaAndCategoria();

    }

    @PostMapping("/api/productos")
    public Producto guardarProducto(
            @RequestBody Producto producto) {
        return productoRepository.save(producto);
    }

    @PutMapping("/api/productos/{id}")
    public Producto actualizarProducto(
            @PathVariable Long id,
            @RequestBody Producto producto) {

        producto.setId(id);

        return productoRepository.save(producto);
    }

    @DeleteMapping("/api/productos/{id}")
    public void eliminarProducto(
            @PathVariable Long id) {

        productoRepository.deleteById(id);
    }
}
