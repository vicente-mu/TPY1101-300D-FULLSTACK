package com.VicenteMunozFelipeMoreira.backend.dto;

import com.VicenteMunozFelipeMoreira.backend.model.Usuario;
import lombok.Data;

@Data
public class UsuarioResponseDTO {

    private Integer id;
    private String nombre;
    private Usuario.Rol rol;

    public static UsuarioResponseDTO from(Usuario u) {
        UsuarioResponseDTO dto = new UsuarioResponseDTO();
        dto.setId(u.getId());
        dto.setNombre(u.getNombre());
        dto.setRol(u.getRol());
        return dto;
    }
}
