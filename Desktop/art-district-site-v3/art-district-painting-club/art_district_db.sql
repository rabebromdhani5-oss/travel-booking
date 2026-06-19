-- ============================================================
-- ART DISTRICT — Base de données MySQL (WAMP)
-- Créer la base puis importer ce fichier
-- ============================================================

CREATE DATABASE IF NOT EXISTS art_district_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE art_district_db;

-- MEMBRES
CREATE TABLE IF NOT EXISTS membres (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  prenom          VARCHAR(100) NOT NULL,
  nom             VARCHAR(100) NOT NULL,
  email           VARCHAR(150) NOT NULL UNIQUE,
  telephone       VARCHAR(20),
  password_hash   VARCHAR(255) NOT NULL,
  formule         ENUM('découverte','passionné','artiste') DEFAULT 'découverte',
  statut          ENUM('actif','suspendu','annulé') DEFAULT 'actif',
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ATELIERS
CREATE TABLE IF NOT EXISTS ateliers (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  titre           VARCHAR(200) NOT NULL,
  categorie       VARCHAR(100),
  niveau          ENUM('Débutant','Intermédiaire','Avancé','Tous niveaux') DEFAULT 'Tous niveaux',
  duree           VARCHAR(20),
  prix            DECIMAL(8,2) NOT NULL,
  places_max      INT DEFAULT 12,
  description     TEXT,
  formateur_id    INT,
  actif           BOOLEAN DEFAULT TRUE,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- SESSIONS (créneaux d'atelier)
CREATE TABLE IF NOT EXISTS sessions (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  atelier_id      INT NOT NULL,
  date_heure      DATETIME NOT NULL,
  places_max      INT NOT NULL,
  places_restantes INT NOT NULL,
  statut          ENUM('ouverte','complète','annulée') DEFAULT 'ouverte',
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (atelier_id) REFERENCES ateliers(id) ON DELETE CASCADE
);

-- RÉSERVATIONS
CREATE TABLE IF NOT EXISTS reservations (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  membre_id       INT NOT NULL,
  session_id      INT NOT NULL,
  statut          ENUM('confirmée','annulée','terminée') DEFAULT 'confirmée',
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY unique_reservation (membre_id, session_id),
  FOREIGN KEY (membre_id) REFERENCES membres(id) ON DELETE CASCADE,
  FOREIGN KEY (session_id) REFERENCES sessions(id) ON DELETE CASCADE
);

-- ABONNEMENTS
CREATE TABLE IF NOT EXISTS abonnements (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  membre_id       INT NOT NULL,
  formule         ENUM('découverte','passionné','artiste') NOT NULL,
  date_debut      DATE NOT NULL,
  date_fin        DATE,
  statut          ENUM('actif','expiré','annulé') DEFAULT 'actif',
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (membre_id) REFERENCES membres(id) ON DELETE CASCADE
);

-- ŒUVRES (galerie)
CREATE TABLE IF NOT EXISTS oeuvres (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  titre           VARCHAR(200) NOT NULL,
  artiste         VARCHAR(200) NOT NULL,
  technique       VARCHAR(100),
  dimensions      VARCHAR(50),
  description     TEXT,
  image_url       VARCHAR(500),
  statut          ENUM('disponible','vendu','retiré') DEFAULT 'disponible',
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ÉVÉNEMENTS
CREATE TABLE IF NOT EXISTS evenements (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  titre           VARCHAR(200) NOT NULL,
  description     TEXT,
  date_heure      DATETIME NOT NULL,
  lieu            VARCHAR(200),
  places_max      INT,
  places_restantes INT,
  prix            DECIMAL(8,2) DEFAULT 0,
  type            ENUM('vernissage','atelier ouvert','soirée','stage','autre') DEFAULT 'autre',
  statut          ENUM('brouillon','publié','annulé') DEFAULT 'brouillon',
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- INSCRIPTIONS AUX ÉVÉNEMENTS
CREATE TABLE IF NOT EXISTS inscriptions_evenements (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  evenement_id    INT NOT NULL,
  membre_id       INT,
  nom_visiteur    VARCHAR(200),
  email_visiteur  VARCHAR(150),
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (evenement_id) REFERENCES evenements(id) ON DELETE CASCADE
);

-- CONTACTS
CREATE TABLE IF NOT EXISTS contacts (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  prenom          VARCHAR(100),
  nom             VARCHAR(100),
  email           VARCHAR(150) NOT NULL,
  sujet           VARCHAR(200),
  message         TEXT NOT NULL,
  lu              BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- DONNÉES DE DÉMONSTRATION
-- ============================================================

INSERT INTO ateliers (titre, categorie, niveau, duree, prix, places_max, description) VALUES
('Peinture Aquarelle',  'Peinture',      'Débutant',      '2h',   45, 12, 'Maîtrisez la fluidité de l'aquarelle dans un cadre inspirant.'),
('Poterie & Céramique', 'Sculpture',     'Tous niveaux',  '2h30', 55,  8, 'Façonnez l''argile entre vos mains et créez des pièces uniques.'),
('Dessin au Fusain',    'Dessin',        'Intermédiaire', '1h30', 35, 15, 'Explorez les nuances et la profondeur avec le fusain.'),
('Peinture Acrylique',  'Peinture',      'Avancé',        '3h',   65, 10, 'Techniques avancées : texturation, effets, couches.'),
('Calligraphie Arabe',  'Calligraphie',  'Débutant',      '2h',   40, 12, 'Découvrez l''art de la calligraphie arabe traditionnelle.'),
('Peinture à l''Huile', 'Peinture',      'Intermédiaire', '3h',   70,  8, 'L''huile dans toute sa splendeur : glacis, empâtement, portrait.');

INSERT INTO sessions (atelier_id, date_heure, places_max, places_restantes) VALUES
(1, '2025-06-23 10:00:00', 12, 4),
(1, '2025-06-25 14:00:00', 12, 8),
(2, '2025-06-28 09:00:00',  8, 2),
(3, '2025-06-24 14:00:00', 15, 10),
(4, '2025-06-27 16:00:00', 10, 6);

INSERT INTO evenements (titre, description, date_heure, lieu, places_max, places_restantes, prix, type, statut) VALUES
('Vernissage d''Été', 'Inauguration de notre exposition estivale avec 20 artistes membres.', '2025-06-28 18:00:00', 'Art District — Galerie principale', 50, 16, 15, 'vernissage', 'publié'),
('Atelier Ouvert — Peinture', 'Venez expérimenter la peinture acrylique lors de cet atelier découverte gratuit.', '2025-07-05 10:00:00', 'Art District — Salle 1', 20, 8, 0, 'atelier ouvert', 'publié'),
('Soirée Créative Thématique', 'Thème : La Médina de Tunis. Musique, art et convivialité.', '2025-07-12 19:00:00', 'Art District', 30, 22, 25, 'soirée', 'publié');

INSERT INTO oeuvres (titre, artiste, technique, dimensions, statut) VALUES
('Coucher de Soleil à Sidi Bou Said', 'Lina Ben Ahmed',   'Aquarelle',   '40x60cm', 'disponible'),
('Portrait en Fusain',                'Karim Mansouri',    'Fusain',      '30x40cm', 'disponible'),
('Vase Bleu',                         'Sana Trabelsi',     'Céramique',   'H: 25cm', 'vendu'),
('Médina en Abstraction',             'Ahmed Borsali',     'Acrylique',   '60x80cm', 'disponible'),
('Calligraphie الحياة',              'Leila Trabelsi',    'Calligraphie', '50x50cm', 'disponible'),
('Nature Morte aux Figues',           'Amira Ben Salah',   'Huile',       '40x50cm', 'vendu');
