package com.example.Minimarket.Tablas;

import jakarta.persistence.*;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "promociones")
public class Promocion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "producto_id")
    @JsonIgnore
    private Producto producto;

    private String nombre;

    private String tipo;

    private Double valor;

    private LocalDateTime fecha_inicio;

    private LocalDateTime fecha_fin;

    private Boolean activa;

    public Promocion() {

        this.activa = true;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Producto getProducto() {
        return producto;
    }

    public void setProducto(
            Producto producto) {

        this.producto = producto;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(
            String nombre) {

        this.nombre = nombre;
    }

    public String getTipo() {
        return tipo;
    }

    public void setTipo(
            String tipo) {

        this.tipo = tipo;
    }

    public Double getValor() {
        return valor;
    }

    public void setValor(
            Double valor) {

        this.valor = valor;
    }

    public LocalDateTime getFecha_inicio() {
        return fecha_inicio;
    }

    public void setFecha_inicio(
            LocalDateTime fecha_inicio) {

        this.fecha_inicio =
                fecha_inicio;
    }

    public LocalDateTime getFecha_fin() {
        return fecha_fin;
    }

    public void setFecha_fin(
            LocalDateTime fecha_fin) {

        this.fecha_fin =
                fecha_fin;
    }

    public Boolean getActiva() {
        return activa;
    }

    public void setActiva(
            Boolean activa) {

        this.activa = activa;
    }
}