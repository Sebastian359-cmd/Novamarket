package com.example.Minimarket.Repository;

import com.example.Minimarket.Tablas.DetalleCompra;

import org.springframework.data.jpa.repository.JpaRepository;

public interface DetalleCompraRepository
        extends JpaRepository<DetalleCompra, Long> {

}