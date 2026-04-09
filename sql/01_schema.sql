CREATE DATABASE IF NOT EXISTS academic_events
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE academic_events;

CREATE TABLE IF NOT EXISTS events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  event_date DATETIME NOT NULL,
  location VARCHAR(255) NOT NULL,
  category ENUM('conference', 'seminar', 'workshop', 'lecture', 'symposium') NOT NULL,
  organizer VARCHAR(255) NOT NULL,
  capacity INT DEFAULT 100,
  status ENUM('upcoming', 'ongoing', 'completed', 'cancelled') DEFAULT 'upcoming',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
