package com.example.Minimarket.Controller;

import com.example.Minimarket.DTO.LoginRequest;
import com.example.Minimarket.Service.UsuarioService;
import com.example.Minimarket.Tablas.Usuario;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @GetMapping
    public List<Usuario> obtenerUsuarios() {

        return usuarioService.obtenerUsuarios();
    }

    @PostMapping("/login")
    public Usuario login(
            @RequestBody LoginRequest request) {
        return usuarioService.login(
                request.getCorreo(),
                request.getPassword());
    }

    @PostMapping("/registro")
    public Usuario registrar(@RequestBody Usuario usuario) {
        return usuarioService.registrar(usuario);
    }

}