
Explicación técnica breve de la solución.
Instrucciones de instalación.
Dependencias utilizadas.
Puertos utilizados.
Ejecución del frontend.
Ejecución del backend.
Configuración de la base de datos.
Script de creación de tablas (si corresponde).
-- 2. Crear la tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol VARCHAR(20) DEFAULT 'usuario', 'admin' -- Para control de accesos básico (ej: 'admin', 'usuario')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO usuarios (nombre, email, password) VALUES
('Admin', 'admin123123'),
('Usuario', 'usuario123123');
Credenciales de prueba.
Integrantes de la dupla.: Felipe Moreira, Vicente Varela
