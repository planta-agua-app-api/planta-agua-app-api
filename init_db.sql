-- Script para inicializar la base de datos del proyecto

-- === TABLA PLANTAS DE AGUA ===
-- 1. Eliminar la tabla si existe
DROP TABLE IF EXISTS plantas_agua;

-- 2. Crear la tabla de Plantas de Agua
CREATE TABLE plantas_agua (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    ubicacion VARCHAR(255) NOT NULL,
    capacidad_m3_dia INT,
    fecha_registro TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Insertar datos de prueba para plantas
INSERT INTO plantas_agua (nombre, ubicacion, capacidad_m3_dia) VALUES
('Planta Central Maracaibo', 'Av. 20, Sector Ind.', 5000),
('Planta Sur Oeste', 'Calle 100, El Sol', 2500);


-- === TABLA CLIENTES ===
-- 1. Eliminar la tabla si existe
DROP TABLE IF EXISTS clientes;

-- 2. Crear la tabla de Clientes
CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    direccion VARCHAR(255),
    telefono VARCHAR(20),
    fecha_registro TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Insertar datos de prueba para clientes
INSERT INTO clientes (nombre, apellido, direccion, telefono) VALUES
('Juan', 'Pérez', 'Calle 5, Sector Centro', '0414-555-1234'),
('María', 'Gómez', 'Avenida Las Lomas 20', '0424-777-5678');
