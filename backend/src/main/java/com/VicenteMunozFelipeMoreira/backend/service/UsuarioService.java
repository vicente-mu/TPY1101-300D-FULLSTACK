package com.VicenteMunozFelipeMoreira.backend.service;

import com.VicenteMunozFelipeMoreira.backend.model.Usuario;
import com.VicenteMunozFelipeMoreira.backend.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public Optional<Usuario> login(String nombre, String password) {
        return usuarioRepository.findByNombreAndPassword(nombre, password);
    }

    public List<Usuario> listar() {
        return usuarioRepository.findAll();
    }

    public Usuario crear(Usuario usuario) {
        return usuarioRepository.save(usuario);
    }

    public Optional<Usuario> modificar(Integer id, Usuario datos) {
        return usuarioRepository.findById(id).map(u -> {
            u.setNombre(datos.getNombre());
            u.setPassword(datos.getPassword());
            u.setRol(datos.getRol());
            return usuarioRepository.save(u);
        });
    }

    public boolean eliminar(Integer id) {
        if (!usuarioRepository.existsById(id)) return false;
        usuarioRepository.deleteById(id);
        return true;
    }
}
