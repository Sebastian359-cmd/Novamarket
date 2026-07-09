/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.example.minimarket1.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.minimarket1.Repository.MarcaRepository;
import com.example.minimarket1.Tablas.Marca;

import java.util.List;

@RestController
public class MarcaController {

    private final MarcaRepository marcaRepository;

    public MarcaController(MarcaRepository marcaRepository) {
        this.marcaRepository = marcaRepository;
    }

    @GetMapping("/api/marcas")
    public List<Marca> obtenerTodasLasMarcas() {
        return marcaRepository.findAll();
    }

    @PostMapping("/api/marcas")
    public Marca guardarMarca(
            @RequestBody Marca marca) {
        return marcaRepository.save(marca);
    }
}
