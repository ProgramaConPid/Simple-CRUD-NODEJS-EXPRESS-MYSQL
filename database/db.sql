CREATE DATABASE crud_demo;
USE crud_demo;

CREATE TABLE usuarios (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100),
  email VARCHAR(100)
);

INSERT INTO usuarios (nombre, email) VALUES
("Pedro Perez", "pedrop@gmail.com"),
("Carlos Vinicius", "carlitosv@gmail.com")