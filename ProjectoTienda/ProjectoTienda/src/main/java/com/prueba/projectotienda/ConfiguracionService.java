package com.prueba.projectotienda;

public class ConfiguracionService {

    // Única instancia
    private static ConfiguracionService instancia;

    // Configuración global
    private Configuracion configuracion;

    // Constructor privado
    private ConfiguracionService() {
        configuracion = new Configuracion();
    }

    // Método Singleton
    public static ConfiguracionService getInstancia() {

        if (instancia == null) {
            instancia = new ConfiguracionService();
        }

        return instancia;
    }

    // Obtener configuración
    public Configuracion getConfiguracion() {
        return configuracion;
    }
}