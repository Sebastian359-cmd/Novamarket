package com.example.Minimarket.Repository;

import com.example.Minimarket.Tablas.Carrito;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import org.springframework.data.repository.query.Param;

import org.springframework.transaction.annotation.Transactional;

public interface CarritoRepository
                extends JpaRepository<Carrito, Long> {

        List<Carrito> findByUsuarioIdOrderByIdAsc(
                        Long usuarioId);

        Carrito findByUsuarioIdAndProductoId(
                        Long usuarioId,
                        Long productoId);

        @Transactional
        @Modifying
        @Query("DELETE FROM Carrito c WHERE c.usuario.id = :usuarioId")
        void deleteByUsuarioId(
                        @Param("usuarioId") Long usuarioId);
}