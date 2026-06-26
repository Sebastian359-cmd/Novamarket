/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.example.Minimarket.Controller;

import com.example.Minimarket.Repository.MarcaRepository;
import com.example.Minimarket.Tablas.Marca;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class MarcaController {

    @Autowired
    private MarcaRepository marcaRepository;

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
