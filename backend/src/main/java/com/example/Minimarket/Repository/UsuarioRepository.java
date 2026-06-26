package com.example.Minimarket.Repository;

import com.example.Minimarket.Tablas.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Usuario findByCorreo(String correo);

    Usuario findByCorreoAndPassword(
            String correo,
            String password
    );
}