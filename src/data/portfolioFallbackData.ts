import type { Project, Skill, Experience, EducationItem, Certification, TimelineItem } from '../types';

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: 'opcbs-hospital-booking',
    title: 'OPCBS - Hospital Appointment Booking Microservices',
    category: 'microservices',
    description:
      'An enterprise healthcare appointment booking platform powered by JHipster and Spring Boot Microservices architecture. Integrates the Transactional Outbox pattern for reliable async messaging, JWT security, and multi-tenant doctor-patient scheduling.',
    longDescription:
      'OPCBS is an enterprise healthcare management ecosystem engineered to handle peak hospital scheduling loads without service downtime. Built on Java 21 and Spring Boot 3, it decouples user authentication and appointment booking domains behind a high-performance Spring Cloud Gateway, guaranteeing message delivery via the Transactional Outbox pattern.',
    techStack: ['Java 21', 'Spring Boot 3', 'Microservices', 'Outbox Pattern', 'Docker', 'PostgreSQL', 'JWT', 'Spring Cloud Gateway'],
    features: [
      'Decoupled Auth & Booking Microservices with centralized Spring Cloud Gateway',
      'Transactional Outbox Pattern guaranteeing at-least-once message delivery without distributed 2PC',
      'Doctor Profiles, Clinic Schedule Management & Real-time Slots',
      'Stateless JWT Authentication with role-based security filters',
      'Containerized with Docker & Docker Compose multi-service orchestration',
    ],
    architectureDetails: {
      architectureType: 'Microservices with Spring Cloud Gateway & Transactional Outbox Pattern',
      databaseDesign:
        'PostgreSQL 3NF normalized schema with partial indexes on doctor appointment slots and composite unique constraints preventing double booking.',
      challenges: [
        'Dual-write race condition: Creating an appointment while ensuring the notification event is delivered without distributed transaction bottlenecks.',
        'High concurrency slot reservation: Preventing two patients from reserving the same doctor time-slot simultaneously.',
      ],
      solutions: [
        'Adopted the Transactional Outbox pattern where appointment record and event message are written to PostgreSQL inside the same atomic ACID transaction.',
        'Employed optimistic locking with version fields and unique database constraints on (doctor_id, date, start_time) to eliminate booking collisions.',
      ],
      workflow: [
        { step: 1, title: 'Client Request via Gateway', description: 'Patient submits booking payload to Spring Cloud Gateway with bearer JWT authorization header.' },
        { step: 2, title: 'Atomic Outbox Insertion', description: 'Booking Service verifies doctor availability and inserts Appointment record + Outbox Event in a single local database transaction.' },
        { step: 3, title: 'Async Event Dispatcher', description: 'Scheduled polling worker fetches unpublished outbox records and sends payload to Notification service with guaranteed delivery.' },
        { step: 4, title: 'Status Update & Confirmation', description: 'Upon acknowledgment, outbox status transitions to PUBLISHED and user receives confirmation response.' },
      ],
    },
    githubLink: 'https://github.com/hoangvietquang/opcbs-jhipster-microservices',
    liveLink: 'https://opcbs-demo.vercel.app',
  },
  {
    id: 'interview-management',
    title: 'Interview Management System',
    category: 'fullstack',
    description:
      'A full-stack enterprise web application designed to streamline the recruitment process. Features role-based access control, schedules candidate interviews, and supports candidate tracking across various stages.',
    longDescription:
      'A corporate recruitment platform that streamlines candidate evaluation and interview coordination. Connects HR recruiters, interviewers, and system administrators with fine-grained access policies, automated reminder pipelines, and real-time candidate scorecards.',
    techStack: ['Spring Boot', 'React', 'SQL Server', 'Spring Security', 'JWT', 'Tailwind CSS'],
    features: [
      'User Management (Recruiter, Interviewer, Admin) with granular permission trees',
      'Candidate Profiles & Application History Tracking with timeline audits',
      'Interactive Interview Scheduling & Auto-notifications',
      'Secured with JWT and Method-Level Authorization (@PreAuthorize)',
    ],
    architectureDetails: {
      architectureType: 'Monolithic Layered Architecture (Controller -> Service -> Repository) with SPA React Frontend',
      databaseDesign:
        'SQL Server relational model with foreign key constraints, candidate state tracking tables, and index-optimized candidate search queries.',
      challenges: [
        'Ensuring interviewer scorecards remain completely private from recruiters until the interview round concludes.',
        'Complex multi-condition candidate queries (filtering by tech stack, GPA, graduation year, interview status).',
      ],
      solutions: [
        'Enforced method-level security with Spring Security SpEL expressions to validate user roles against candidate assessment statuses.',
        'Built JPA Specifications and dynamic query builders to compose efficient SQL Server queries without full table scans.',
      ],
    },
    githubLink: 'https://github.com/hoangvietquang/interview-management-system',
    liveLink: 'https://interview-mgmt-demo.vercel.app',
  },
  {
    id: 'vehicle-warehouse',
    title: 'Vehicle Warehouse Management',
    category: 'backend',
    description:
      'A robust warehouse backend and tracking dashboard to monitor logistics and vehicles. Includes inventory validations, tracking items across multiple warehouses, and monitoring logs.',
    longDescription:
      'Automated logistics and vehicle inventory platform built to maintain multi-warehouse stock integrity. Provides automated inventory reconciliation, employee operational audit trails, and RESTful webhooks for third-party transport partners.',
    techStack: ['Spring Boot', 'React', 'MySQL', 'Hibernate', 'Docker', 'REST API'],
    features: [
      'Real-time Vehicle Inventory & Multi-Warehouse Stock Auditing',
      'Interactive Charts for Monthly Shipping & Intake Statistics',
      'Employee Operational Logs & Performance Audits',
      'Automated RESTful API endpoints with input validation and rate-limiting',
    ],
    architectureDetails: {
      architectureType: 'Domain-Driven RESTful Service with Hibernate 2nd Level Cache',
      databaseDesign: 'MySQL schema with strict foreign keys, vehicle VIN uniqueness validations, and warehouse capacity constraints.',
      challenges: [
        'Preventing concurrent warehouse transfers from exceeding physical storage limits during peak hours.',
        'Maintaining an unalterable audit log for sensitive vehicle status transitions.',
      ],
      solutions: [
        'Implemented pessimistic row-level locking on warehouse capacity records during transfer commitments.',
        'Built dedicated audit event listeners using Hibernate interceptors to automatically capture timestamps and actor IDs.',
      ],
    },
    githubLink: 'https://github.com/hoangvietquang/vehicle-warehouse-mgmt',
    liveLink: 'https://vehicle-warehouse-demo.vercel.app',
  },
  {
    id: 'library-management',
    title: 'Library Management System',
    category: 'javacore',
    description:
      'A database-normalized registry system for managing library contents, borrowers, and fine calculations. Structured with clean CRUD architecture and optimized indexing.',
    longDescription:
      'A core database and backend application that manages cataloging, borrowing lifecycle, overdue fine computations, and member accounts. Emphasizes clean transactional boundaries and robust relational constraints.',
    techStack: ['Java Core', 'Spring Boot', 'MySQL', 'JDBC', 'Spring Data JPA'],
    features: [
      'Book, Periodical & Digital Media Cataloging',
      'Borrower Account Registration & Active Borrowing Limits',
      'Automated Fine Calculation Engine & Overdue Reminders',
      'CRUD operations with transactional safety (@Transactional)',
    ],
    architectureDetails: {
      architectureType: 'Layered Spring Data JPA Service with transactional safety boundaries',
      databaseDesign: '3NF normalized schema in MySQL with cascade delete protections, indexed ISBN lookups, and fine balance triggers.',
      challenges: [
        'Accurate overdue fine calculation across varying holiday calendars and borrower tiers.',
        'Preventing deadlocks during bulk end-of-day loan auditing.',
      ],
      solutions: [
        'Engineered a deterministic calculation engine with customizable strategy pattern implementations.',
        'Batched overdue audits with chunked pagination to minimize lock contention on active borrower tables.',
      ],
    },
    githubLink: 'https://github.com/hoangvietquang/library-management-system',
  },
];

