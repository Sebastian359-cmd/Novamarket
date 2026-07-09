package com.example.minimarket1.Strategy;

public interface PromocionStrategy {

    double aplicar(
            double precio,
            int cantidad
    );
}