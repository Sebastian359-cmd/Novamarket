package com.example.minimarket1.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.minimarket1.Tablas.Compra;

import java.util.List;

public interface CompraRepository extends JpaRepository<Compra, Long> {

    long countByEstado(Integer estado);

    List<Compra> findByUsuarioIdOrderByFechaDesc(Long usuarioId);

}