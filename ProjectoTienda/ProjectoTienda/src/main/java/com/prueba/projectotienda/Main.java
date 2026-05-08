package com.prueba.projectotienda;

public class Main {

    public static void main(String[] args) {

        // Obtener única instancia
        ConfiguracionService tienda1 = ConfiguracionService.getInstancia();

        // Configurar datos globales
        tienda1.getConfiguracion().setNombreTienda("Tienda Virtual");
        tienda1.getConfiguracion().setMoneda("Soles");
        tienda1.getConfiguracion().setVersion("1.0");

        // Obtener misma instancia
        ConfiguracionService tienda2 = ConfiguracionService.getInstancia();

        // Mostrar datos
        System.out.println(tienda2.getConfiguracion().getNombreTienda());

        System.out.println(tienda2.getConfiguracion().getMoneda());

        System.out.println(tienda2.getConfiguracion().getVersion());

        System.out.println(tienda1 == tienda2);
    }
}