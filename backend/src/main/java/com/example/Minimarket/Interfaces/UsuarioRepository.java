package com.example.Minimarket.Interfaces;

import com.example.Minimarket.Tablas.Usuario;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsuarioRepository
        extends JpaRepository<Usuario, Long>{

    Optional<Usuario> findByCorreo(String correo);
}