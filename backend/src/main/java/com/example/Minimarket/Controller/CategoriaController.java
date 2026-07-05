package com.example.Minimarket.Controller;

import com.example.Minimarket.Repository.CategoriaRepository;
import com.example.Minimarket.Tablas.Categoria;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping; 
import org.springframework.web.bind.annotation.RequestBody; 
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class CategoriaController {

    @Autowired
    private CategoriaRepository categoriaRepository;


    @GetMapping("/api/categorias")
    public List<Categoria> obtenerTodasLasCategorias() {
        return categoriaRepository.findAll(); 
    }


    @PostMapping("/api/categorias")
    public Categoria crearCategoria(@RequestBody Categoria categoria) {

        return categoriaRepository.save(categoria);
    }
}