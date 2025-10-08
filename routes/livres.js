//creation de la route livres avec express.Router()\

const express = require("express"); //On fait appel a express
const router = express.Router(); //router pour les livres
const db = require("../db");

//GET tous les livres

router.get("/", (req, res) => {
  db.all("SELECT * FROM livres", [], (err, rows) => {
    //
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// GET un seul livre

router.get("/:id", (req, res) => {
  db.get(
    "SELECT * FROM livres WHERE id = ?",
    req.params.id,
    function (err, rows) {
      if (err) return res.status(500).json({ error: err.message }); //renvoyer une erreur

      res.json(rows);
    }
  );
});

//POST ajouter un livre

router.post("/", (req, res) => {
  const { titre, nombre_exemplaires, auteur, statut } = req.body; // id et name des champs
  const sql =
    "INSERT INTO livres (titre, nombre_exemplaires, auteur, statut) VALUES (?,?,?,?)"; //Requete SQL

  db.run(sql, [titre, nombre_exemplaires, auteur, statut], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID }); // renvoie le dernier id au format json
  });
});

//PUT mettre a jour un livre
router.put("/:id", (req, res) => {
  const { titre, nombre_exemplaires, auteur, statut } = req.body;
  const sql =
    "UPDATE livres SET titre=?, nombre_exemplaires=?, auteur=?, statut=? WHERE id= ?";

  db.run(
    sql,
    [titre, nombre_exemplaires, auteur, statut, req.params.id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
});

//DELETE un livre

// DELETE un livre
router.delete("/:id", (req, res) => {
  db.run("DELETE FROM livres WHERE id = ?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0)
      return res.status(404).json({ message: "Livre non trouvé" });
    res.json({ message: "Livre supprimé avec succès", deleted: this.changes });
  });
});

module.exports = router;
