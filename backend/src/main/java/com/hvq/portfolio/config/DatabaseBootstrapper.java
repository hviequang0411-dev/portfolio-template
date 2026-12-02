package com.hvq.portfolio.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.init.ResourceDatabasePopulator;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.util.List;

/**
 * Automatically creates all 7 MySQL tables if missing and seeds initial rows
 * ONLY when tables are empty — preserving any manual edits made via DBeaver.
 */
@Component
public class DatabaseBootstrapper implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DatabaseBootstrapper.class);

    private final DataSource dataSource;
    private final JdbcTemplate jdbcTemplate;

    public DatabaseBootstrapper(DataSource dataSource, JdbcTemplate jdbcTemplate) {
        this.dataSource = dataSource;
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void run(ApplicationArguments args) {
        try {
            // 1. Ensure all 7 tables exist (safe CREATE TABLE IF NOT EXISTS)
            ResourceDatabasePopulator schemaPopulator = new ResourceDatabasePopulator(
                    new ClassPathResource("db/schema.sql")
            );
            schemaPopulator.setContinueOnError(true);
            schemaPopulator.execute(dataSource);

            // 2. Seed primary keyed tables idempotently (INSERT IGNORE) only if projects or timeline_items is empty
            Integer projectCount = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM projects", Integer.class);
            Integer timelineCount = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM timeline_items", Integer.class);
            if ((projectCount == null || projectCount == 0) || (timelineCount == null || timelineCount == 0)) {
                ResourceDatabasePopulator seedPopulator = new ResourceDatabasePopulator(
                        new ClassPathResource("db/seed.sql")
                );
                seedPopulator.setContinueOnError(true);
                seedPopulator.execute(dataSource);
                log.info("Bootstrapped initial portfolio rows into MySQL database.");
            }

            // 3. Seed skills table ONLY when completely empty (auto_increment primary key)
            Integer skillCount = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM skills", Integer.class);
            if (skillCount == null || skillCount == 0) {
                seedDefaultSkills();
                log.info("Bootstrapped default skills rows into MySQL database.");
            }
        } catch (Exception ex) {
            log.warn("Database bootstrap check encountered an issue: {}", ex.getMessage());
        }
    }

    private void seedDefaultSkills() {
        List<Object[]> rows = List.of(
                new Object[]{"Java Core (OOP, Stream API, Concurrency)", 92, "backend", 1},
                new Object[]{"Spring Boot 3 & Microservices", 88, "backend", 2},
                new Object[]{"Transactional Outbox & Event Architecture", 82, "backend", 3},
                new Object[]{"Spring Security & JWT Stateless Auth", 85, "backend", 4},
                new Object[]{"React 19 (Hooks, Router v7, Context)", 82, "frontend", 5},
                new Object[]{"TypeScript", 80, "frontend", 6},
                new Object[]{"Tailwind CSS v4 & Responsive UI", 88, "frontend", 7},
                new Object[]{"Modern JavaScript (ES6+)", 85, "frontend", 8},
                new Object[]{"MySQL 8.0 & PostgreSQL", 90, "database", 9},
                new Object[]{"Spring Data JPA & Hibernate ORM", 85, "database", 10},
                new Object[]{"SQL Server", 82, "database", 11},
                new Object[]{"Database Normalization & Query Tuning", 84, "database", 12},
                new Object[]{"Docker & Docker Compose", 82, "tool", 13},
                new Object[]{"Git & GitHub Collaboration", 88, "tool", 14},
                new Object[]{"Postman (API Testing & Mocking)", 90, "tool", 15},
                new Object[]{"Maven & Gradle Build Systems", 85, "tool", 16}
        );
        jdbcTemplate.batchUpdate(
                "INSERT INTO skills (name, level, category, display_order) VALUES (?, ?, ?, ?)",
                rows
        );
    }
}
