package com.example.minimarket1.DTO;

public class PagoRequest {

    private String metodo;

    private double total;

    private String envio;

    public String getMetodo() {

        return metodo;
    }

    public void setMetodo(
            String metodo) {

        this.metodo = metodo;
    }

    public double getTotal() {

        return total;
    }

    public void setTotal(
            double total) {

        this.total = total;
    }

    public String getEnvio() {

        return envio;
    }

    public void setEnvio(
            String envio) {

        this.envio = envio;
    }
}