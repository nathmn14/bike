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

// Fonctions utilitaires
function ouvrirPopup() {
    popup.style.display = "flex";
}

function fermerPopup() {
    popup.style.display = "none";
    formLecteur.reset();
    mode_edition = false;
    lecteur_en_cours = null;
}

// Fermeture avec ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.style.display === 'flex') {
        fermerPopup();
    }
});

// Fonction d'affichage
async function afficherLecteurs(filtre = "") {
    try {
        if (lecteurs.length === 0) {
            lecteurs = await API.getLecteurs();
        }

        filtre = filtre.trim();
        const regex_echap = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

        const lecteursFiltres = lecteurs.filter(l =>
            l.nom.toLowerCase().includes(filtre.toLowerCase()) ||
            l.email.toLowerCase().includes(filtre.toLowerCase()) ||
            l.telephone.toLowerCase().includes(filtre.toLowerCase()) ||
            (l.adresse && l.adresse.toLowerCase().includes(filtre.toLowerCase()))
        );

        const surligner = texte => {
            if (!filtre) return texte;
            const regex = new RegExp(`(${regex_echap(filtre)})`, 'gi');
            return texte.replace(regex, '<span class="recherche">$1</span>');
        };

        listeLecteurs.innerHTML = lecteursFiltres.map((lecteur, index) => `
            <tr>
                <td>${index + 1}</td>
                <td>${surligner(lecteur.nom)}</td>
                <td>${lecteur.email}</td>
                <td>${lecteur.telephone}</td>
                <td>
                    <button onclick="modifierLecteur(${lecteur.id})" class="bouton-action bouton-modifier">
                        Modifier
                    </button>
                    <button onclick="supprimerLecteur(${lecteur.id})" class="bouton-action bouton-supprimer">
                        Supprimer
                    </button>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors du chargement des lecteurs');
    }
}

// Modification d'un lecteur
async function modifierLecteur(id) {
    const lecteur = lecteurs.find(l => l.id === id);
    if (!lecteur) return;

    mode_edition = true;
    lecteur_en_cours = id;

    document.getElementById('titre-popup').textContent = 'Modifier les informations';
    document.getElementById("nom-lecteur").value = lecteur.nom;
    document.getElementById("email-lecteur").value = lecteur.email;
    document.getElementById("telephone-lecteur").value = lecteur.telephone;
    document.getElementById("adresse-lecteur").value = lecteur.adresse || "";

    document.getElementById('Enregistrer-lecteur').style.display = 'none';
    document.getElementById('maj-lecteur').style.display = 'block';

    ouvrirPopup();
}

// Suppression d'un lecteur
async function supprimerLecteur(id) {
    if (!confirm('Voulez-vous vraiment supprimer ce lecteur ?')) return;

    try {
        await API.deleteLecteur(id);
        lecteurs = await API.getLecteurs();
        afficherLecteurs();
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression du lecteur');
    }
}

// Événements
boutonNouveau.addEventListener("click", () => {
    mode_edition = false;
    lecteur_en_cours = null;
    document.getElementById('titre-popup').textContent = 'Ajouter un nouveau lecteur';
    document.getElementById('maj-lecteur').style.display = 'none';
    document.getElementById('Enregistrer-lecteur').style.display = 'block';
    ouvrirPopup();
});

btnFermer.addEventListener('click', fermerPopup);

formLecteur.addEventListener('submit', async (e) => {
    e.preventDefault();

    const lecteur = {
        nom: document.getElementById("nom-lecteur").value,
        email: document.getElementById("email-lecteur").value,
        telephone: document.getElementById("telephone-lecteur").value,
        adresse: document.getElementById("adresse-lecteur").value
    };

    try {
        if (mode_edition) {
            await API.updateLecteur(lecteur_en_cours, lecteur);
        } else {
            await API.createLecteur(lecteur);
        }
        
        lecteurs = await API.getLecteurs();
        afficherLecteurs();
        fermerPopup();
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de l\'enregistrement du lecteur');
    }
});

champRecherche.addEventListener("input", e => {
    afficherLecteurs(e.target.value);
});

// Initialisation
window.addEventListener('load', () => {
    afficherLecteurs();
});