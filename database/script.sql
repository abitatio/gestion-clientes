CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    estado VARCHAR(20) NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO clientes(nombre,email,estado)
VALUES
('Abner Caceres','abnerescaceres@gmail.com','Activo'),
('Juan Caceres','j_caceres@unemail.com','Activo'),
('Juan Alexis','j_alexis@otroemail.com','Inactivo');