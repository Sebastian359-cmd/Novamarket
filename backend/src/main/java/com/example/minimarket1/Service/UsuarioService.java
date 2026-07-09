package com.example.minimarket1.Service;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.example.minimarket1.Repository.UsuarioRepository;
import com.example.minimarket1.Tablas.Usuario;

@Service
public class UsuarioService {

    private static final Logger logger = LoggerFactory.getLogger(UsuarioService.class);
    
    private final UsuarioRepository usuarioRepository;

    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public Usuario login(String correo, String password) {
        return usuarioRepository.findByCorreoAndPassword(correo, password);
    }

    public Usuario registrar(Usuario usuario) {

        Usuario existente = usuarioRepository.findByCorreo(usuario.getCorreo());

        if (existente != null) {
           logger.warn("Intento de registro con correo ya existente: {}", usuario.getCorreo());
        }

        usuario.setRol("USER");
        return usuarioRepository.save(usuario);
    }

    public List<Usuario> obtenerUsuarios() {

        return usuarioRepository.findAll();
    }

}