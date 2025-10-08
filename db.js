//fichier db.js pour initier et creer la base de donnees sqlite3

const sqlite3 = require("sqlite3").verbose(); //Faire appel a sqlite3

const db = new sqlite3.Database("./bibliotheque.db", (err) => {
  if (err) {
    console.error("Erreur de Connexion à la Base de données", err);
  } else {
    console.log("Connecté à SQLite");
  }
});

//Création des tables
db.serialize(() => {
  //requete sql pour creer une base de donnees sql
  db.run(`
        CREATE TABLE IF NOT EXISTS livres (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            titre TEXT,
            nombre_exemplaires INTEGER,
            auteur TEXT,
            statut TEXT
        )
    `);

  db.run(`
        CREATE TABLE IF NOT EXISTS lecteurs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nom TEXT,
            telephone TEXT,
            email TEXT,
            adresse TEXT
        )
    `);

  db.run(`
        CREATE TABLE IF NOT EXISTS emprunts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            livre_id INTEGER,
            lecteur_id INTEGER,
            date_emprunt TEXT,
            date_remise TEXT,
            statut TEXT DEFAULT 'en cours',
            FOREIGN KEY(livre_id) REFERENCES livres(id),
            FOREIGN KEY(lecteur_id) REFERENCES lecteurs(id)
        )
    `);

  // Migration: Ajouter la colonne categorie aux livres si elle n'existe pas
  db.run(`
    ALTER TABLE livres ADD COLUMN categorie TEXT
  `, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.error('Erreur lors de l\'ajout de la colonne categorie:', err.message);
    }
  });

  // Migration: Ajouter la colonne statut si elle n'existe pas
  db.run(`
    ALTER TABLE emprunts ADD COLUMN statut TEXT DEFAULT 'en cours'
  `, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.error('Erreur lors de l\'ajout de la colonne statut:', err.message);
    }
  });

  // Mettre à jour les statuts existants basés sur date_remise
  db.run(`
    UPDATE emprunts 
    SET statut = CASE 
      WHEN date_remise IS NOT NULL THEN 'remis'
      ELSE 'en cours'
    END
    WHERE statut IS NULL OR statut = ''
  `, (err) => {
    if (err) {
      console.error('Erreur lors de la mise à jour des statuts:', err.message);
    }
  });
});

module.exports = db;
