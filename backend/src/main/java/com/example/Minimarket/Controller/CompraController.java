package com.example.Minimarket.Controller;

import com.example.Minimarket.Repository.*;
import com.example.Minimarket.Tablas.*;
import com.example.Minimarket.Factory.MetodoPago;
import com.example.Minimarket.Factory.MetodoPagoFactory;
import com.example.Minimarket.Decorator.*;
import com.example.Minimarket.DTO.CompraRequest;
import com.example.Minimarket.DTO.DetalleCompraDTO;
import com.example.Minimarket.DTO.HistorialCompraDTO;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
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
        private PromocionRepository promocionRepository;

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

                        switch (promo.getTipo()) {

                                case "PORCENTAJE":
                                        totalProductos += (producto.getPrecio() -
                                                        producto.getPrecio() * promo.getValor() / 100)
                                                        * item.getCantidad();
                                        break;

                                case "MONTO":
                                        totalProductos += (producto.getPrecio() - promo.getValor())
                                                        * item.getCantidad();
                                        break;

                                case "DOSXUNO":
                                        int pagados = (item.getCantidad() / 2)
                                                        + (item.getCantidad() % 2);

                                        totalProductos += pagados * producto.getPrecio();
                                        break;

                                default:
                                        totalProductos += producto.getPrecio() * item.getCantidad();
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

        @GetMapping("/usuario/{usuarioId}")
        public List<HistorialCompraDTO> historialUsuario(
                        @PathVariable Long usuarioId) {

                List<Compra> compras = compraRepository.findByUsuarioIdOrderByFechaDesc(usuarioId);

                return compras.stream().map(compra -> {

                        HistorialCompraDTO dto = new HistorialCompraDTO();

                        dto.setId(compra.getId());
                        dto.setFecha(compra.getFecha());
                        dto.setEstado(compra.getEstado());
                        dto.setTotal(compra.getTotal());

                        List<DetalleCompraDTO> detalles = detalleCompraRepository.findByCompraId(compra.getId())
                                        .stream()
                                        .map(det -> {

                                                DetalleCompraDTO d = new DetalleCompraDTO();

                                                d.setProducto(det.getProducto().getNombre());
                                                d.setCantidad(det.getCantidad());
                                                d.setPrecioUnitario(det.getPrecio_unitario());
                                                d.setImagen(det.getProducto().getImageUrl());

                                                return d;

                                        }).toList();

                        dto.setDetalles(detalles);

                        return dto;

                }).toList();
        }
}