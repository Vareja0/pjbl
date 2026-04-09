-- Academic Events Manager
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

INSERT INTO events (title, description, event_date, location, category, organizer, capacity, status) VALUES
('International Conference on Artificial Intelligence',
 'A premier event gathering researchers and practitioners in AI to present and discuss the latest advances in machine learning, neural networks, and intelligent systems.',
 '2026-04-15 09:00:00', 'Main Auditorium, Building A', 'conference', 'Prof. Maria Silva', 300, 'upcoming'),

('Python for Data Science Workshop',
 'Hands-on workshop covering Python libraries for data analysis, visualization, and machine learning including pandas, matplotlib, and scikit-learn.',
 '2026-04-20 14:00:00', 'Computer Lab 3, Building B', 'workshop', 'Dr. João Oliveira', 30, 'upcoming'),

('Academic Ethics Seminar',
 'Discussion on ethical challenges in modern academic research, including plagiarism, AI-generated content, and research integrity.',
 '2026-05-05 10:00:00', 'Seminar Room 2, Building C', 'seminar', 'Prof. Ana Costa', 50, 'upcoming'),

('Introduction to Quantum Computing',
 'Guest lecture by leading researchers on fundamentals and future applications of quantum computing, covering qubits, superposition, and quantum algorithms.',
 '2026-03-28 15:00:00', 'Lecture Hall 1, Building A', 'lecture', 'Dr. Carlos Mendes', 150, 'upcoming'),

('Annual Academic Symposium 2026',
 'Annual gathering of all departments to present ongoing research projects and foster interdisciplinary collaboration across the university.',
 '2026-06-10 08:00:00', 'Convention Center, Main Hall', 'symposium', 'Dean Office', 500, 'upcoming'),

('Web Development with React and Node.js',
 'Intensive two-day workshop teaching modern full-stack web development with React, Node.js, Express, and MySQL.',
 '2026-05-12 09:00:00', 'Computer Lab 1, Building B', 'workshop', 'Prof. Lucas Ferreira', 25, 'upcoming'),

('Cybersecurity in the Age of AI',
 'Seminar exploring how artificial intelligence is reshaping both offensive and defensive cybersecurity strategies.',
 '2026-04-08 13:00:00', 'Seminar Room 1, Building C', 'seminar', 'Dr. Beatriz Santos', 60, 'upcoming'),

('Cloud Computing and DevOps Practices',
 'Lecture covering modern cloud infrastructure, containerization with Docker, orchestration with Kubernetes, and CI/CD pipelines.',
 '2026-03-25 10:00:00', 'Lecture Hall 2, Building A', 'lecture', 'Eng. Rafael Lima', 120, 'completed'),

('International Symposium on Software Engineering',
 'Three-day international event bringing together software engineering researchers to discuss methodologies, tools, and best practices.',
 '2026-07-22 08:00:00', 'University Conference Center', 'symposium', 'Prof. Fernanda Gomes', 400, 'upcoming'),

('Blockchain Technology and Decentralized Applications',
 'Conference sessions on distributed ledger technology, smart contracts, and real-world blockchain applications in academia and industry.',
 '2026-05-30 09:00:00', 'Main Auditorium, Building A', 'conference', 'Dr. Thiago Rocha', 250, 'upcoming'),

('Mobile App Development with Flutter',
 'Workshop on cross-platform mobile development using Flutter and Dart, from setup to deployment on iOS and Android.',
 '2026-06-05 14:00:00', 'Computer Lab 2, Building B', 'workshop', 'Prof. Camila Nunes', 20, 'upcoming'),

('Machine Learning in Healthcare',
 'Interdisciplinary seminar on applications of machine learning in medical diagnosis, patient monitoring, and drug discovery.',
 '2026-04-25 11:00:00', 'Seminar Room 3, Building D', 'seminar', 'Dr. Marcos Alves', 75, 'upcoming'),

('Open Source Contribution Day',
 'A day dedicated to learning how to contribute to open source projects, including Git workflows, code review, and community guidelines.',
 '2026-05-18 09:00:00', 'Computer Lab 4, Building B', 'workshop', 'Prof. Isabella Torres', 35, 'upcoming'),

('Big Data Analytics Conference',
 'Conference focused on scalable data processing with Apache Spark, Hadoop, and modern data warehousing solutions.',
 '2026-06-20 08:30:00', 'Convention Center, Hall B', 'conference', 'Prof. André Costa', 200, 'upcoming'),

('Research Methodology in Computer Science',
 'Lecture series on research methods, academic writing, and how to structure and publish scientific papers in computer science.',
 '2026-04-10 10:00:00', 'Lecture Hall 3, Building A', 'lecture', 'Prof. Juliana Martins', 100, 'upcoming');

