const express = require("express");
const router = express.Router();
const db = require("../db");

// GET tous les emprunts
router.get("/", (req, res) => {
  const sql = `
    SELECT e.id, e.livre_id, e.lecteur_id, l.titre AS livre, le.nom AS lecteur, 
           e.date_emprunt, e.date_remise, e.statut
    FROM emprunts e
    JOIN livres l ON e.livre_id = l.id
    JOIN lecteurs le ON e.lecteur_id = le.id
  `;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET un emprunt par id
router.get("/:id", (req, res) => {
  const sql = `
    SELECT e.id, l.titre AS livre, le.nom AS lecteur, e.date_emprunt, e.date_remise, e.statut
    FROM emprunts e
    JOIN livres l ON e.livre_id = l.id
    JOIN lecteurs le ON e.lecteur_id = le.id
    WHERE e.id = ?
  `;
  db.get(sql, [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ message: "Emprunt non trouvé" });
    res.json(row);
  });
});

// POST créer un nouvel emprunt
router.post("/", (req, res) => {
  const { livre_id, lecteur_id, date_emprunt, date_remise, statut } = req.body;
  // Déterminer le statut automatiquement si non fourni
  const statutFinal = statut || (date_remise ? 'remis' : 'en cours');
  const sql =
    "INSERT INTO emprunts(livre_id, lecteur_id, date_emprunt, date_remise, statut) VALUES (?,?,?,?,?)";
  db.run(
    sql,
    [livre_id, lecteur_id, date_emprunt, date_remise || null, statutFinal],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID });
    }
  );
});

// PUT mettre à jour un emprunt
router.put("/:id", (req, res) => {
  const { livre_id, lecteur_id, date_emprunt, date_remise, statut } = req.body;
  // Déterminer le statut automatiquement si non fourni
  const statutFinal = statut || (date_remise ? 'remis' : 'en cours');
  const sql =
    "UPDATE emprunts SET livre_id=?, lecteur_id=?, date_emprunt=?, date_remise=?, statut=? WHERE id=?";
  db.run(
    sql,
    [livre_id, lecteur_id, date_emprunt, date_remise, statutFinal, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0)
        return res.status(404).json({ message: "Emprunt non trouvé" });
      res.json({ message: "Emprunt mis à jour", updated: this.changes });
    }
  );
});

// DELETE un emprunt
router.delete("/:id", (req, res) => {
  db.run("DELETE FROM emprunts WHERE id = ?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0)
      return res.status(404).json({ message: "Emprunt non trouvé" });
    res.json({ message: "Emprunt supprimé", deleted: this.changes });
  });
});

module.exports = router;
