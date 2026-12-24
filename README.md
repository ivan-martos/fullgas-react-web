# FullGas - API REST (Backend)

API REST desarrollada con **Java** y **Spring Boot** para la gestión y seguimiento de actividades físicas (`BICI` y `CAMINATA`), con autenticación segura mediante **JWT**, persistencia de datos con **JPA/Hibernate** y documentación interactiva con **Swagger UI**.

Este proyecto forma parte del ecosistema **FullGas** junto con el frontend en React: **[fullgas-react-web](https://github.com/ivan-martos/fullgas-react-web)**.

---

## Características principales

- **Autenticación y seguridad:** Registro e inicio de sesión de usuarios con contraseñas encriptadas (BCrypt) y tokens **JWT** (JSON Web Tokens).
- **Gestión de actividades (CRUD):** Creación, consulta y eliminación de actividades deportivas asociadas a cada usuario autenticado.
- **Tipos de actividad soportados:** `BICI` y `CAMINATA`.
- **Validación de datos:** Control de errores y validaciones de entrada (por ejemplo, longitud mínima de contraseña) con respuestas JSON claras mediante un manejador global de excepciones (`ManejadorErrores`).
- **Estadísticas:** Soporte para cálculo y consulta de estadísticas de actividad.
- **Documentación interactiva:** Interfaz **OpenAPI / Swagger UI** para probar todos los endpoints desde el navegador.
- **Base de datos en memoria:** Configurado con **H2** para pruebas rápidas y desarrollo local sin necesidad de instalar motores externos.

---

## Tecnologías utilizadas

- **Java**
- **Spring Boot** (Web, Data JPA, Security, Validation)
- **JWT** (autenticación stateless con filtro personalizado)
- **Hibernate / JPA**
- **H2 Database** (base de datos en memoria)
- **Maven**
- **OpenAPI / Swagger UI**

---

## Estructura del proyecto

Principales clases dentro de `com.ivanmartos.fullgas`:

- `FullgasApplication`: Clase principal de arranque de Spring Boot.
- `AuthController`: Endpoints de registro e inicio de sesión (`/api/auth/...`).
- `ActividadController` / `ActividadService` / `ActividadRepository`: Gestión completa de actividades.
- `UsuarioService` / `UsuarioRepository`: Gestión de usuarios.
- `SecurityConfig` / `JwtFiltro` / `JwtService`: Configuración de Spring Security y validación de tokens JWT.
- `ManejadorErrores`: Manejo centralizado de excepciones y respuestas HTTP.
- `OpenApiConfig`: Configuración de Swagger UI.
- `TipoActividad`: Enum con los tipos permitidos (`BICI`, `CAMINATA`).

---

## Endpoints principales

### Autenticación (`/api/auth`)
- `POST /api/auth/registro` — Registrar un nuevo usuario (`nombre`, `email`, `password` de mínimo 6 caracteres).
- `POST /api/auth/login` — Iniciar sesión y obtener el token JWT.

### Actividades (`/api/actividades`)
*(Requieren cabecera `Authorization: Bearer <token>`)*
- `GET /api/actividades` — Listar las actividades del usuario autenticado.
- `POST /api/actividades` — Crear una nueva actividad (`tipo`, `distanciaKm`, `duracionMinutos`, `fecha`, `notas`).
- `DELETE /api/actividades/{id}` — Eliminar una actividad por su ID.

---

## Cómo ejecutarlo en local

### Requisitos previos
- **Java (JDK 17 o superior)** instalado.
- **Maven** (opcional si usas el wrapper incluido `mvnw`).

### Pasos

1. Clona el repositorio y entra en la carpeta:
   ```bash
   git clone [https://github.com/ivan-martos/fullgas-springboot-api.git](https://github.com/ivan-martos/fullgas-springboot-api.git)
   cd fullgas-springboot-api