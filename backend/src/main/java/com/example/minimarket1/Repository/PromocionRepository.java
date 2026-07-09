package com.example.minimarket1.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.minimarket1.Tablas.Promocion;

import java.util.List;
import java.util.Optional;

public interface PromocionRepository
                extends JpaRepository<Promocion, Long> {

        List<Promocion> findByActivaTrue();

        Optional<Promocion> findFirstByProductoIdAndActivaTrueOrderByIdDesc(Long productoId);

        long countByActivaTrue();
}