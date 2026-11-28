CREATE DATABASE IF NOT EXISTS web_dev_academy
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE web_dev_academy;

-- Users
CREATE TABLE IF NOT EXISTS users (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    name          VARCHAR(100) NOT NULL,
    username      VARCHAR(50)  NOT NULL UNIQUE,
    email         VARCHAR(255) NOT NULL UNIQUE,
    phone         VARCHAR(20)  DEFAULT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role          ENUM('student','instructor','moderator','admin') NOT NULL DEFAULT 'student',
    is_active     BOOLEAN      NOT NULL DEFAULT TRUE,
    profile_image VARCHAR(500) DEFAULT NULL,
    domains       JSON         DEFAULT NULL,
    created_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP    DEFAULT NULL,
    INDEX idx_email (email),
    INDEX idx_username (username)
) ENGINE=InnoDB;

-- Submissions
CREATE TABLE IF NOT EXISTS submissions (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    user_id       INT          NOT NULL,
    task_id       INT          NOT NULL,
    class_number  INT          NOT NULL,
    file_name     VARCHAR(255) DEFAULT NULL,
    file_size     VARCHAR(50)  DEFAULT NULL,
    notes         TEXT         DEFAULT NULL,
    marks         INT          DEFAULT 0,
    status        VARCHAR(20)  DEFAULT 'Graded',
    feedback      TEXT         DEFAULT NULL,
    graded_by     INT          DEFAULT NULL,
    created_at    TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY uniq_submission (user_id, task_id, class_number)
) ENGINE=InnoDB;

-- Reviews
CREATE TABLE IF NOT EXISTS reviews (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT          NOT NULL,
    name        VARCHAR(100) NOT NULL,
    track       VARCHAR(100) DEFAULT NULL,
    rating      DECIMAL(2,1) NOT NULL DEFAULT 5.0,
    description TEXT         NOT NULL,
    image_url   VARCHAR(500) DEFAULT NULL,
    video_url   VARCHAR(500) DEFAULT NULL,
    created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Quiz Scores
CREATE TABLE IF NOT EXISTS quiz_scores (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    user_id    INT          NOT NULL,
    domain     VARCHAR(100) NOT NULL,
    correct    INT          NOT NULL DEFAULT 0,
    total      INT          NOT NULL DEFAULT 5,
    points     INT          NOT NULL DEFAULT 0,
    updated_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY uniq_quiz (user_id, domain)
) ENGINE=InnoDB;

-- Bookmarks
CREATE TABLE IF NOT EXISTS bookmarks (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    user_id    INT          NOT NULL,
    task_key   VARCHAR(100) NOT NULL,
    created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY uniq_bookmark (user_id, task_key)
) ENGINE=InnoDB;

-- Notes
CREATE TABLE IF NOT EXISTS notes (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    user_id    INT          NOT NULL,
    task_key   VARCHAR(100) NOT NULL,
    content    TEXT         NOT NULL,
    updated_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY uniq_note (user_id, task_key)
) ENGINE=InnoDB;

-- Contact Messages
CREATE TABLE IF NOT EXISTS contact_messages (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(255) NOT NULL,
    subject    VARCHAR(200) DEFAULT NULL,
    message    TEXT         NOT NULL,
    status     ENUM('new','in_progress','resolved') NOT NULL DEFAULT 'new',
    created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- OTPs
CREATE TABLE IF NOT EXISTS otps (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    email      VARCHAR(255) NOT NULL,
    code_hash  VARCHAR(255) NOT NULL,
    type       VARCHAR(10)  DEFAULT 'otp',
    expires_at TIMESTAMP    NOT NULL,
    used       BOOLEAN      DEFAULT FALSE,
    created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email_type (email, type)
) ENGINE=InnoDB;
