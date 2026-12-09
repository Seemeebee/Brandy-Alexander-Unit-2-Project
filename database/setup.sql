CREATE DATABASE IF NOT EXISTS path_to_peace CHARACTER SET utf8mb4;

CREATE USER IF NOT EXISTS 'path_to_peace_app'@'localhost'
    IDENTIFIED BY '@PINEAPPLE123';

GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX, REFERENCES
      ON path_to_peace.* TO 'path_to_peace_app'@'localhost';