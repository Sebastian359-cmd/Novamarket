package com.example.Minimarket.Repository;

import com.example.Minimarket.Tablas.Carrito;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CarritoRepository
        extends JpaRepository<Carrito, Long>{

    List<Carrito> findByUsuarioId(Long usuarioId);

    void deleteByUsuarioId(Long usuarioId);
}