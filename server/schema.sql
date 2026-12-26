CREATE DATABASE IF NOT EXISTS timecraft;
USE timecraft;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('customer','admin') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  brand VARCHAR(100) DEFAULT 'Watchway',
  category VARCHAR(60) DEFAULT 'Automatic',
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image VARCHAR(500),
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  status ENUM('pending','paid','shipped','delivered','cancelled') NOT NULL DEFAULT 'pending',
  shipping_address TEXT,CREATE DATABASE IF NOT EXISTS watchway;
USE watchway;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('customer','admin') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  brand VARCHAR(100) DEFAULT 'Watchway',
  category VARCHAR(60) DEFAULT 'Automatic',
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image VARCHAR(500),
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  status ENUM('pending','paid','shipped','delivered','cancelled') NOT NULL DEFAULT 'pending',
  shipping_address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT,
  name VARCHAR(150) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  quantity INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

INSERT INTO products (name, brand, category, description, price, image, stock) VALUES
('Meridian Automatic', 'Watchway', 'Automatic', 'Self-winding movement, sapphire crystal, 41mm steel case.', 24999.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Meridian', 12),
('Nocturne Chronograph', 'Watchway', 'Chronograph', 'Three sub-dials, tachymeter bezel, leather strap.', 32999.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Nocturne', 8),
('Solstice Dress', 'Watchway', 'Dress', 'Ultra-thin 7mm case with a gold-plated dial.', 18499.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Solstice', 15),
('Atlas Diver 300m', 'Watchway', 'Diver', '300m water resistance, ceramic bezel, screw-down crown.', 28999.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Atlas', 10),
('Aurelia Skeleton', 'Watchway', 'Automatic', 'Open-worked dial showing the full movement.', 45999.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Aurelia', 5),
('Verde Everyday', 'Watchway', 'Everyday', 'Green sunburst dial, 38mm, everyday classic.', 9999.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Verde', 25);
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT,
  name VARCHAR(150) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  quantity INT NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

INSERT INTO products (name, brand, category, description, price, image, stock) VALUES
('Meridian Automatic', 'Watchway', 'Automatic', 'Self-winding movement, sapphire crystal, 41mm steel case.', 24999.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Meridian', 12),
('Nocturne Chronograph', 'Watchway', 'Chronograph', 'Three sub-dials, tachymeter bezel, leather strap.', 32999.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Nocturne', 8),
('Solstice Dress', 'Watchway', 'Dress', 'Ultra-thin 7mm case with a gold-plated dial.', 18499.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Solstice', 15),
('Atlas Diver 300m', 'Watchway', 'Diver', '300m water resistance, ceramic bezel, screw-down crown.', 28999.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Atlas', 10),
('Aurelia Skeleton', 'Watchway', 'Automatic', 'Open-worked dial showing the full movement.', 45999.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Aurelia', 5),
('Verde Everyday', 'Watchway', 'Everyday', 'Green sunburst dial, 38mm, everyday classic.', 9999.00, 'https://placehold.co/600x750/10251f/cdb98a?text=Verde', 25);
