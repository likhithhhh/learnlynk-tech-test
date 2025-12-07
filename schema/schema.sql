-- students table
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    date_of_birth DATE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- applications table
CREATE TABLE applications (
    id SERIAL PRIMARY KEY,
    student_id INT NOT NULL,
    program VARCHAR(100),
    application_status VARCHAR(50),
    submitted_at TIMESTAMP DEFAULT NOW(),
    FOREIGN KEY (student_id) REFERENCES students(id)
);

-- interactions table
CREATE TABLE interactions (
    id SERIAL PRIMARY KEY,
    application_id INT NOT NULL,
    interaction_type VARCHAR(20) NOT NULL,
    interaction_date TIMESTAMP DEFAULT NOW(),
    notes TEXT,
    FOREIGN KEY (application_id) REFERENCES applications(id)
);

-- indexes
CREATE INDEX idx_students_email ON students(email);
CREATE INDEX idx_applications_student_id ON applications(student_id);
CREATE INDEX idx_interactions_application_id ON interactions(application_id);
