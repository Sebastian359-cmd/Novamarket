package com.example.Minimarket.Tablas;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "carrito")
public class Carrito {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // =========================
    // USUARIO
    // =========================

    @ManyToOne
    @JoinColumn(name = "usuario_id")
    private Usuario usuario;

    // =========================
    // PRODUCTO
    // =========================

    @ManyToOne
    @JoinColumn(name = "producto_id")
    private Producto producto;

    // =========================
    // CANTIDAD
    // =========================

    private int cantidad;

    // =========================
    // FECHA
    // =========================

    private LocalDateTime fecha_agregado;

    // =========================
    // CONSTRUCTOR
    // =========================

    public Carrito() {

        this.fecha_agregado =
                LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public Producto getProducto() {
        return producto;
    }

    public void setProducto(Producto producto) {
        this.producto = producto;
    }

    public int getCantidad() {
        return cantidad;
    }

    public void setCantidad(int cantidad) {
        this.cantidad = cantidad;
    }

    public LocalDateTime getFecha_agregado() {
        return fecha_agregado;
    }

    public void setFecha_agregado(
            LocalDateTime fecha_agregado) {

        this.fecha_agregado =
                fecha_agregado;
    }
}