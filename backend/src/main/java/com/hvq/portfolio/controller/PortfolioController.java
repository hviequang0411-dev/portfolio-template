package com.hvq.portfolio.controller;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PortfolioController {

    private final JdbcTemplate jdbcTemplate;
    private final ObjectMapper objectMapper;

    public PortfolioController(JdbcTemplate jdbcTemplate, ObjectMapper objectMapper) {
        this.jdbcTemplate = jdbcTemplate;
        this.objectMapper = objectMapper;
    }

    public record ContactRequest(
            @NotBlank(message = "Full name is required") String name,
            @NotBlank(message = "Email is required") @Email(message = "Invalid email format") String email,
            @NotBlank(message = "Subject is required") String subject,
            @NotBlank(message = "Message is required") @Size(min = 10, message = "Message must be at least 10 characters") String message
    ) {}

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> health() {
        Integer dbUp = jdbcTemplate.queryForObject("SELECT 1", Integer.class);
        Map<String, Object> body = new LinkedHashMap<>();
        body.put("status", dbUp != null && dbUp == 1 ? "UP" : "DOWN");
        body.put("database", "MySQL 8.0");
        body.put("schema", "portfolio_db");
        return ResponseEntity.ok(body);
    }

    @GetMapping("/projects")
    public ResponseEntity<List<Map<String, Object>>> getProjects() {
        String sql = """
                SELECT id, title, category, description, long_description, tech_stack, features,
                       github_link, live_link, image, architecture_details
                FROM projects
                ORDER BY display_order ASC
                """;
        List<Map<String, Object>> projects = jdbcTemplate.query(sql, (rs, rowNum) -> {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("id", rs.getString("id"));
            item.put("title", rs.getString("title"));
            item.put("category", rs.getString("category"));
            item.put("description", rs.getString("description"));
            item.put("longDescription", rs.getString("long_description"));
            item.put("techStack", parseJsonList(rs.getString("tech_stack")));
            item.put("features", parseJsonList(rs.getString("features")));
            item.put("githubLink", rs.getString("github_link"));
            item.put("liveLink", rs.getString("live_link"));
            item.put("image", rs.getString("image"));
            item.put("architectureDetails", parseJsonMap(rs.getString("architecture_details")));
            return item;
        });
        return ResponseEntity.ok(projects);
    }

    @GetMapping("/skills")
    public ResponseEntity<List<Map<String, Object>>> getSkills() {
        String sql = "SELECT name, level, category FROM skills ORDER BY display_order ASC";
        List<Map<String, Object>> skills = jdbcTemplate.query(sql, (rs, rowNum) -> {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("name", rs.getString("name"));
            item.put("level", rs.getInt("level"));
            item.put("category", rs.getString("category"));
            return item;
        });
        return ResponseEntity.ok(skills);
    }

    @GetMapping("/experiences")
    public ResponseEntity<List<Map<String, Object>>> getExperiences() {
        String sql = """
                SELECT id, role, company, location, duration, type, description, technologies, highlights
                FROM experiences
                ORDER BY display_order ASC
                """;
        List<Map<String, Object>> experiences = jdbcTemplate.query(sql, (rs, rowNum) -> {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("id", rs.getString("id"));
            item.put("role", rs.getString("role"));
            item.put("company", rs.getString("company"));
            item.put("location", rs.getString("location"));
            item.put("duration", rs.getString("duration"));
            item.put("type", rs.getString("type"));
            item.put("description", parseJsonList(rs.getString("description")));
            item.put("technologies", parseJsonList(rs.getString("technologies")));
            item.put("highlights", parseJsonList(rs.getString("highlights")));
            return item;
        });
        return ResponseEntity.ok(experiences);
    }

    @GetMapping("/educations")
    public ResponseEntity<List<Map<String, Object>>> getEducations() {
        String sql = """
                SELECT id, degree, institution, location, duration, gpa, honors, key_courses, achievements
                FROM educations
                """;
        List<Map<String, Object>> educations = jdbcTemplate.query(sql, (rs, rowNum) -> {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("id", rs.getString("id"));
            item.put("degree", rs.getString("degree"));
            item.put("institution", rs.getString("institution"));
            item.put("location", rs.getString("location"));
            item.put("duration", rs.getString("duration"));
            item.put("gpa", rs.getString("gpa"));
            item.put("honors", rs.getString("honors"));
            item.put("keyCourses", parseJsonList(rs.getString("key_courses")));
            item.put("achievements", parseJsonList(rs.getString("achievements")));
            return item;
        });
        return ResponseEntity.ok(educations);
    }

    @GetMapping("/certifications")
    public ResponseEntity<List<Map<String, Object>>> getCertifications() {
        String sql = """
                SELECT id, title, issuer, issue_date, credential_url, status
                FROM certifications
                ORDER BY display_order ASC
                """;
        List<Map<String, Object>> certs = jdbcTemplate.query(sql, (rs, rowNum) -> {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("id", rs.getString("id"));
            item.put("title", rs.getString("title"));
            item.put("issuer", rs.getString("issuer"));
            item.put("date", rs.getString("issue_date"));
            item.put("credentialUrl", rs.getString("credential_url"));
            item.put("status", rs.getString("status"));
            return item;
        });
        return ResponseEntity.ok(certs);
    }

    @GetMapping("/timeline")
    public ResponseEntity<List<Map<String, Object>>> getTimeline() {
        String sql = """
                SELECT id, title, subtitle, period_date, description, type
                FROM timeline_items
                ORDER BY display_order ASC
                """;
        List<Map<String, Object>> items = jdbcTemplate.query(sql, (rs, rowNum) -> {
            Map<String, Object> item = new LinkedHashMap<>();
            item.put("id", rs.getString("id"));
            item.put("title", rs.getString("title"));
            item.put("subtitle", rs.getString("subtitle"));
            item.put("date", rs.getString("period_date"));
            item.put("description", rs.getString("description"));
            item.put("type", rs.getString("type"));
            return item;
        });
        return ResponseEntity.ok(items);
    }

    @GetMapping("/resume")
    public ResponseEntity<Map<String, Object>> getResume() {
        Map<String, Object> resume = new LinkedHashMap<>();
        resume.put("projects", getProjects().getBody());
        resume.put("skills", getSkills().getBody());
        resume.put("experiences", getExperiences().getBody());
        resume.put("educations", getEducations().getBody());
        resume.put("certifications", getCertifications().getBody());
        return ResponseEntity.ok(resume);
    }

    @PostMapping("/contact")
    public ResponseEntity<Map<String, Object>> submitContact(@Valid @RequestBody ContactRequest request) {
        String sql = "INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)";
        jdbcTemplate.update(sql, request.name(), request.email(), request.subject(), request.message());

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("status", "SUCCESS");
        response.put("message", "Message saved to MySQL database");
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    private List<String> parseJsonList(String json) {
        if (json == null || json.isBlank()) {
            return List.of();
        }
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return List.of();
        }
    }

    private Map<String, Object> parseJsonMap(String json) {
        if (json == null || json.isBlank()) {
            return null;
        }
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return null;
        }
    }
}
