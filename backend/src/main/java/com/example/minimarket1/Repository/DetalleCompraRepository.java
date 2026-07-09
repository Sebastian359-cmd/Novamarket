package com.example.minimarket1.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.example.minimarket1.Tablas.DetalleCompra;

import java.util.List;

public interface DetalleCompraRepository
                extends JpaRepository<DetalleCompra, Long> {

        @Query("""
                        SELECT
                        d.producto.nombre,
                        SUM(d.cantidad)
                        FROM DetalleCompra d
                        GROUP BY d.producto.nombre
                        ORDER BY SUM(d.cantidad) DESC
                        """)
        List<Object[]> topProductos();
        
        List<DetalleCompra> findByCompraId(Long compraId);
}