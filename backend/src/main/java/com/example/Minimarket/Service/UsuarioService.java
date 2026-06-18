package com.example.Minimarket.Service;
import com.example.Minimarket.Repository.UsuarioRepository;
import com.example.Minimarket.Tablas.Usuario;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    public Usuario login(
            String correo,
            String password
    ) {

        return usuarioRepository
                .findByCorreoAndPassword(
                        correo,
                        password
                );
    }
}