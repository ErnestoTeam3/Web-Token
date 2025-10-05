CREATE DATABASE jwt_auth_demo;
USE jwt_auth_demo;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

INSERT INTO users (username, password) VALUES ('admin', '$2a$10$zTLOXxYJp4mApLjsuHkZmu1I0QZmKzK27Y3FekM6l82GdVKNzvHPW');
