
> Explicación técnica breve de la solución.
Aplicación web que implementa un sistema de control de acceso y gestión de usuarios (CRUD). El frontend está desarrollado en React con Bootstrap para una interfaz responsiva y limpia. El backend utiliza Spring Boot bajo una arquitectura limpia en capas (Controller, Service, Repository, Model) conectada a una base de datos MySQL. El flujo actual valida las credenciales y procesa las respuestas mediante DTOs para resguardar la seguridad de la información.

> Instrucciones de instalación.
1. Clonar el repositorio.

2. Crear la base de datos en MySQL local ejecutando el script adjunto.

3. Configurar las credenciales de la base de datos en el archivo application.properties del backend.

4. Instalar las dependencias del frontend.

> Dependencias utilizadas.
Backend: Spring Web, Spring Data JPA, MySQL Driver, Lombok.

Frontend: React (Vite)

> Puertos utilizados.
MySQL: 3306
Backend: 8080

> Ejecución del frontend.

> Ejecución del backend.
1. Abrir la carpeta `backend` en el IDE de preferencia.
2. Esperar a que el gestor (Maven/Gradle) cargue las dependencias del archivo de configuración (`build.gradle`).
3. Navegar hasta el archivo principal de la aplicación (clase con la anotación `@SpringBootApplication`).
4. Hacer clic en el botón **Run** (o en el icono de reproducción verde ▶️) situado sobre el método `main` para iniciar el servidor en el puerto `8080`.

> Configuración de la base de datos.
definir la URL de conexión y las credenciales locales (por defecto, contraseña en blanco):

spring.datasource.url=jdbc:mysql://localhost:3306/proyecto_usuarios?serverTimezone=UTC&useSSL=false
spring.datasource.username=root
spring.datasource.password=
spring.jpa.hibernate.ddl-auto=update
> Script de creación de tablas.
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

> Credenciales de prueba.
Administrador: Usuario: Admin | Contraseña: admin123123

Usuario Estándar: Usuario: Usuario | Contraseña: usuario123123

> Integrantes de la dupla:
- Felipe Moreira (Backend)
- Vicente Muñoz (Frontend)
 