/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Interface.java to edit this template
 */
package com.example.minimarket1.Repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.example.minimarket1.Tablas.Producto;

import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, Long> {

    @Query("""
        select p
        from Producto p
        join fetch p.marca
        join fetch p.categoria
        order by p.id asc
    """)
    List<Producto> findAllWithMarcaAndCategoria();


    @Query("""
        SELECT
            p.categoria.nombre,
            COUNT(p)
        FROM Producto p
        GROUP BY p.categoria.nombre
    """)
    List<Object[]> productosPorCategoria();

}
