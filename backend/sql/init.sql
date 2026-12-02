CREATE DATABASE IF NOT EXISTS portfolio_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE portfolio_db;

-- 1. Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  long_description TEXT,
  tech_stack JSON NOT NULL,
  features JSON NOT NULL,
  github_link VARCHAR(500) NOT NULL,
  live_link VARCHAR(500),
  image VARCHAR(500),
  architecture_details JSON,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Skills Table
CREATE TABLE IF NOT EXISTS skills (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  level INT NOT NULL,
  category VARCHAR(50) NOT NULL,
  display_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Experiences Table
CREATE TABLE IF NOT EXISTS experiences (
  id VARCHAR(64) PRIMARY KEY,
  role VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  location VARCHAR(150),
  duration VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL,
  description JSON NOT NULL,
  technologies JSON,
  highlights JSON,
  display_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Educations Table
CREATE TABLE IF NOT EXISTS educations (
  id VARCHAR(64) PRIMARY KEY,
  degree VARCHAR(255) NOT NULL,
  institution VARCHAR(255) NOT NULL,
  location VARCHAR(150),
  duration VARCHAR(100) NOT NULL,
  gpa VARCHAR(100),
  honors VARCHAR(255),
  key_courses JSON NOT NULL,
  achievements JSON
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Certifications Table
CREATE TABLE IF NOT EXISTS certifications (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  issuer VARCHAR(255) NOT NULL,
  issue_date VARCHAR(100) NOT NULL,
  credential_url VARCHAR(500),
  status VARCHAR(32) NOT NULL DEFAULT 'active',
  display_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(200) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'NEW',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Timeline Items Table (About Page Roadmap)
CREATE TABLE IF NOT EXISTS timeline_items (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  subtitle VARCHAR(255) NOT NULL,
  period_date VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  type VARCHAR(32) NOT NULL DEFAULT 'tech',
  display_order INT NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- SEED DATA
-- ==========================================

DELETE FROM projects;
INSERT INTO projects (id, title, category, description, long_description, tech_stack, features, github_link, live_link, image, architecture_details, display_order) VALUES
(
  'opcbs-hospital-booking',
  'OPCBS - Hospital Appointment Booking Microservices',
  'microservices',
  'An enterprise healthcare appointment booking platform powered by JHipster and Spring Boot Microservices architecture. Integrates the Transactional Outbox pattern for reliable async messaging, JWT security, and multi-tenant doctor-patient scheduling.',
  'OPCBS is an enterprise healthcare management ecosystem engineered to handle peak hospital scheduling loads without service downtime. Built on Java 21 and Spring Boot 3, it decouples user authentication and appointment booking domains behind a high-performance Spring Cloud Gateway, guaranteeing message delivery via the Transactional Outbox pattern.',
  '["Java 21", "Spring Boot 3", "Microservices", "Outbox Pattern", "Docker", "PostgreSQL", "JWT", "Spring Cloud Gateway"]',
  '["Decoupled Auth & Booking Microservices with centralized Spring Cloud Gateway", "Transactional Outbox Pattern guaranteeing at-least-once message delivery without distributed 2PC", "Doctor Profiles, Clinic Schedule Management & Real-time Slots", "Stateless JWT Authentication with role-based security filters", "Containerized with Docker & Docker Compose multi-service orchestration"]',
  'https://github.com/hoangvietquang/opcbs-jhipster-microservices',
  'https://opcbs-demo.vercel.app',
  '/images/opcbs-preview.jpg',
  '{"architectureType": "Microservices with Spring Cloud Gateway & Transactional Outbox Pattern", "databaseDesign": "PostgreSQL 3NF normalized schema with partial indexes on doctor appointment slots and composite unique constraints preventing double booking.", "challenges": ["Dual-write race condition: Creating an appointment while ensuring the notification event is delivered without distributed transaction bottlenecks.", "High concurrency slot reservation: Preventing two patients from reserving the same doctor time-slot simultaneously."], "solutions": ["Adopted the Transactional Outbox pattern where appointment record and event message are written to PostgreSQL inside the same atomic ACID transaction.", "Employed optimistic locking with version fields and unique database constraints on (doctor_id, date, start_time) to eliminate booking collisions."], "workflow": [{"step": 1, "title": "Client Request via Gateway", "description": "Patient submits booking payload to Spring Cloud Gateway with bearer JWT authorization header."}, {"step": 2, "title": "Atomic Outbox Insertion", "description": "Booking Service verifies doctor availability and inserts Appointment record + Outbox Event in a single local database transaction."}, {"step": 3, "title": "Async Event Dispatcher", "description": "Scheduled polling worker fetches unpublished outbox records and sends payload to Notification service with guaranteed delivery."}, {"step": 4, "title": "Status Update & Confirmation", "description": "Upon acknowledgment, outbox status transitions to PUBLISHED and user receives confirmation response."}]}',
  1
),
(
  'interview-management',
  'Interview Management System',
  'fullstack',
  'A full-stack enterprise web application designed to streamline the recruitment process. Features role-based access control, schedules candidate interviews, and supports candidate tracking across various stages.',
  'A corporate recruitment platform that streamlines candidate evaluation and interview coordination. Connects HR recruiters, interviewers, and system administrators with fine-grained access policies, automated reminder pipelines, and real-time candidate scorecards.',
  '["Spring Boot", "React", "SQL Server", "Spring Security", "JWT", "Tailwind CSS"]',
  '["User Management (Recruiter, Interviewer, Admin) with granular permission trees", "Candidate Profiles & Application History Tracking with timeline audits", "Interactive Interview Scheduling & Auto-notifications", "Secured with JWT and Method-Level Authorization (@PreAuthorize)"]',
  'https://github.com/hoangvietquang/interview-management-system',
  'https://interview-mgmt-demo.vercel.app',
  NULL,
  '{"architectureType": "Monolithic Layered Architecture (Controller -> Service -> Repository) with SPA React Frontend", "databaseDesign": "SQL Server relational model with foreign key constraints, candidate state tracking tables, and index-optimized candidate search queries.", "challenges": ["Ensuring interviewer scorecards remain completely private from recruiters until the interview round concludes.", "Complex multi-condition candidate queries (filtering by tech stack, GPA, graduation year, interview status)."], "solutions": ["Enforced method-level security with Spring Security SpEL expressions to validate user roles against candidate assessment statuses.", "Built JPA Specifications and dynamic query builders to compose efficient SQL Server queries without full table scans."]}',
  2
),
(
  'vehicle-warehouse',
  'Vehicle Warehouse Management',
  'backend',
  'A robust warehouse backend and tracking dashboard to monitor logistics and vehicles. Includes inventory validations, tracking items across multiple warehouses, and monitoring logs.',
  'Automated logistics and vehicle inventory platform built to maintain multi-warehouse stock integrity. Provides automated inventory reconciliation, employee operational audit trails, and RESTful webhooks for third-party transport partners.',
  '["Spring Boot", "React", "MySQL", "Hibernate", "Docker", "REST API"]',
  '["Real-time Vehicle Inventory & Multi-Warehouse Stock Auditing", "Interactive Charts for Monthly Shipping & Intake Statistics", "Employee Operational Logs & Performance Audits", "Automated RESTful API endpoints with input validation and rate-limiting"]',
  'https://github.com/hoangvietquang/vehicle-warehouse-mgmt',
  'https://vehicle-warehouse-demo.vercel.app',
  NULL,
  '{"architectureType": "Domain-Driven RESTful Service with Hibernate 2nd Level Cache", "databaseDesign": "MySQL schema with strict foreign keys, vehicle VIN uniqueness validations, and warehouse capacity constraints.", "challenges": ["Preventing concurrent warehouse transfers from exceeding physical storage limits during peak hours.", "Maintaining an unalterable audit log for sensitive vehicle status transitions."], "solutions": ["Implemented pessimistic row-level locking on warehouse capacity records during transfer commitments.", "Built dedicated audit event listeners using Hibernate interceptors to automatically capture timestamps and actor IDs."]}',
  3
),
(
  'library-management',
  'Library Management System',
  'javacore',
  'A database-normalized registry system for managing library contents, borrowers, and fine calculations. Structured with clean CRUD architecture and optimized indexing.',
  'A core database and backend application that manages cataloging, borrowing lifecycle, overdue fine computations, and member accounts. Emphasizes clean transactional boundaries and robust relational constraints.',
  '["Java Core", "Spring Boot", "MySQL", "JDBC", "Spring Data JPA"]',
  '["Book, Periodical & Digital Media Cataloging", "Borrower Account Registration & Active Borrowing Limits", "Automated Fine Calculation Engine & Overdue Reminders", "CRUD operations with transactional safety (@Transactional)"]',
  'https://github.com/hoangvietquang/library-management-system',
  NULL,
  NULL,
  '{"architectureType": "Layered Spring Data JPA Service with transactional safety boundaries", "databaseDesign": "3NF normalized schema in MySQL with cascade delete protections, indexed ISBN lookups, and fine balance triggers.", "challenges": ["Accurate overdue fine calculation across varying holiday calendars and borrower tiers.", "Preventing deadlocks during bulk end-of-day loan auditing."], "solutions": ["Engineered a deterministic calculation engine with customizable strategy pattern implementations.", "Batched overdue audits with chunked pagination to minimize lock contention on active borrower tables."]}',
  4
);

DELETE FROM skills;
INSERT INTO skills (name, level, category, display_order) VALUES
('Java Core (OOP, Stream API, Concurrency)', 92, 'backend', 1),
('Spring Boot 3 & Microservices', 88, 'backend', 2),
('Transactional Outbox & Event Architecture', 82, 'backend', 3),
('Spring Security & JWT Stateless Auth', 85, 'backend', 4),
('React 19 (Hooks, Router v7, Context)', 82, 'frontend', 5),
('TypeScript', 80, 'frontend', 6),
('Tailwind CSS v4 & Responsive UI', 88, 'frontend', 7),
('Modern JavaScript (ES6+)', 85, 'frontend', 8),
('MySQL 8.0 & PostgreSQL', 90, 'database', 9),
('Spring Data JPA & Hibernate ORM', 85, 'database', 10),
('SQL Server', 82, 'database', 11),
('Database Normalization & Query Tuning', 84, 'database', 12),
('Docker & Docker Compose', 82, 'tool', 13),
('Git & GitHub Collaboration', 88, 'tool', 14),
('Postman (API Testing & Mocking)', 90, 'tool', 15),
('Maven & Gradle Build Systems', 85, 'tool', 16);

DELETE FROM experiences;
INSERT INTO experiences (id, role, company, location, duration, type, description, technologies, highlights, display_order) VALUES
(
  'backend-team-lead',
  'Lead Backend Developer',
  'Hospital Appointment Booking System (OPCBS Capstone)',
  'Hanoi, Vietnam',
  'Mar 2024 - Jun 2024',
  'team',
  '["Spearheaded the backend architecture for an enterprise healthcare booking platform in a 4-member agile team.", "Structured microservices boundaries (Auth Service, Doctor Schedule Service, Appointment Booking Service) behind an API Gateway.", "Implemented the Transactional Outbox pattern with database event polling, ensuring eventual consistency without distributed 2PC locks.", "Designed normalized PostgreSQL 3NF schemas with index optimization, lowering schedule query latency by 40%.", "Led Git branching, code reviews, and managed Docker Compose setup for localized multi-container testing."]',
  '["Java 21", "Spring Boot 3", "Microservices", "PostgreSQL", "Docker", "JWT", "Outbox Pattern"]',
  '["Achieved top 5% project defense score (9.4/10) praised for clean layered architecture and resilience.", "Guaranteed zero transactional message loss between booking & notification services via Outbox Pattern."]',
  1
),
(
  'academic-internship',
  'Java Backend Developer (Coursework Internship)',
  'Enterprise Recruitment & Interview Management System',
  'Hanoi, Vietnam',
  'Sep 2023 - Jan 2024',
  'internship',
  '["Built a centralized interview scheduling and candidate tracking portal for technical hiring teams.", "Implemented role-based authorization ensuring interview questions and evaluations remain confidential until review stages.", "Wrote complex SQL Server queries, stored procedures, and JPA criteria specifications for multi-criteria candidate filtering.", "Authored comprehensive Postman API test collections and automated request validation logic."]',
  '["Java 17", "Spring Boot", "Spring Security", "JWT", "SQL Server", "RESTful API", "Postman"]',
  '["Engineered 25+ production-grade REST APIs supporting recruiter, candidate, and interviewer workflows.", "Secured application with stateless JWT filters and method-level security annotations (@PreAuthorize)."]',
  2
),
(
  'academic-labs',
  'Software Engineering Academic Labs & Research',
  'University Computer Science Department',
  'Hanoi, Vietnam',
  'Sep 2022 - Present',
  'academic',
  '["Deep-dived into Core Java internals: Memory management, Garbage Collection algorithms, Stream API, and Generics.", "Implemented classic GoF Design Patterns (Factory, Singleton, Observer, Strategy, Builder) in real-world scenarios.", "Configured JDBC connection pooling, Hibernate ORM caching strategies, and transaction boundary management.", "Practiced unit and integration testing with JUnit 5 and Mockito to verify service layer resilience."]',
  '["Java Core", "OOP & Design Patterns", "Multithreading", "Data Structures", "JDBC", "MySQL"]',
  '["Consistently earned Excellent marks across Core Java, Database Systems, and Software Architecture labs.", "Built high-concurrency simulation utilities applying Java threads, locks, and ConcurrentHashMap."]',
  3
),
(
  'freelance-exp',
  'Frontend & Full-Stack Developer',
  'Freelance & Startup Collaborations',
  'Remote',
  'Jan 2024 - Present',
  'freelance',
  '["Developed interactive, responsive client web applications with dynamic routing and state management.", "Bridged client-side interfaces with backend RESTful endpoints and serverless webhooks.", "Optimized bundle size, asset loading, and typography for seamless mobile and desktop cross-device rendering."]',
  '["React 19", "TypeScript", "Tailwind CSS", "Vite", "REST Integration", "Vercel"]',
  '["Delivered responsive portfolios and business landing pages with Google Lighthouse performance scores > 95/100.", "Created modular, reusable UI component systems with dark/light theme switching."]',
  4
);

DELETE FROM educations;
INSERT INTO educations (id, degree, institution, location, duration, gpa, honors, key_courses, achievements) VALUES
(
  'bachelor-degree',
  'Bachelor of Software Engineering (Final-Year Student)',
  'University of Engineering and Technology / FPT University',
  'Hanoi, Vietnam',
  '2022 - 2026 (Expected Graduation)',
  '3.4 / 4.0 (Very Good Academic Standing)',
  'Top 10% Academic Semester Honors',
  '["Software Architecture & Design Patterns", "Data Structures & Algorithms", "Relational Database Management Systems (RDBMS)", "Object-Oriented Analysis & Design (OOAD)", "Distributed Systems & Microservices", "Computer Networks & Network Security", "Operating Systems & Concurrent Programming"]',
  '["Maintained high academic standing with major focus on backend enterprise systems and distributed architectures.", "Active participant in University Coding Contests, Hackathons, and Technical Developer Workshops.", "Selected as Team Lead across multiple core software project courses for agile coordination and code quality."]'
);

DELETE FROM certifications;
INSERT INTO certifications (id, title, issuer, issue_date, credential_url, status, display_order) VALUES
('java-core', 'Java Programming Masterclass', 'Udemy Academic Program', 'Dec 2023', 'https://udemy.com/certificate/placeholder-java', 'active', 1),
('spring-boot', 'Spring Framework & Spring Boot Developer', 'Baeldung Enterprise Academy', 'Jul 2024', 'https://baeldung.com/certificate/placeholder-spring', 'active', 2),
('sql', 'SQL (Advanced) Certification', 'HackerRank Testing Center', 'Apr 2024', 'https://hackerrank.com/certificates/placeholder-sql', 'active', 3),
('toeic', 'TOEIC Listening & Reading Standard Test', 'IIG Vietnam Testing (Target Goal)', 'Upcoming (Q3 2026)', NULL, 'upcoming', 4);

DELETE FROM timeline_items;
INSERT INTO timeline_items (id, title, subtitle, period_date, description, type, display_order) VALUES
('1', 'Software Engineering Major', 'Final-Year University Student', '2022 - Present', 'Acquired strong foundational knowledge in Software Architecture, Data Structures & Algorithms, Object-Oriented Programming, and Database Management Systems. Maintaining a strong academic track record.', 'edu', 1),
('2', 'Deep Dive into Java Core', 'OOP, Collections, Stream API', 'Late 2023', 'Mastered Core Java fundamentals, concurrency control, advanced memory management, Stream APIs, and Exception Handling, cementing a strong backend-first programming mindset.', 'tech', 2),
('3', 'Spring Boot Ecosystem', 'Restful API & Microservices', 'Mid 2024', 'Learned to build enterprise-ready REST APIs. Gained expertise in Spring Data JPA/Hibernate, database schema migrations, JWT authorization protocols, and dependency injections.', 'tech', 3),
('4', 'Modern Frontend with React', 'React, TypeScript, Styling', 'Late 2024', 'Expanded full-stack skills by building SPA UI. Learned state management (Context, Redux), React Router routing, custom hooks, and utility-first styling with TailwindCSS.', 'tech', 4),
('5', 'Internship & Fresher Pursuit', 'Java Backend / Full Stack Developer', '2026', 'Actively searching for an internship or fresher role in backend development or full-stack software engineering to contribute to real-world applications and learn clean coding standards in production.', 'goal', 5);
