package com.example.minimarket1.DTO;

import com.example.minimarket1.Tablas.Categoria;
import com.example.minimarket1.Tablas.Marca;
import com.example.minimarket1.Tablas.Producto;
import com.example.minimarket1.Tablas.Promocion;

public class ProductoResponse {

    private Long id;
    private String nombre;
    private Double precio;
    private Double precioFinal;
    private String imageUrl;
    private Integer stock;
    private Marca marca;
    private Categoria categoria;
    private Promocion promocion;

    public ProductoResponse(
            Producto producto,
            Double precioFinal,
            Promocion promocion) {

        this.id = producto.getId();
        this.nombre = producto.getNombre();
        this.precio = producto.getPrecio();
        this.precioFinal = precioFinal;
        this.imageUrl = producto.getImageUrl();
        this.stock = producto.getStock();
        this.marca = producto.getMarca();
        this.categoria = producto.getCategoria();
        this.promocion = promocion;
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

    public void setId(Long id) {
        this.id = id;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setPrecio(Double precio) {
        this.precio = precio;
    }

    public void setPrecioFinal(Double precioFinal) {
        this.precioFinal = precioFinal;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }

    public Marca getMarca() {
        return marca;
    }

    public void setMarca(Marca marca) {
        this.marca = marca;
    }

    public Categoria getCategoria() {
        return categoria;
    }

    public void setCategoria(Categoria categoria) {
        this.categoria = categoria;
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

    public Promocion getPromocion() {
        return promocion;
    }

    public void setPromocion(Promocion promocion) {
        this.promocion = promocion;
    }
}