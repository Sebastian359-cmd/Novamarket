package com.example.minimarket1.Controller;

import org.springframework.web.bind.annotation.*;

import com.example.minimarket1.DTO.LoginRequest;
import com.example.minimarket1.Service.UsuarioService;
import com.example.minimarket1.Tablas.Usuario;

import java.util.*;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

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