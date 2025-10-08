//1. Importer les packages
const express = require("express"); //Express
const bodyParser = require("body-parser"); //Importer body-parser
const path = require("path"); //on importe path pour l'utiliser avec dirname

//2. Importer les routes et les ratacher via app.use

const livresRoutes = require("./routes/livres");
const lecteursRoutes = require("./routes/lecteurs");
const empruntsRoutes = require("./routes/emprunts");

//3. creation de l'app express

const app = express(); //creation de l'app express
const PORT = 3000; //port de lancement du serveur

//4. Les middleware

//body-parser pour convertir le contenu de body-parser en json

app.use(bodyParser.json());
//servir le fichier htpal avec le middlware express.static
app.use(express.static(path.join(__dirname, "public")));

//Rattachement avec app.use(<chemin>, <route>)
//suite a l'importation des routes
app.use("/livres", livresRoutes);
app.use("/lecteurs", lecteursRoutes);
app.use("/emprunts", empruntsRoutes);

// Route par défaut - redirection vers la page de gestion des livres
app.get("/", (req, res) => {
  res.redirect("/Gestion_Livres.html");
});

//Lancer l'application express

app.listen(PORT, () => {
  console.log("Serveur Lancé sur http://localhost:" + PORT);
});
