package com.example.Minimarket.Service;

import java.util.List;
import com.example.Minimarket.Repository.UsuarioRepository;
import com.example.Minimarket.Tablas.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    public Usuario login(String correo, String password) {
        return usuarioRepository.findByCorreoAndPassword(correo, password);
    }

    public Usuario registrar(Usuario usuario) {

        Usuario existente = usuarioRepository.findByCorreo(usuario.getCorreo());

        if (existente != null) {
            throw new RuntimeException("El correo ya está registrado");
        }

        usuario.setRol("USER");
        return usuarioRepository.save(usuario);
    }

    public List<Usuario> obtenerUsuarios() {

        return usuarioRepository.findAll();
    }

}