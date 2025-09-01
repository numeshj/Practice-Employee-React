-- Employee Management System Database Setup
-- Run this script in MySQL to create the database and table

-- Create database
CREATE DATABASE IF NOT EXISTS `practice-employee`;
USE `practice-employee`;

-- Create employees table
CREATE TABLE IF NOT EXISTS `employees` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `username` VARCHAR(100) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `position` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_employees_email` (`email`),
  INDEX `idx_employees_username` (`username`)
) ENGINE=InnoDB;

-- Insert sample data (optional) - 50 employees
-- Password hash below corresponds to the plaintext placeholder 'Password123!' (bcrypt 10 rounds)
SET NAMES utf8mb4;
INSERT INTO `employees` (`name`, `email`, `username`, `password_hash`, `position`) VALUES
('John Doe', 'john.doe@example.com', 'john', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Jane Smith', 'jane.smith@example.com', 'jane', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Designer'),
('Robert Johnson', 'robert.johnson@example.com', 'robert', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Manager'),
('Emily Davis', 'emily.davis@example.com', 'emily', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'QA Engineer'),
('Michael Wilson', 'michael.wilson@example.com', 'michael', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Sarah Brown', 'sarah.brown@example.com', 'sarah', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'UI/UX Designer'),
('David Jones', 'david.jones@example.com', 'david', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Product Owner'),
('Laura Garcia', 'laura.garcia@example.com', 'laura', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Scrum Master'),
('Daniel Martinez', 'daniel.martinez@example.com', 'daniel', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Olivia Hernandez', 'olivia.hernandez@example.com', 'olivia', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Business Analyst'),
('James Lopez', 'james.lopez@example.com', 'james', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Sophia Gonzalez', 'sophia.gonzalez@example.com', 'sophia', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'QA Engineer'),
('Christopher Perez', 'christopher.perez@example.com', 'chrisp', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'DevOps Engineer'),
('Isabella Thompson', 'isabella.thompson@example.com', 'isabella', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Designer'),
('Matthew White', 'matthew.white@example.com', 'matthew', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Ava Lee', 'ava.lee@example.com', 'ava', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'QA Engineer'),
('Ethan Walker', 'ethan.walker@example.com', 'ethan', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Mia Hall', 'mia.hall@example.com', 'mia', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Support Engineer'),
('Alexander Allen', 'alexander.allen@example.com', 'alexander', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Charlotte Young', 'charlotte.young@example.com', 'charlotte', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Designer'),
('Henry King', 'henry.king@example.com', 'henry', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Amelia Wright', 'amelia.wright@example.com', 'amelia', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Business Analyst'),
('Logan Scott', 'logan.scott@example.com', 'logan', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Harper Green', 'harper.green@example.com', 'harper', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'QA Engineer'),
('Jackson Baker', 'jackson.baker@example.com', 'jackson', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Evelyn Nelson', 'evelyn.nelson@example.com', 'evelyn', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Designer'),
('Sebastian Carter', 'sebastian.carter@example.com', 'sebastian', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'DevOps Engineer'),
('Abigail Mitchell', 'abigail.mitchell@example.com', 'abigail', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'QA Engineer'),
('Aiden Perez', 'aiden.perez@example.com', 'aiden', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Support Engineer'),
('Ella Roberts', 'ella.roberts@example.com', 'ella', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Designer'),
('Luke Turner', 'luke.turner@example.com', 'luke', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Grace Phillips', 'grace.phillips@example.com', 'grace', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Business Analyst'),
('Wyatt Campbell', 'wyatt.campbell@example.com', 'wyatt', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Chloe Parker', 'chloe.parker@example.com', 'chloe', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'UI/UX Designer'),
('Jack Evans', 'jack.evans@example.com', 'jacke', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Victoria Edwards', 'victoria.edwards@example.com', 'victoria', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'QA Engineer'),
('Owen Collins', 'owen.collins@example.com', 'owen', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Support Engineer'),
('Natalie Stewart', 'natalie.stewart@example.com', 'natalie', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Business Analyst'),
('Dylan Sanchez', 'dylan.sanchez@example.com', 'dylan', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Lily Morris', 'lily.morris@example.com', 'lily', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Designer'),
('Gabriel Rogers', 'gabriel.rogers@example.com', 'gabriel', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'DevOps Engineer'),
('Hannah Reed', 'hannah.reed@example.com', 'hannah', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'QA Engineer'),
('Carter Cook', 'carter.cook@example.com', 'carter', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Addison Morgan', 'addison.morgan@example.com', 'addison', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Support Engineer'),
('Julian Bell', 'julian.bell@example.com', 'julian', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Scarlett Murphy', 'scarlett.murphy@example.com', 'scarlett', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'UI/UX Designer'),
('Levi Bailey', 'levi.bailey@example.com', 'levi', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Zoey Rivera', 'zoey.rivera@example.com', 'zoey', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Business Analyst'),
('Isaac Cooper', 'isaac.cooper@example.com', 'isaac', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Penelope Richardson', 'penelope.richardson@example.com', 'penelope', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'QA Engineer'),
('Hudson Cox', 'hudson.cox@example.com', 'hudson', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Support Engineer'),
('Nora Howard', 'nora.howard@example.com', 'nora', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Designer'),
('Lincoln Ward', 'lincoln.ward@example.com', 'lincoln', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer'),
('Riley Torres', 'riley.torres@example.com', 'riley', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Scrum Master'),
('Elijah Peterson', 'elijah.peterson@example.com', 'elijah', '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK', 'Developer');

-- Verify the data
SELECT * FROM `employees`;
