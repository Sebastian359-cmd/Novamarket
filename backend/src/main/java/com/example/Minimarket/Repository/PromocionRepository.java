package com.example.Minimarket.Repository;

import com.example.Minimarket.Tablas.Promocion;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PromocionRepository
        extends JpaRepository<Promocion, Long> {

    List<Promocion> findByActivaTrue();

    Promocion findByProductoIdAndActivaTrue(
            Long productoId
    );
}