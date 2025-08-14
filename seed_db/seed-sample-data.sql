-- Sample Data for Students and Staff
-- American School System Sample Data

-- Insert sample students
INSERT INTO users (name, email, role_id, created_dt, password, is_active, is_email_verified) VALUES
('Emma Johnson', 'emma.johnson@student.school.edu', 3, now(), '$argon2id$v=19$m=65536,t=3,p=4$21a+bDbESEI60WO1wRKnvQ$i6OrxqNiHvwtf1Xg3bfU5+AXZG14fegW3p+RSMvq1oU', true, true),
('Michael Chen', 'michael.chen@student.school.edu', 3, now(), '$argon2id$v=19$m=65536,t=3,p=4$21a+bDbESEI60WO1wRKnvQ$i6OrxqNiHvwtf1Xg3bfU5+AXZG14fegW3p+RSMvq1oU', true, true),
('Sarah Williams', 'sarah.williams@student.school.edu', 3, now(), '$argon2id$v=19$m=65536,t=3,p=4$21a+bDbESEI60WO1wRKnvQ$i6OrxqNiHvwtf1Xg3bfU5+AXZG14fegW3p+RSMvq1oU', true, true),
('David Rodriguez', 'david.rodriguez@student.school.edu', 3, now(), '$argon2id$v=19$m=65536,t=3,p=4$21a+bDbESEI60WO1wRKnvQ$i6OrxqNiHvwtf1Xg3bfU5+AXZG14fegW3p+RSMvq1oU', true, true),
('Lisa Thompson', 'lisa.thompson@student.school.edu', 3, now(), '$argon2id$v=19$m=65536,t=3,p=4$21a+bDbESEI60WO1wRKnvQ$i6OrxqNiHvwtf1Xg3bfU5+AXZG14fegW3p+RSMvq1oU', true, true)
ON CONFLICT DO NOTHING;

-- Insert sample teachers
INSERT INTO users (name, email, role_id, created_dt, password, is_active, is_email_verified) VALUES
('Dr. Robert Smith', 'robert.smith@teacher.school.edu', 2, now(), '$argon2id$v=19$m=65536,t=3,p=4$21a+bDbESEI60WO1wRKnvQ$i6OrxqNiHvwtf1Xg3bfU5+AXZG14fegW3p+RSMvq1oU', true, true),
('Ms. Jennifer Davis', 'jennifer.davis@teacher.school.edu', 2, now(), '$argon2id$v=19$m=65536,t=3,p=4$21a+bDbESEI60WO1wRKnvQ$i6OrxqNiHvwtf1Xg3bfU5+AXZG14fegW3p+RSMvq1oU', true, true),
('Mr. James Wilson', 'james.wilson@teacher.school.edu', 2, now(), '$argon2id$v=19$m=65536,t=3,p=4$21a+bDbESEI60WO1wRKnvQ$i6OrxqNiHvwtf1Xg3bfU5+AXZG14fegW3p+RSMvq1oU', true, true),
('Dr. Maria Garcia', 'maria.garcia@teacher.school.edu', 2, now(), '$argon2id$v=19$m=65536,t=3,p=4$21a+bDbESEI60WO1wRKnvQ$i6OrxqNiHvwtf1Xg3bfU5+AXZG14fegW3p+RSMvq1oU', true, true)
ON CONFLICT DO NOTHING;

-- Insert student profiles
INSERT INTO user_profiles (user_id, gender, marital_status, phone, dob, join_dt, class_name, section_name, roll, department_id, admission_dt, father_name, mother_name, emergency_phone, current_address, permanent_address) VALUES
((SELECT id FROM users WHERE email = 'emma.johnson@student.school.edu'), 'Female', 'Single', '555-0101', '2008-03-15', '2023-08-15', '9th Grade', 'A', 1, 3, '2023-08-15', 'John Johnson', 'Mary Johnson', '555-0102', '123 Oak Street, Springfield, IL', '123 Oak Street, Springfield, IL'),
((SELECT id FROM users WHERE email = 'michael.chen@student.school.edu'), 'Male', 'Single', '555-0103', '2008-07-22', '2023-08-15', '9th Grade', 'B', 2, 1, '2023-08-15', 'William Chen', 'Lisa Chen', '555-0104', '456 Maple Avenue, Springfield, IL', '456 Maple Avenue, Springfield, IL'),
((SELECT id FROM users WHERE email = 'sarah.williams@student.school.edu'), 'Female', 'Single', '555-0105', '2007-11-08', '2023-08-15', '10th Grade', 'A', 1, 2, '2023-08-15', 'Thomas Williams', 'Patricia Williams', '555-0106', '789 Pine Road, Springfield, IL', '789 Pine Road, Springfield, IL'),
((SELECT id FROM users WHERE email = 'david.rodriguez@student.school.edu'), 'Male', 'Single', '555-0107', '2007-05-14', '2023-08-15', '10th Grade', 'C', 3, 4, '2023-08-15', 'Carlos Rodriguez', 'Ana Rodriguez', '555-0108', '321 Elm Street, Springfield, IL', '321 Elm Street, Springfield, IL'),
((SELECT id FROM users WHERE email = 'lisa.thompson@student.school.edu'), 'Female', 'Single', '555-0109', '2006-09-30', '2023-08-15', '11th Grade', 'A', 1, 3, '2023-08-15', 'Richard Thompson', 'Susan Thompson', '555-0110', '654 Birch Lane, Springfield, IL', '654 Birch Lane, Springfield, IL')
ON CONFLICT DO NOTHING;

-- Insert teacher profiles
INSERT INTO user_profiles (user_id, gender, marital_status, phone, dob, join_dt, qualification, experience, department_id, father_name, mother_name, emergency_phone, current_address, permanent_address) VALUES
((SELECT id FROM users WHERE email = 'robert.smith@teacher.school.edu'), 'Male', 'Married', '555-0201', '1980-04-12', '2020-08-15', 'Ph.D. in Mathematics', '15 years', 1, 'Robert Smith Sr.', 'Margaret Smith', '555-0202', '100 Faculty Drive, Springfield, IL', '100 Faculty Drive, Springfield, IL'),
((SELECT id FROM users WHERE email = 'jennifer.davis@teacher.school.edu'), 'Female', 'Married', '555-0203', '1985-08-25', '2018-08-15', 'M.Ed. in Science Education', '10 years', 2, 'Michael Davis', 'Elizabeth Davis', '555-0204', '200 Faculty Drive, Springfield, IL', '200 Faculty Drive, Springfield, IL'),
((SELECT id FROM users WHERE email = 'james.wilson@teacher.school.edu'), 'Male', 'Single', '555-0205', '1988-12-03', '2019-08-15', 'M.A. in English Literature', '8 years', 3, 'George Wilson', 'Helen Wilson', '555-0206', '300 Faculty Drive, Springfield, IL', '300 Faculty Drive, Springfield, IL'),
((SELECT id FROM users WHERE email = 'maria.garcia@teacher.school.edu'), 'Female', 'Married', '555-0207', '1982-06-18', '2017-08-15', 'Ph.D. in Computer Science', '12 years', 7, 'Jose Garcia', 'Carmen Garcia', '555-0208', '400 Faculty Drive, Springfield, IL', '400 Faculty Drive, Springfield, IL')
ON CONFLICT DO NOTHING;
