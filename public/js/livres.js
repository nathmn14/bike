// Sélection des éléments du DOM
const btn_Ajouter = document.getElementById("ajouter-livre");
const popup = document.getElementById("popup");
const btn_Enregistrer = document.getElementById("Enregistrer-livre");
const btn_fermer = document.getElementById("fermer-popup");
const form_livre = document.getElementById("formulaire-livre");
const liste_livres = document.querySelector(".liste-livres");
const barre_recherche = document.getElementById("barre-recherche");

// État
let livres = [];
let mode_edition = false;
let livre_en_cours = null;

// Fonctions utilitaires
function ouvrir_popup() {
  popup.style.display = "flex";
}

function fermer_popup() {
  popup.style.display = "none";
  form_livre.reset();
  mode_edition = false;
  livre_en_cours = null;
}

// Fermeture avec ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && popup.style.display === 'flex') {
    fermer_popup();
  }
});

// Affichage des livres
async function afficher_tableau(filtre = "") {
  try {
    if (livres.length === 0) {
      livres = await API.getLivres();
    }

    filtre = filtre.trim().toLowerCase();
    const regex_echap = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const livresFiltres = livres.filter(
      (l) =>
        l.titre.toLowerCase().includes(filtre) ||
        l.auteur.toLowerCase().includes(filtre)
    );

    const surligner = (texte) => {
      if (!filtre) return texte;
      const regex = new RegExp(`(${regex_echap(filtre)})`, "gi");
      return texte.replace(regex, '<span class="recherche">$1</span>');
    };

    liste_livres.innerHTML = livresFiltres
      .map(
        (l, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${surligner(l.titre)}</td>
                <td>${l.auteur}</td>
                <td>${l.nombre_exemplaires}</td>
                <td>${l.categorie || "Non définie"}</td>
                <td>
                    <span class="statut-${l.statut.toLowerCase()}">
                        ${l.statut}
                    </span>
                </td>
                <td>
                    <button class="bouton-action bouton-modifier" onclick="modifier_livre(${
                      l.id
                    })">
                        Modifier
                    </button>
                    <button class="bouton-action bouton-supprimer" onclick="supprimer_livre(${
                      l.id
                    })">
                        Supprimer
                    </button>
                </td>
            </tr>
        `
      )
      .join("");
  } catch (error) {
    console.error("Erreur:", error);
    alert("Erreur lors du chargement des livres");
  }
}

// Modification d'un livre
async function modifier_livre(id) {
  const livre = livres.find((l) => l.id === id);
  if (!livre) return;

  mode_edition = true;
  livre_en_cours = id;

  document.getElementById("titre-popup").textContent =
    "Modifier les informations du livre";
  document.getElementById("titre").value = livre.titre;
  document.getElementById("auteur").value = livre.auteur;
  document.getElementById("exemplaire").value = livre.nombre_exemplaires;
  document.getElementById("categorie").value = livre.categorie || "";
  document.getElementById("statut").value = livre.statut;

  ouvrir_popup();
}

// Suppression d'un livre
async function supprimer_livre(id) {
  if (!confirm("Voulez-vous vraiment supprimer ce livre ?")) return;

  try {
    await API.deleteLivre(id);
    livres = await API.getLivres();
    afficher_tableau();
  } catch (error) {
    console.error("Erreur:", error);
    alert("Erreur lors de la suppression du livre");
  }
}

// Événements
btn_Ajouter.addEventListener("click", () => {
  mode_edition = false;
  livre_en_cours = null;
  document.getElementById("titre-popup").textContent =
    "Ajouter un nouveau livre";
  ouvrir_popup();
});

btn_fermer.addEventListener("click", fermer_popup);

form_livre.addEventListener("submit", async (e) => {
  e.preventDefault();

  const livre = {
    titre: document.getElementById("titre").value,
    auteur: document.getElementById("auteur").value,
    nombre_exemplaires: parseInt(document.getElementById("exemplaire").value),
    categorie: document.getElementById("categorie").value,
    statut: document.getElementById("statut").value,
  };

  try {
    if (mode_edition) {
      await API.updateLivre(livre_en_cours, livre);
    } else {
      await API.createLivre(livre);
    }

    livres = await API.getLivres();
    afficher_tableau();
    fermer_popup();
  } catch (error) {
    console.error("Erreur:", error);
    alert("Erreur lors de l'enregistrement du livre");
  }
});

barre_recherche.addEventListener("input", (e) => {
  afficher_tableau(e.target.value);
});

// Initialisation
window.addEventListener("load", () => {
  afficher_tableau();
});
