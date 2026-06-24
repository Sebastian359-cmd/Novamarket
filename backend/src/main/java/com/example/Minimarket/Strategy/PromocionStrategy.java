package com.example.Minimarket.Strategy;

public interface PromocionStrategy {

    double aplicar(
            double precio,
            int cantidad
    );
}