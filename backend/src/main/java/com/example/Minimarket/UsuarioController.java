package com.example.Minimarket;

import com.example.Minimarket.Interfaces.UsuarioRepository;
import com.example.Minimarket.Tablas.Usuario;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class UsuarioController {
@Autowired
    private UsuarioRepository usuarioRepository;

    // =========================
    // REGISTRO
    // =========================

    @PostMapping("/register")
    public ResponseEntity<?> registrar(
            @RequestBody Usuario usuario){

        Optional<Usuario> existe =
                usuarioRepository.findByCorreo(
                        usuario.getCorreo());

        if(existe.isPresent()){

            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("El correo ya existe");
        }

        usuario.setRol("CLIENTE");

        Usuario nuevo =
                usuarioRepository.save(usuario);

        return ResponseEntity.ok(nuevo);
    }

    // =========================
    // LOGIN
    // =========================

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody Usuario datos){

        Optional<Usuario> usuario =
                usuarioRepository.findByCorreo(
                        datos.getCorreo());

        if(usuario.isPresent()){

            Usuario user = usuario.get();

            if(user.getPassword()
                    .equals(datos.getPassword())){

                return ResponseEntity.ok(user);
            }
        }

        return ResponseEntity
                .status(HttpStatus.UNAUTHORIZED)
                .body("Correo o contraseña incorrectos");
    }
}