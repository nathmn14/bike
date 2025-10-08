//creation de la route lecteur avec express.Router()

//1. Importation des modules
const express = require("express"); //express
const router = express.Router(); // router pour les lecteurs
const db = require("../db"); //pour la base de donnees

//2. creation des routes

//---GET Tous les lecteurs

router.get("/", (req, res) => {
  db.all("SELECT * FROM lecteurs", [], (err, rows) => {
    //s'il y a erreur
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows); //renvoie les reponses au format json
  });
});

//---GET un lecteur
router.get("/:id", (req, res) => {
  db.get("SELECT * FROM lecteurs WHERE id = ? ", req.params.id, (err, rows) => {
    //s'il y a erreur
    if (err) return res.status(500).json({ error: err.message }); //renvoie un message d'erreur
    res.json(rows);
  });
});

//POST ajouter un lecteur

router.post("/", (req, res) => {
  //recuperation des valeurs dans le champs avec bodyparser
  const { nom, telephone, email, adresse } = req.body; //on mets les donnees dans des variables

  const sql =
    "INSERT INTO lecteurs(nom, telephone, email, adresse) VALUES (?,?,?,?)"; //requete sql

  db.run(sql, [nom, telephone, email, adresse], function (err) {
    //S'l y a erreur

    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID }); // renvoie le dernier id au format json en cas de reussite
  });
});

//PUT Modifier les informations d'un lecteur

router.put("/:id", (req, res) => {
  //recuperation des champs
  const { nom, telephone, email, adresse } = req.body;
  //sql
  const sql =
    "UPDATE lecteurs SET nom = ?, telephone = ?, email = ? , adresse = ? WHERE id = ?";
  //execution
  db.run(
    sql,
    [nom, telephone, email, adresse, req.params.id],
    function (err, rows) {
      //S'il y a erreur
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    }
  );
  //retour et gestion des erreur
});
//DELETE un lecteur
router.delete("/:id", (req, res) => {
  db.run("DELETE FROM lecteurs WHERE id = ? ", [req.params.id], function (err) {
    //si erreur
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0)
      return res.status(404).json({ message: "Lecteur non trouvé" });
    res.json({ message: "Lecteur supprimé avec succès", deleted: this.changes });
  });
});

//Exportation du module lecteurs
module.exports = router;
