package com.example.minimarket1.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.example.minimarket1.Tablas.Promocion;

import java.util.List;
import java.util.Optional;

public interface PromocionRepository
        extends JpaRepository<Promocion, Long> {

    List<Promocion> findByActivaTrue();

    @Query("""
    SELECT p
    FROM Promocion p
    JOIN FETCH p.producto
    WHERE p.activa = true
    """)
    List<Promocion> findActivasConProducto();

    Optional<Promocion> findFirstByProductoIdAndActivaTrueOrderByIdDesc(Long productoId);

    long countByActivaTrue();
}