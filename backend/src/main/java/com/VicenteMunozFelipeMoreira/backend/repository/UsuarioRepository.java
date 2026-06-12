package com.VicenteMunozFelipeMoreira.backend.repository;

import com.VicenteMunozFelipeMoreira.backend.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Integer> {
    Optional<Usuario> findByNombreAndPassword(String nombre, String password);
}
