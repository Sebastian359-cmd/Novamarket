package com.example.Minimarket.DTO;

import com.example.Minimarket.Tablas.Producto;

public class ProductoResponse {

    private Long id;
    private String nombre;
    private Double precio;
    private Double precioFinal;
    private String imageUrl;
    private Integer stock;

    public ProductoResponse(
            Producto producto,
            Double precioFinal) {

        this.id = producto.getId();
        this.nombre = producto.getNombre();
        this.precio = producto.getPrecio();
        this.precioFinal = precioFinal;
        this.imageUrl = producto.getImageUrl();
        this.stock = producto.getStock();
    }

    public Long getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public Double getPrecio() {
        return precio;
    }

    public Double getPrecioFinal() {
        return precioFinal;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public Integer getStock() {
        return stock;
    }
}