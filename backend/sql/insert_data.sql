USE trouve_ton_artisan;

-- ===========================================
-- INSERT : MÉTIERS
-- ===========================================

INSERT INTO metier (libelle) VALUES
('Plombier'),
('Électricien'),
('Menuisier'),
('Maçon'),
('Peintre');

-- ===========================================
-- INSERT : UTILISATEURS
-- (les mots de passe sont des exemples, normalement ils sont hashés)
-- ===========================================

INSERT INTO utilisateur (nom, email, password) VALUES
('Martin Dupont', 'martin.dupont@example.com', 'password123'),
('Sophie Leroy', 'sophie.leroy@example.com', 'password456'),
('Paul Durant', 'paul.durant@example.com', 'password789');

-- ===========================================
-- INSERT : ARTISANS
-- ===========================================

INSERT INTO artisan (nom, prenom, email, telephone, description, ville, code_postal, photo, id_metier) VALUES
('Bernard', 'Jean', 'jean.bernard@example.com', '0601020304', 'Plombier spécialisé dans les installations sanitaires.', 'Paris', '75001', 'photo1.jpg', 1),
('Durand', 'Luc', 'luc.durand@example.com', '0605060708', 'Électricien depuis 10 ans, expert en installation domestique.', 'Lyon', '69000', 'photo2.jpg', 2),
('Moreau', 'Claire', 'claire.moreau@example.com', '0611223344', 'Menuisière qualifiée, fabrication sur mesure.', 'Marseille', '13000', 'photo3.jpg', 3),
('Girard', 'Éric', 'eric.girard@example.com', '0622334455', 'Maçon qualifié, rénovation et construction.', 'Toulouse', '31000', 'photo4.jpg', 4),
('Petit', 'Sarah', 'sarah.petit@example.com', '0633445566', 'Peintre en bâtiment, finitions haut de gamme.', 'Nice', '06000', 'photo5.jpg', 5),
('Renaud', 'Marc', 'marc.renaud@example.com', '0644556677', 'Plombier spécialisé en dépannage rapide.', 'Bordeaux', '33000', 'photo6.jpg', 1),
('Lemoine', 'Julie', 'julie.lemoine@example.com', '0655667788', 'Électricienne, installation et mise en conformité.', 'Lille', '59000', 'photo7.jpg', 2),
('Barbier', 'Nicolas', 'nicolas.barbier@example.com', '0666778899', 'Menuisier expert en parquet et boiserie.', 'Nantes', '44000', 'photo8.jpg', 3),
('Blanc', 'Alice', 'alice.blanc@example.com', '0677889900', 'Maçonne spécialisée dans les murs porteurs.', 'Rennes', '35000', 'photo9.jpg', 4),
('Gonzalez', 'Hugo', 'hugo.gonzalez@example.com', '0688990011', 'Peintre décorateur intérieur.', 'Strasbourg', '67000', 'photo10.jpg', 5);

-- ===========================================
-- INSERT : AVIS
-- ===========================================

INSERT INTO avis (note, commentaire, date, id_user, id_artisan) VALUES
(5, 'Très professionnel et rapide.', '2024-01-10', 1, 1),
(4, 'Bon travail mais un peu cher.', '2024-02-05', 2, 1),
(5, 'Super service, je recommande !', '2024-03-12', 3, 2),
(3, 'Correct mais peut mieux faire.', '2024-01-20', 1, 3),
(4, 'Très satisfaisant.', '2024-02-28', 2, 4),
(2, 'Retard au rendez-vous.', '2024-03-02', 3, 5),
(5, 'Résultat impeccable.', '2024-03-15', 1, 6),
(4, 'Bon rapport qualité-prix.', '2024-03-18', 2, 7),
(5, 'Travail très propre et soigné.', '2024-03-19', 3, 8),
(3, 'Finition moyenne.', '2024-03-21', 1, 9),
(5, 'Excellent travail.', '2024-03-22', 2, 10),
(4, 'Professionnel et sympa.', '2024-03-23', 3, 6),
(5, 'Rapide et efficace.', '2024-03-25', 1, 7),
(4, 'Très bon artisan.', '2024-03-27', 2, 8),
(5, 'Je recommande vivement !', '2024-03-28', 3, 9);
