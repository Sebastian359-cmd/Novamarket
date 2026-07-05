package com.example.Minimarket.Controller;

import com.example.Minimarket.Repository.*;
import com.example.Minimarket.Tablas.*;
import com.example.Minimarket.Factory.MetodoPago;
import com.example.Minimarket.Factory.MetodoPagoFactory;
import com.example.Minimarket.Decorator.*;
import com.example.Minimarket.DTO.CompraRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map; // <-- ¡FALTABA ESTE IMPORT!
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/compras")
@CrossOrigin("*")
public class CompraController {

        @Autowired
        private CompraRepository compraRepository;

        @Autowired
        private DetalleCompraRepository detalleCompraRepository;

        @Autowired
        private CarritoRepository carritoRepository;

        @Autowired
        private UsuarioRepository usuarioRepository;

        @Autowired
        private ProductoRepository productoRepository;

        @Autowired
        private PromocionRepository promocionRepository; // <-- ¡FALTABA ESTA INYECCIÓN!

        @GetMapping
        public List<Compra> listarCompras() {
                return compraRepository.findAll();
        }

        @PostMapping("/finalizar")
        public Compra finalizarCompra(@RequestBody CompraRequest request) {

                Usuario usuario = usuarioRepository.findById(request.getUsuarioId()).get();

                List<Carrito> carrito = carritoRepository.findByUsuario_IdOrderByIdAsc(usuario.getId());

                double totalProductos = 0;
                List<Promocion> promociones = promocionRepository.findByActivaTrue();

                Map<Long, Promocion> promocionesMap = promociones.stream()
                                .filter(p -> p.getProducto() != null)
                                .collect(Collectors.toMap(
                                                p -> p.getProducto().getId(),
                                                p -> p,
                                                (p1, p2) -> p1));

                for (Carrito item : carrito) {
                        Producto producto = item.getProducto();
                        double precioFinal = producto.getPrecio();
                        Promocion promo = promocionesMap.get(producto.getId());

                        if (promo != null) {
                                switch (promo.getTipo()) {
                                        case "PORCENTAJE":
                                                precioFinal = producto.getPrecio()
                                                                - (producto.getPrecio() * promo.getValor() / 100);
                                                break;
                                        case "MONTO":
                                                precioFinal = producto.getPrecio() - promo.getValor();
                                                break;
                                        case "DOSXUNO":
                                                // 🌟 SOLUCIÓN DIRECTA: Calculamos el total del lote sin divisiones
                                                // peligrosas
                                                int cant = item.getCantidad();
                                                if (cant > 0) {
                                                        int pagados = (cant / 2) + (cant % 2);
                                                        totalProductos += pagados * producto.getPrecio();
                                                        // El precio unitario equivalente para guardar en el detalle del
                                                        // historial
                                                        precioFinal = (pagados * producto.getPrecio()) / (double) cant;
                                                } else {
                                                        precioFinal = producto.getPrecio();
                                                }
                                                break;
                                }
                        }

                        item.getProducto().setPrecio(precioFinal);

                        totalProductos += precioFinal * item.getCantidad();
                }

                Pedido pedido = new PedidoBase(totalProductos);

                switch (request.getEnvio()) {
                        case "normal":
                                pedido = new EnvioNormalDecorator(pedido);
                                break;
                        case "express":
                                pedido = new EnvioExpressDecorator(pedido);
                                break;
                        default:
                                pedido = new RecojoTiendaDecorator(pedido);
                }

                double totalConEnvio = pedido.obtenerTotal();

                MetodoPago metodo = MetodoPagoFactory.crearMetodo(request.getMetodo());

                double totalFinal = metodo.pagar(totalConEnvio);

                Compra compra = new Compra();
                compra.setUsuario(usuario);
                compra.setTotal(totalFinal);
                compra.setEstado(1); // PAGADO

                compra = compraRepository.save(compra);

                for (Carrito item : carrito) {
                        DetalleCompra detalle = new DetalleCompra();
                        detalle.setCompra(compra);
                        detalle.setProducto(item.getProducto());
                        detalle.setCantidad(item.getCantidad());

                        // Ahora sí guarda el precio rebajado real en el historial de la compra
                        detalle.setPrecio_unitario(item.getProducto().getPrecio());

                        detalleCompraRepository.save(detalle);

                        Producto producto = item.getProducto();
                        producto.setStock(producto.getStock() - item.getCantidad());
                        productoRepository.save(producto);
                }

                carritoRepository.deleteByUsuarioId(usuario.getId());

                return compra;
        }

        @PutMapping("/{id}/enviar")
        public Compra enviarCompra(@PathVariable Long id) {
                Compra compra = compraRepository.findById(id).orElseThrow();
                compra.setEstado(2);
                return compraRepository.save(compra);
        }

        @PutMapping("/{id}/recibir")
        public Compra recibirCompra(@PathVariable Long id) {
                Compra compra = compraRepository.findById(id).orElseThrow();
                compra.setEstado(3);
                return compraRepository.save(compra);
        }
}