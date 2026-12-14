CREATE TABLE IF NOT EXISTS quickscan_users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  email VARCHAR(254) NOT NULL,
  password_salt CHAR(32) NOT NULL,
  password_hash CHAR(128) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_quickscan_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quickscans (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  hora_reference VARCHAR(100) NULL,
  process_name VARCHAR(100) NOT NULL,
  submitted_by VARCHAR(254) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quickscan_topics (
  topic_id TINYINT UNSIGNED NOT NULL,
  safety_area VARCHAR(100) NOT NULL,
  safety_theme VARCHAR(200) NOT NULL,
  PRIMARY KEY (topic_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO quickscan_topics (topic_id, safety_area, safety_theme) VALUES
  (1, 'Sociaal & Gedrag', '(On)gewenste omgangsvormen'),
  (2, 'Sociaal & Gedrag', 'Zorgwekkend gedrag'),
  (3, 'Fysiek & Omgeving', 'Publieks- en omgevingsveiligheid'),
  (4, 'Fysiek & Omgeving', 'Fysieke veiligheid'),
  (5, 'Fysiek & Omgeving', 'Milieu'),
  (6, 'Digitaal & Informatie', 'Informatiebeveiliging'),
  (7, 'Digitaal & Informatie', 'Privacy & gegevensbescherming'),
  (8, 'Onderzoek & Kennis', 'Kennisveiligheid'),
  (9, 'Onderzoek & Kennis', 'Wetenschappelijke integriteit'),
  (10, 'Naleving & Integriteit', 'Financiële integriteit'),
  (11, 'Naleving & Integriteit', 'Integriteit & Compliance')
ON DUPLICATE KEY UPDATE
  safety_area = VALUES(safety_area),
  safety_theme = VALUES(safety_theme);

CREATE TABLE IF NOT EXISTS quickscan_answers (
  quickscan_id BIGINT UNSIGNED NOT NULL,
  topic_id TINYINT UNSIGNED NOT NULL,
  chance TINYINT UNSIGNED NOT NULL,
  consequence TINYINT UNSIGNED NOT NULL,
  PRIMARY KEY (quickscan_id, topic_id),
  CONSTRAINT fk_quickscan_answers_quickscan
    FOREIGN KEY (quickscan_id) REFERENCES quickscans (id) ON DELETE CASCADE,
  CONSTRAINT fk_quickscan_answers_topic
    FOREIGN KEY (topic_id) REFERENCES quickscan_topics (topic_id),
  CONSTRAINT chk_quickscan_answers_chance CHECK (chance BETWEEN 1 AND 3),
  CONSTRAINT chk_quickscan_answers_consequence CHECK (consequence BETWEEN 1 AND 3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE OR REPLACE VIEW quickscan_form AS
SELECT
  q.id AS quickscan_id,
  q.hora_reference AS `HORA-referentie`,
  q.process_name AS Procesnaam,
  t.safety_area AS Veiligheidsgebied,
  t.safety_theme AS Veiligheidsthema,
  a.chance AS Kans,
  a.consequence AS Gevolg,
  q.created_at AS aangemaakt_op
FROM quickscans AS q
JOIN quickscan_answers AS a ON a.quickscan_id = q.id
JOIN quickscan_topics AS t ON t.topic_id = a.topic_id;
