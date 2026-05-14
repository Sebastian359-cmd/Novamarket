package com.example.Minimarket;

import com.example.Minimarket.Interfaces.ProductoRepository;
import com.example.Minimarket.Tablas.Producto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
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
}
