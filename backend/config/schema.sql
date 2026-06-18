-- CodeTrack Database Schema
-- Run this file to initialize the database

CREATE DATABASE IF NOT EXISTS codetrack_db;
USE codetrack_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  profile_image VARCHAR(500) DEFAULT NULL,
  bio TEXT DEFAULT NULL,
  experience_level ENUM('beginner', 'intermediate', 'advanced', 'expert') DEFAULT 'beginner',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Coding profiles table
CREATE TABLE IF NOT EXISTS coding_profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  platform ENUM('leetcode', 'codechef', 'codeforces') NOT NULL,
  username VARCHAR(100) NOT NULL,
  profile_url VARCHAR(500) DEFAULT NULL,
  problems_solved INT DEFAULT 0,
  rating INT DEFAULT 0,
  contests_participated INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_platform (user_id, platform)
);

-- Progress tracking table
CREATE TABLE IF NOT EXISTS progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  platform ENUM('leetcode', 'codechef', 'codeforces', 'general') DEFAULT 'general',
  problems_solved INT DEFAULT 0,
  rating INT DEFAULT 0,
  date DATE NOT NULL,
  notes VARCHAR(500) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Goals table
CREATE TABLE IF NOT EXISTS goals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT DEFAULT NULL,
  target INT NOT NULL,
  completed INT DEFAULT 0,
  category ENUM('problems', 'rating', 'contests', 'streak', 'other') DEFAULT 'problems',
  deadline DATE DEFAULT NULL,
  is_achieved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Notes table
CREATE TABLE IF NOT EXISTS notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  topic ENUM('arrays', 'strings', 'linked-list', 'trees', 'graphs', 'dynamic-programming', 'sorting', 'searching', 'math', 'other') DEFAULT 'other',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Topic analysis table
CREATE TABLE IF NOT EXISTS topic_progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  topic ENUM('arrays', 'strings', 'linked-list', 'trees', 'graphs', 'dynamic-programming', 'sorting', 'searching', 'math', 'other') NOT NULL,
  problems_solved INT DEFAULT 0,
  total_problems INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_topic (user_id, topic)
);
