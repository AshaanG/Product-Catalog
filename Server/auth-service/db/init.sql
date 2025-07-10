-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- Insert sample user
INSERT INTO users (username, password)
VALUES ('admin', '$2a$10$jVFwh0BgcLHpVoyCWYpbBead5yZMGAb0FvXBOfAbPQDpqmX5rTmmC'); 
-- password is 'password' (bcrypt hashed)