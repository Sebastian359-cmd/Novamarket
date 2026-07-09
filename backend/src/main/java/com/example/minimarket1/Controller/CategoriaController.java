package com.example.minimarket1.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.minimarket1.Repository.CategoriaRepository;
import com.example.minimarket1.Tablas.Categoria;

import java.util.List;

@RestController

public class CategoriaController {

    private final CategoriaRepository categoriaRepository;

    public CategoriaController(CategoriaRepository categoriaRepository) {
        this.categoriaRepository = categoriaRepository;
    }

    @GetMapping("/api/categorias")
    public List<Categoria> obtenerTodasLasCategorias() {
        return categoriaRepository.findAll();
    }

    @PostMapping("/api/categorias")
    public Categoria crearCategoria(@RequestBody Categoria categoria) {

        return categoriaRepository.save(categoria);
    }
}