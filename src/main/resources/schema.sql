CREATE TABLE IF NOT EXISTS student (
    id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    image_type VARCHAR(100),
    image_name VARCHAR(255),
    image_data BYTEA
);