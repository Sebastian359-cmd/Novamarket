package com.example.Minimarket.Controller;

import com.example.Minimarket.Repository.CompraRepository;
import com.example.Minimarket.Repository.ProductoRepository;
import com.example.Minimarket.Repository.PromocionRepository;
import com.example.Minimarket.Repository.UsuarioRepository;
import com.example.Minimarket.Repository.DetalleCompraRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private CompraRepository compraRepository;

    @Autowired
    private PromocionRepository promocionRepository;
    
    @Autowired
    private DetalleCompraRepository detalleCompraRepository;
    
    @GetMapping("/resumen")
    public Map<String,Object> resumen(){

        Map<String,Object> datos = new HashMap<>();

        datos.put(
                "productos",
                productoRepository.count()
        );

        datos.put(
                "usuarios",
                usuarioRepository.count()
        );

        datos.put(
                "compras",
                compraRepository.count()
        );

        datos.put(
                "promociones",
                promocionRepository.count()
        );

        return datos;
    }

    @GetMapping("/estados")
public List<Map<String,Object>> estados(){

    List<Map<String,Object>> lista = new ArrayList<>();

    long pagadas =
            compraRepository.countByEstado(1);

    long enviadas =
            compraRepository.countByEstado(2);

    long recibidas =
            compraRepository.countByEstado(3);

    lista.add(Map.of(
            "estado","Pagado",
            "cantidad",pagadas));

    lista.add(Map.of(
            "estado","Enviado",
            "cantidad",enviadas));

    lista.add(Map.of(
            "estado","Recibido",
            "cantidad",recibidas));

    return lista;
}

@GetMapping("/promociones")
public Map<String,Object> promociones(){

    Map<String,Object> datos = new HashMap<>();

    long activas =
            promocionRepository.countByActivaTrue();

    long inactivas =
            promocionRepository.count() - activas;

    datos.put("activas",activas);
    datos.put("inactivas",inactivas);

    return datos;
}
@GetMapping("/categorias")
public List<Map<String,Object>> categorias(){

    List<Map<String,Object>> lista =
            new ArrayList<>();

    List<Object[]> datos =
            productoRepository.productosPorCategoria();

    for(Object[] fila : datos){

        lista.add(Map.of(
                "categoria",fila[0],
                "cantidad",fila[1]
        ));
    }

    return lista;
}

@GetMapping("/top-productos")
public List<Map<String,Object>> topProductos(){

    List<Map<String,Object>> lista = new ArrayList<>();

    for(Object[] fila : detalleCompraRepository.topProductos()){

        lista.add(Map.of(
            "producto", fila[0],
            "cantidad", fila[1]
        ));

    }

    return lista;
}
}