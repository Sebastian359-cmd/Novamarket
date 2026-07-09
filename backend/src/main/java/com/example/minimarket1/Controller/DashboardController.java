package com.example.minimarket1.Controller;

import org.springframework.web.bind.annotation.*;

import com.example.minimarket1.Repository.CompraRepository;
import com.example.minimarket1.Repository.DetalleCompraRepository;
import com.example.minimarket1.Repository.ProductoRepository;
import com.example.minimarket1.Repository.PromocionRepository;
import com.example.minimarket1.Repository.UsuarioRepository;

import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

        private final ProductoRepository productoRepository;
        private final UsuarioRepository usuarioRepository;
        private final CompraRepository compraRepository;
        private final PromocionRepository promocionRepository;
        private final DetalleCompraRepository detalleCompraRepository;

        public DashboardController(
                        ProductoRepository productoRepository,
                        UsuarioRepository usuarioRepository,
                        CompraRepository compraRepository,
                        PromocionRepository promocionRepository,
                        DetalleCompraRepository detalleCompraRepository) {

                this.productoRepository = productoRepository;
                this.usuarioRepository = usuarioRepository;
                this.compraRepository = compraRepository;
                this.promocionRepository = promocionRepository;
                this.detalleCompraRepository = detalleCompraRepository;
        }

        @GetMapping("/resumen")
        public Map<String, Object> resumen() {

                Map<String, Object> datos = new HashMap<>();

                datos.put(
                                "productos",
                                productoRepository.count());

                datos.put(
                                "usuarios",
                                usuarioRepository.count());

                datos.put(
                                "compras",
                                compraRepository.count());

                datos.put(
                                "promociones",
                                promocionRepository.count());

                return datos;
        }

        @GetMapping("/estados")
        public List<Map<String, Object>> estados() {

                List<Map<String, Object>> lista = new ArrayList<>();

                long pagadas = compraRepository.countByEstado(1);

                long enviadas = compraRepository.countByEstado(2);

                long recibidas = compraRepository.countByEstado(3);

                lista.add(Map.of(
                                "estado", "Pagado",
                                "cantidad", pagadas));

                lista.add(Map.of(
                                "estado", "Enviado",
                                "cantidad", enviadas));

                lista.add(Map.of(
                                "estado", "Recibido",
                                "cantidad", recibidas));

                return lista;
        }

        @GetMapping("/promociones")
        public Map<String, Object> promociones() {

                Map<String, Object> datos = new HashMap<>();

                long activas = promocionRepository.countByActivaTrue();

                long inactivas = promocionRepository.count() - activas;

                datos.put("activas", activas);
                datos.put("inactivas", inactivas);

                return datos;
        }

        @GetMapping("/categorias")
        public List<Map<String, Object>> categorias() {

                List<Map<String, Object>> lista = new ArrayList<>();

                List<Object[]> datos = productoRepository.productosPorCategoria();

                for (Object[] fila : datos) {

                        lista.add(Map.of(
                                        "categoria", fila[0],
                                        "cantidad", fila[1]));
                }

                return lista;
        }

        @GetMapping("/top-productos")
        public List<Map<String, Object>> topProductos() {

                List<Map<String, Object>> lista = new ArrayList<>();

                for (Object[] fila : detalleCompraRepository.topProductos()) {

                        lista.add(Map.of(
                                        "producto", fila[0],
                                        "cantidad", fila[1]));

                }

                return lista;
        }
}