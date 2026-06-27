DROP DATABASE IF EXISTS blog_platform;
CREATE DATABASE blog_platform;
USE blog_platform;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(80) NOT NULL,
  image VARCHAR(500),
  user_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_posts_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

CREATE TABLE comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  post_id INT NOT NULL,
  user_id INT NOT NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_comments_post
    FOREIGN KEY (post_id) REFERENCES posts(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_comments_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);

-- Demo password for both accounts: password
INSERT INTO users (name, email, password) VALUES
('Admin User', 'admin@blog.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye.IjZAgcfl7p92ldGxad68LJZdL17lhWy'),
('Normal User', 'user@blog.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye.IjZAgcfl7p92ldGxad68LJZdL17lhWy');

INSERT INTO posts (title, content, category, image, user_id) VALUES
(
  'Getting Started with Full Stack Development',
  'Full stack development means building both the frontend and backend of an application. The frontend is what users see in the browser, while the backend handles data, authentication and business logic. For beginners, the best way to learn is by creating small complete projects like a blog platform, student portal or task manager. This helps you understand how pages, APIs and databases work together.',
  'Technology',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  1
),
(
  'How to Study Consistently in College',
  'Consistency is more useful than last-minute pressure. Create a small daily routine, revise class notes on the same day, and split big assignments into smaller tasks. Keep your phone away during focused study sessions and track your weekly progress. A simple timetable can make college life feel much more manageable.',
  'Education',
  'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80',
  2
),
(
  'Healthy Habits for Busy Students',
  'Students often ignore health during exams and project submissions. Drinking enough water, sleeping on time and taking short walks can improve focus. You do not need a complicated routine. Start with one habit and repeat it daily until it feels natural.',
  'Health',
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80',
  1
),
(
  'Planning a Budget Friendly Weekend Trip',
  'A good trip does not always need a big budget. Choose a nearby destination, compare travel options, book early and keep a small emergency fund. Make a list of places you truly want to visit instead of trying to cover everything in one day.',
  'Travel',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  2
),
(
  'Simple Lifestyle Changes That Save Time',
  'Small changes can make daily life easier. Prepare your bag at night, keep a fixed place for important items and plan the next day before sleeping. These habits reduce morning stress and leave more energy for work that matters.',
  'Lifestyle',
  'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
  1
),
(
  'Why Comments Matter in a Blog Platform',
  'Comments turn a blog from a one-way article into a conversation. Readers can ask questions, share feedback and add useful points. A good comment section should be easy to read and should allow users to manage their own comments safely.',
  'Technology',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
  2
);

INSERT INTO comments (post_id, user_id, comment) VALUES
(1, 2, 'This is a helpful introduction for beginners.'),
(1, 1, 'Thank you. Building complete projects is the fastest way to learn.'),
(2, 1, 'The daily revision tip is very practical.'),
(4, 1, 'Budget planning makes travel much easier.'),
(6, 2, 'Comments make the platform feel more interactive.');
