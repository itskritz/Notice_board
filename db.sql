CREATE DATABASE notice_app;
\c notice_app

CREATE TABLE staff (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role VARCHAR(20) DEFAULT 'member'
);

CREATE TABLE notices (
  id SERIAL PRIMARY KEY,
  text TEXT NOT NULL,
  author_id INT REFERENCES staff(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO notices (text) VALUES ('Welcome to the company board!');
ALTER TABLE staff ADD COLUMN refresh_token TEXT;
