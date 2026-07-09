package com.example.minimarket1.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.minimarket1.Tablas.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Usuario findByCorreo(String correo);

    Usuario findByCorreoAndPassword(
            String correo,
            String password
    );
}