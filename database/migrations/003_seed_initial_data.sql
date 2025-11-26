-- Seed initial data for users table
-- NOTE: In a real application, 'password_hash' should be a securely hashed password (e.g., using bcrypt).
-- This is a placeholder for demonstration purposes.

INSERT INTO users (email, password_hash, username, role, is_active) VALUES
('admin@example.com', 'admin_hashed_password', 'admin', 'admin', TRUE),
('user@example.com', 'user_hashed_password', 'normaluser', 'user', TRUE);
