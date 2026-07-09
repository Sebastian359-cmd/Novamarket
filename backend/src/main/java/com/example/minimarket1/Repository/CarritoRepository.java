package com.example.minimarket1.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import org.springframework.data.repository.query.Param;

import org.springframework.transaction.annotation.Transactional;

import com.example.minimarket1.Tablas.Carrito;

public interface CarritoRepository extends JpaRepository<Carrito, Long> {

    List<Carrito> findByUsuario_IdOrderByIdAsc(Long usuarioId);

    Carrito findByUsuario_IdAndProducto_Id(
            Long usuarioId,
            Long productoId
    );

    @Transactional
    @Modifying
    @Query("DELETE FROM Carrito c WHERE c.usuario.id = :usuarioId")
    void deleteByUsuarioId(@Param("usuarioId") Long usuarioId);

}