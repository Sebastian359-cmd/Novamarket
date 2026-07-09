package com.example.minimarket1.DTO;

import java.time.LocalDateTime;
import java.util.List;

public class HistorialCompraDTO {

    private Long id;
    private Double total;
    private Integer estado;
    private LocalDateTime fecha;
    private List<DetalleCompraDTO> detalles;

    public HistorialCompraDTO(){
        //#region
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public Integer getEstado() {
        return estado;
    }

    public void setEstado(Integer estado) {
        this.estado = estado;
    }

    public LocalDateTime getFecha() {
        return fecha;
    }

    public void setFecha(LocalDateTime fecha) {
        this.fecha = fecha;
    }

    public List<DetalleCompraDTO> getDetalles() {
        return detalles;
    }

    public void setDetalles(List<DetalleCompraDTO> detalles) {
        this.detalles = detalles;
    }

}