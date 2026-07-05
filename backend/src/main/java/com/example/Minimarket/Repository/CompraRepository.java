package com.example.Minimarket.Repository;

import com.example.Minimarket.Tablas.Compra;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CompraRepository extends JpaRepository<Compra, Long> {

    long countByEstado(Integer estado);

    List<Compra> findByUsuarioIdOrderByFechaDesc(Long usuarioId);

}