export const FALLBACK_SKILLS: Skill[] = [
  { name: 'Java Core (OOP, Stream API, Concurrency)', level: 92, category: 'backend' },
  { name: 'Spring Boot 3 & Microservices', level: 88, category: 'backend' },
  { name: 'Transactional Outbox & Event Architecture', level: 82, category: 'backend' },
  { name: 'Spring Security & JWT Stateless Auth', level: 85, category: 'backend' },
  { name: 'React 19 (Hooks, Router v7, Context)', level: 82, category: 'frontend' },
  { name: 'TypeScript', level: 80, category: 'frontend' },
  { name: 'Tailwind CSS v4 & Responsive UI', level: 88, category: 'frontend' },
  { name: 'Modern JavaScript (ES6+)', level: 85, category: 'frontend' },
  { name: 'MySQL 8.0 & PostgreSQL', level: 90, category: 'database' },
  { name: 'Spring Data JPA & Hibernate ORM', level: 85, category: 'database' },
  { name: 'SQL Server', level: 82, category: 'database' },
  { name: 'Database Normalization & Query Tuning', level: 84, category: 'database' },
  { name: 'Docker & Docker Compose', level: 82, category: 'tool' },
  { name: 'Git & GitHub Collaboration', level: 88, category: 'tool' },
  { name: 'Postman (API Testing & Mocking)', level: 90, category: 'tool' },
  { name: 'Maven & Gradle Build Systems', level: 85, category: 'tool' },
];

