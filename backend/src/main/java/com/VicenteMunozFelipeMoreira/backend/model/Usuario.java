package com.VicenteMunozFelipeMoreira.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "usuarios")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String nombre;

    private String password;

    @Enumerated(EnumType.STRING)
    private Rol rol;

    public enum Rol {
        usuario, admin
    }
}
