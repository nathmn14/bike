
// Sélecteurs
const listeLecteurs = document.getElementById("liste-lecteurs");
const champRecherche = document.getElementById("champ-recherche");
const popup = document.getElementById("popup");
const boutonNouveau = document.getElementById("bouton-ajouter");
const formLecteur = document.getElementById("form-popup");
const btnFermer = document.getElementById('fermer-popup');

// État
let lecteurs = [];
let mode_edition = false;
let lecteur_en_cours = null;

// Fonction d’affichage
function afficherLecteurs(filtre = "") {

     // nettoyer la recherche (supprimer espaces superflus)
     filtre = filtre.trim();

     // utilitaire pour échapper les caractères spéciaux avant de construire la RegExp
     const regex_echap = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  listeLecteurs.innerHTML = "";
  lecteurs
    .filter(l => l.nom.toLowerCase().includes(filtre.toLowerCase()))//filtre pour la barre
    .forEach(lecteur => {
      const ligne = document.createElement("tr");
     
      // fonction pour surligner la partie correspondante
      const surligner = texte => {
      if (!filtre) return texte;
        const regex = new RegExp(`(${regex_echap(filtre)})`, 'gi');
      return texte.replace(regex, '<span class="recherche">$1</span>');
      };     
      ligne.innerHTML = `
        <td>${surligner(lecteur.nom)}</td>
        <td>${lecteur.email}</td>
        <td>${lecteur.telephone}</td>
        <td>
          <button class="bouton-action bouton-modifier">Modifier</button>
          <button class="bouton-action bouton-supprimer">Supprimer</button>
        </td>
      `;

      //Attacher l'événement sur le bouton mail juste après la création
      const btn_modifier = ligne.querySelector('.bouton-modifier');
      Modifier(btn_modifier);

      listeLecteurs.appendChild(ligne);
    });
}

// Afficher la liste initiale
afficherLecteurs();
// Recherche dynamique
champRecherche.addEventListener("input", e => {
  afficherLecteurs(e.target.value);
});




//  GESTIONS DES FENÊTRES POP-UP

// --- Fonctions utilitaires ---
function ouvrirPopup(pop) {
  pop.style.display = "flex";
}

function fermerPopup(pop) {
  pop.style.display = "none";
}



// Récupération des éléments
const popup = document.getElementById("popup");
const boutonNouveau = document.getElementById("bouton-ajouter");

// --- Ouvrir le popup d'ajout ---
boutonNouveau.addEventListener("click", () => {
  ouvrirPopup(popup);
  document.getElementById('titre-popup').textContent='Ajouter un nouveau lecteur';
  document.getElementById('maj-lecteur').style.display='none';
  document.getElementById('Enregistrer-lecteur').style.display='block'

});



// --- Ouvrir le popup de modification ---
//const boutonsModifier = document.querySelectorAll(".bouton-modifier");

function Modifier(btn){
    btn.addEventListener("click", (e) => {
    const ligne = e.target.closest("tr");
    const nom = ligne.children[0].innerText;
    const email = ligne.children[1].innerText;
    const tel = ligne.children[2].innerText;

    // Remplir le formulaire
    document.getElementById("nom-lecteur").value = nom;
    document.getElementById("email-lecteur").value = email;
    document.getElementById("telephone-lecteur").value = tel;

    document.getElementById('Enregistrer-lecteur').style.display='none';
    document.getElementById('maj-lecteur').style.display='block';

    document.getElementById('titre-popup').textContent="Modifier les informations";
    ouvrirPopup(popup);

  });
}

  

// --- Fermer Popup ---
const Btnfermer= document.getElementById('fermer-popup');
Btnfermer.style.background='red';
Btnfermer.addEventListener('click', ()=>{fermerPopup(popup)});



  