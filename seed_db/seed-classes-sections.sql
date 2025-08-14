-- Seed data for Classes and Sections
-- American School System Data

-- Reset sequences
ALTER SEQUENCE classes_id_seq RESTART WITH 1;
ALTER SEQUENCE sections_id_seq RESTART WITH 1;

-- Insert Classes (American Grade Levels)
INSERT INTO classes (name, sections) VALUES
('Kindergarten', 'A,B,C,D'),
('1st Grade', 'A,B,C,D'),
('2nd Grade', 'A,B,C,D'),
('3rd Grade', 'A,B,C,D'),
('4th Grade', 'A,B,C,D'),
('5th Grade', 'A,B,C,D'),
('6th Grade', 'A,B,C,D'),
('7th Grade', 'A,B,C,D'),
('8th Grade', 'A,B,C,D'),
('9th Grade', 'A,B,C,D'),
('10th Grade', 'A,B,C,D'),
('11th Grade', 'A,B,C,D'),
('12th Grade', 'A,B,C,D')
ON CONFLICT DO NOTHING;

-- Insert Sections (Class Sections)
INSERT INTO sections (name) VALUES
('A'),
('B'),
('C'),
('D'),
('E'),
('F')
ON CONFLICT DO NOTHING;

-- Insert some sample departments
INSERT INTO departments (name) VALUES
('Mathematics'),
('Science'),
('English Language Arts'),
('Social Studies'),
('Physical Education'),
('Arts & Music'),
('Computer Science'),
('Foreign Languages'),
('Special Education'),
('Guidance & Counseling')
ON CONFLICT DO NOTHING;

-- Insert sample leave policies
INSERT INTO leave_policies (name, is_active) VALUES
('Annual Leave', true),
('Sick Leave', true),
('Personal Leave', true),
('Emergency Leave', true),
('Professional Development', true)
ON CONFLICT DO NOTHING;
