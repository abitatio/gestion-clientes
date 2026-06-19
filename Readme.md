# Gestión de Clientes

Aplicación Full Stack desarrollada con ASP.NET Core Web API, PostgreSQL y Next.js para la gestión de clientes.

## Objetivo

Desarrollar una aplicación web que permita administrar clientes mediante operaciones CRUD (Crear, Consultar, Actualizar y Eliminar), consumiendo una API REST propia.

## Tecnologías Utilizadas

### Backend

* ASP.NET Core 8 Web API
* Entity Framework Core
* PostgreSQL

### Frontend

* Next.js
* React
* TypeScript

### Herramientas

* Swagger
* Postman
* GitHub

---

## Funcionalidades

### Gestión de Clientes

* Listado de clientes
* Búsqueda por nombre o email
* Creación de clientes
* Edición de clientes
* Eliminación de clientes

### Validaciones

* Nombre obligatorio
* Email obligatorio
* Validación de formato de correo electrónico
* Estado obligatorio
* Estados permitidos:

  * Activo
  * Inactivo
  * Pendiente

### API REST

* Obtener todos los clientes
* Obtener cliente por ID
* Buscar clientes
* Crear cliente
* Actualizar cliente
* Eliminar cliente

---

## Arquitectura del Proyecto

```text
gestion-clientes
│
├── ClientesAPI
│   ├── Controllers
│   ├── DTOs
│   ├── Models
│   ├── Data
│   ├── Program.cs
│   └── ...
│
├── cliente-frontend
│   ├── app
│   │   ├── clientes
│   │   │   ├── nuevo
│   │   │   └── [id]
│   │   └── page.tsx
│   │
│   ├── types
│   └── ...
│
├── database
│   └── script.sql
│
├── postman
│   └── ClientesAPI.postman_collection.json
│
└── README.md
```

---

## Base de Datos

### Tabla Clientes

```sql
CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    estado VARCHAR(20) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Datos de Prueba

```sql
INSERT INTO clientes(nombre,email,estado)
VALUES
('Abner Caceres','abnerescaceres@gmail.com','Activo'),
('Juan Caceres','j_caceres@unemail.com','Activo'),
('Juan Alexis','j_alexis@otroemail.com','Inactivo');
```

---

## Configuración del Backend

### Restaurar dependencias

```bash
dotnet restore
```

### Ejecutar la API

```bash
dotnet run
```

### URL Local

```text
http://localhost:5195
```

### Swagger

```text
http://localhost:5195/swagger
```

---

## Configuración del Frontend

### Instalar dependencias

```bash
npm install
```

### Ejecutar aplicación

```bash
npm run dev
```

### URL Local

```text
http://localhost:3000
```

---

## Endpoints Disponibles

### Obtener todos los clientes

```http
GET /api/Clientes
```

### Obtener cliente por ID

```http
GET /api/Clientes/{id}
```

### Crear cliente

```http
POST /api/Clientes
```

Ejemplo:

```json
{
  "nombre": "Nuevo Cliente",
  "email": "nuevo@email.com",
  "estado": "Activo"
}
```

### Actualizar cliente

```http
PUT /api/Clientes/{id}
```

Ejemplo:

```json
{
  "nombre": "Cliente Editado",
  "email": "editado@email.com",
  "estado": "Inactivo"
}
```

### Eliminar cliente

```http
DELETE /api/Clientes/{id}
```

### Buscar clientes

```http
GET /api/Clientes/buscar?termino=juan
```

La búsqueda permite localizar clientes por nombre o correo electrónico.

---

## DTOs Utilizados

### ClienteCreateDto

Utilizado para la creación de clientes.

### ClienteReadDto

Utilizado para retornar información al frontend.

### ClienteUpdateDto

Utilizado para la actualización de clientes.

---

## Colección Postman

La colección de pruebas se encuentra en:

```text
postman/Clientes API.postman_collection.json
```

Importar la colección en Postman para probar todos los endpoints disponibles.

---

## Autor

Abner Cáceres