export const FALLBACK_EXPERIENCES: Experience[] = [
  {
    id: 'backend-team-lead',
    role: 'Lead Backend Developer',
    company: 'Hospital Appointment Booking System (OPCBS Capstone)',
    location: 'Hanoi, Vietnam',
    duration: 'Mar 2024 - Jun 2024',
    type: 'team',
    technologies: ['Java 21', 'Spring Boot 3', 'Microservices', 'PostgreSQL', 'Docker', 'JWT', 'Outbox Pattern'],
    highlights: [
      'Achieved top 5% project defense score (9.4/10) praised for clean layered architecture and resilience.',
      'Guaranteed zero transactional message loss between booking & notification services via Outbox Pattern.',
    ],
    description: [
      'Spearheaded the backend architecture for an enterprise healthcare booking platform in a 4-member agile team.',
      'Structured microservices boundaries (Auth Service, Doctor Schedule Service, Appointment Booking Service) behind an API Gateway.',
      'Implemented the Transactional Outbox pattern with database event polling, ensuring eventual consistency without distributed 2PC locks.',
      'Designed normalized PostgreSQL 3NF schemas with index optimization, lowering schedule query latency by 40%.',
      'Led Git branching, code reviews, and managed Docker Compose setup for localized multi-container testing.',
    ],
  },
  {
    id: 'academic-internship',
    role: 'Java Backend Developer (Coursework Internship)',
    company: 'Enterprise Recruitment & Interview Management System',
    location: 'Hanoi, Vietnam',
    duration: 'Sep 2023 - Jan 2024',
    type: 'internship',
    technologies: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'SQL Server', 'RESTful API', 'Postman'],
    highlights: [
      'Engineered 25+ production-grade REST APIs supporting recruiter, candidate, and interviewer workflows.',
      'Secured application with stateless JWT filters and method-level security annotations (@PreAuthorize).',
    ],
    description: [
      'Built a centralized interview scheduling and candidate tracking portal for technical hiring teams.',
      'Implemented role-based authorization ensuring interview questions and evaluations remain confidential until review stages.',
      'Wrote complex SQL Server queries, stored procedures, and JPA criteria specifications for multi-criteria candidate filtering.',
      'Authored comprehensive Postman API test collections and automated request validation logic.',
    ],
  },
  {
    id: 'academic-labs',
    role: 'Software Engineering Academic Labs & Research',
    company: 'University Computer Science Department',
    location: 'Hanoi, Vietnam',
    duration: 'Sep 2022 - Present',
    type: 'academic',
    technologies: ['Java Core', 'OOP & Design Patterns', 'Multithreading', 'Data Structures', 'JDBC', 'MySQL'],
    highlights: [
      'Consistently earned Excellent marks across Core Java, Database Systems, and Software Architecture labs.',
      'Built high-concurrency simulation utilities applying Java threads, locks, and ConcurrentHashMap.',
    ],
    description: [
      'Deep-dived into Core Java internals: Memory management, Garbage Collection algorithms, Stream API, and Generics.',
      'Implemented classic GoF Design Patterns (Factory, Singleton, Observer, Strategy, Builder) in real-world scenarios.',
      'Configured JDBC connection pooling, Hibernate ORM caching strategies, and transaction boundary management.',
      'Practiced unit and integration testing with JUnit 5 and Mockito to verify service layer resilience.',
    ],
  },
  {
    id: 'freelance-exp',
    role: 'Frontend & Full-Stack Developer',
    company: 'Freelance & Startup Collaborations',
    location: 'Remote',
    duration: 'Jan 2024 - Present',
    type: 'freelance',
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'REST Integration', 'Vercel'],
    highlights: [
      'Delivered responsive portfolios and business landing pages with Google Lighthouse performance scores > 95/100.',
      'Created modular, reusable UI component systems with dark/light theme switching.',
    ],
    description: [
      'Developed interactive, responsive client web applications with dynamic routing and state management.',
      'Bridged client-side interfaces with backend RESTful endpoints and serverless webhooks.',
      'Optimized bundle size, asset loading, and typography for seamless mobile and desktop cross-device rendering.',
    ],
  },
];

