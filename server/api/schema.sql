DROP TABLE IF EXISTS clubs;

CREATE TABLE clubs(
    id SERIAL PRIMARY KEY,
    club_name VARCHAR(50),
    location VARCHAR(50),
    genre VARCHAR(30),
    yellow_threshold VARCHAR(3),
    red_threshold VARCHAR(3),
    current_occupancy VARCHAR(3) DEFAULT '0'
);

-- INITIAL DATA
INSERT INTO clubs (club_name, location, genre, yellow_threshold, red_threshold)
VALUES 
    ('Club Arcane', 'New York City', 'Math Rock', 70, 100),
    ('Club Underground', 'Chicago', 'Punk', 50, 70),
    ('Club Soda', 'Boston', 'Folktronica', 12, 20),
    ('Studio 52', 'Montreal', 'Cloud Rap', 32, 52);