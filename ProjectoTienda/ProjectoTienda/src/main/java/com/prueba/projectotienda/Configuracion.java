package com.prueba.projectotienda;

public class Configuracion {
    
    // Datos globales de la tienda
    private String nombreTienda;
    private String moneda;
    private String version;

    // Constructor vacío
    public Configuracion() {
    }

    // GET y SET de nombre tienda
    public String getNombreTienda() {
        return nombreTienda;
    }

    public void setNombreTienda(String nombreTienda) {
        this.nombreTienda = nombreTienda;
    }

    // GET y SET de moneda
    public String getMoneda() {
        return moneda;
    }

    public void setMoneda(String moneda) {
        this.moneda = moneda;
    }

    // GET y SET de versión
    public String getVersion() {
        return version;
    }

    public void setVersion(String version) {
        this.version = version;
    }
}