export const FALLBACK_EDUCATIONS: EducationItem[] = [
  {
    id: 'bachelor-degree',
    degree: 'Bachelor of Software Engineering (Final-Year Student)',
    institution: 'University of Engineering and Technology / FPT University',
    location: 'Hanoi, Vietnam',
    duration: '2022 - 2026 (Expected Graduation)',
    gpa: '3.4 / 4.0 (Very Good Academic Standing)',
    honors: 'Top 10% Academic Semester Honors',
    keyCourses: [
      'Software Architecture & Design Patterns',
      'Data Structures & Algorithms',
      'Relational Database Management Systems (RDBMS)',
      'Object-Oriented Analysis & Design (OOAD)',
      'Distributed Systems & Microservices',
      'Computer Networks & Network Security',
      'Operating Systems & Concurrent Programming',
    ],
    achievements: [
      'Maintained high academic standing with major focus on backend enterprise systems and distributed architectures.',
      'Active participant in University Coding Contests, Hackathons, and Technical Developer Workshops.',
      'Selected as Team Lead across multiple core software project courses for agile coordination and code quality.',
    ],
  },
];

export const FALLBACK_CERTIFICATIONS: Certification[] = [
  {
    id: 'java-core',
    title: 'Java Programming Masterclass',
    issuer: 'Udemy Academic Program',
    date: 'Dec 2023',
    status: 'active',
    credentialUrl: 'https://udemy.com/certificate/placeholder-java',
  },
  {
    id: 'spring-boot',
    title: 'Spring Framework & Spring Boot Developer',
    issuer: 'Baeldung Enterprise Academy',
    date: 'Jul 2024',
    status: 'active',
    credentialUrl: 'https://baeldung.com/certificate/placeholder-spring',
  },
  {
    id: 'sql',
    title: 'SQL (Advanced) Certification',
    issuer: 'HackerRank Testing Center',
    date: 'Apr 2024',
    status: 'active',
    credentialUrl: 'https://hackerrank.com/certificates/placeholder-sql',
  },
  {
    id: 'toeic',
    title: 'TOEIC Listening & Reading Standard Test',
    issuer: 'IIG Vietnam Testing (Target Goal)',
    date: 'Upcoming (Q3 2026)',
    status: 'upcoming',
  },
];

export const FALLBACK_TIMELINE: TimelineItem[] = [
  {
    id: '1',
    title: 'Software Engineering Major',
    subtitle: 'Final-Year University Student',
    date: '2022 - Present',
    description:
      'Acquired strong foundational knowledge in Software Architecture, Data Structures & Algorithms, Object-Oriented Programming, and Database Management Systems. Maintaining a strong academic track record.',
    type: 'edu',
  },
  {
    id: '2',
    title: 'Deep Dive into Java Core',
    subtitle: 'OOP, Collections, Stream API',
    date: 'Late 2023',
    description:
      'Mastered Core Java fundamentals, concurrency control, advanced memory management, Stream APIs, and Exception Handling, cementing a strong backend-first programming mindset.',
    type: 'tech',
  },
  {
    id: '3',
    title: 'Spring Boot Ecosystem',
    subtitle: 'Restful API & Microservices',
    date: 'Mid 2024',
    description:
      'Learned to build enterprise-ready REST APIs. Gained expertise in Spring Data JPA/Hibernate, database schema migrations, JWT authorization protocols, and dependency injections.',
    type: 'tech',
  },
  {
    id: '4',
    title: 'Modern Frontend with React',
    subtitle: 'React, TypeScript, Styling',
    date: 'Late 2024',
    description:
      'Expanded full-stack skills by building SPA UI. Learned state management (Context, Redux), React Router routing, custom hooks, and utility-first styling with TailwindCSS.',
    type: 'tech',
  },
  {
    id: '5',
    title: 'Internship & Fresher Pursuit',
    subtitle: 'Java Backend / Full Stack Developer',
    date: '2026',
    description:
      'Actively searching for an internship or fresher role in backend development or full-stack software engineering to contribute to real-world applications and learn clean coding standards in production.',
    type: 'goal',
  },
];
