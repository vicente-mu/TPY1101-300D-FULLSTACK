package com.VicenteMunozFelipeMoreira.backend.controller;

import com.VicenteMunozFelipeMoreira.backend.dto.UsuarioResponseDTO;
import com.VicenteMunozFelipeMoreira.backend.model.Usuario;
import com.VicenteMunozFelipeMoreira.backend.service.UsuarioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UsuarioController {

    private final UsuarioService usuarioService;

    // Login
    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        Optional<Usuario> usuario = usuarioService.login(body.get("nombre"), body.get("password"));
        if (usuario.isPresent()) {
            return ResponseEntity.ok(UsuarioResponseDTO.from(usuario.get()));
        }
        return ResponseEntity.status(401).body(Map.of("mensaje", "Credenciales incorrectas"));
    }

    // Listar usuarios
    @GetMapping("/usuarios")
    public List<UsuarioResponseDTO> listar() {
        return usuarioService.listar().stream()
                .map(UsuarioResponseDTO::from)
                .toList();
    }

    // Crear usuarios
    @PostMapping("/usuarios")
    public ResponseEntity<UsuarioResponseDTO> crear(@RequestBody Usuario usuario) {
        Usuario creado = usuarioService.crear(usuario);
        return ResponseEntity.status(201).body(UsuarioResponseDTO.from(creado));
    }

    // Modificar usuarios
    @PutMapping("/usuarios/{id}")
    public ResponseEntity<?> modificar(@PathVariable Integer id, @RequestBody Usuario datos) {
        return usuarioService.modificar(id, datos)
                .map(u -> ResponseEntity.ok(UsuarioResponseDTO.from(u)))
                .orElse(ResponseEntity.notFound().build());
    }

    // Eliminar usuarios
    @DeleteMapping("/usuarios/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Integer id) {
        if (usuarioService.eliminar(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
