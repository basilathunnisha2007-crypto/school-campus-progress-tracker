CREATE DATABASE schooltracker;

USE schooltracker;

CREATE TABLE students(
id INT PRIMARY KEY AUTO_INCREMENT,
name VARCHAR(100),
email VARCHAR(100),
password VARCHAR(100)
);

CREATE TABLE faculty(
id INT PRIMARY KEY AUTO_INCREMENT,
name VARCHAR(100),
subject VARCHAR(100)
);

CREATE TABLE parents(
id INT PRIMARY KEY AUTO_INCREMENT,
student_id INT,
name VARCHAR(100)
);

CREATE TABLE attendance(
id INT PRIMARY KEY AUTO_INCREMENT,
student_id INT,
attendance_percentage INT
);

CREATE TABLE marks(
id INT PRIMARY KEY AUTO_INCREMENT,
student_id INT,
subject VARCHAR(100),
marks INT
);

CREATE TABLE confidence(
id INT PRIMARY KEY AUTO_INCREMENT,
student_id INT,
score INT
);

CREATE TABLE syllabus(
id INT PRIMARY KEY AUTO_INCREMENT,
subject VARCHAR(100),
completion INT
);