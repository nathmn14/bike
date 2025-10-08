
// Sélection des éléments du DOM
const btn_Ajouter = document.getElementById('ajouter-livre');
const popup = document.getElementById('popup');
const btn_Enregistrer = document.getElementById('Enregistrer-livre');
const btn_fermer = document.getElementById('fermer-popup');
const form_livre = document.getElementById('formulaire-livre');

let livres = [];
let mode_edition = false;
let livre_en_cours = null;

function ouvrir_popup(p) {
    p.style.display = 'flex';
}

function fermer_popup(p) {
    p.style.display = 'none';
    form_livre.reset();
}

btn_Ajouter.addEventListener('click', () => {
    mode_edition = false;
    livre_en_cours = null;
    document.getElementById('titre-popup').textContent = 'Ajouter un nouveau livre';
    ouvrir_popup(popup);
});

btn_fermer.addEventListener('click', () => fermer_popup(popup));


// Affichage des livres
const liste_livre = document.querySelector('.liste-livres');

async function afficher_tableau(filtre = "") {
    try {
        if (livres.length === 0) {
            livres = await API.getLivres();
        }

        filtre = filtre.trim();
        const regex_echap = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        
        const livresFiltres = livres.filter(l => 
            l.titre.toLowerCase().includes(filtre.toLowerCase()) ||
            l.auteur.toLowerCase().includes(filtre.toLowerCase())
        );

        const surligner = texte => {
            if (!filtre) return texte;
            const regex = new RegExp(`(${regex_echap(filtre)})`, 'gi');
            return texte.replace(regex, '<span class="recherche">$1</span>');
        };

        liste_livre.innerHTML = livresFiltres.map(l => `
            <tr>
                <td>${surligner(l.titre)}</td>
                <td>${l.auteur}</td>
                <td>${l.nombre_exemplaires}</td>
                <td>${l.categorie || 'Non définie'}</td>
                <td><span class="statut-${l.statut.toLowerCase()}">${l.statut}</span></td>
                <td>
                    <button onclick="modifier_livre(${l.id})" class="bouton-action bouton-modifier">Modifier</button>
                    <button onclick="supprimer_livre(${l.id})" class="bouton-action bouton-supprimer">Supprimer</button>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors du chargement des livres');
    }
}

// Modification d'un livre
async function modifier_livre(id) {
    const livre = livres.find(l => l.id === id);
    if (!livre) return;

    mode_edition = true;
    livre_en_cours = id;
    
    document.getElementById('titre-popup').textContent = 'Modifier les informations du livre';
    document.getElementById('titre').value = livre.titre;
    document.getElementById('auteur').value = livre.auteur;
    document.getElementById('exemplaire').value = livre.nombre_exemplaires;
    document.getElementById('categorie').value = livre.categorie || '';
    document.getElementById('statut').value = livre.statut;
    
    ouvrir_popup(popup);
}

// Suppression d'un livre
async function supprimer_livre(id) {
    if (!confirm('Voulez-vous vraiment supprimer ce livre ?')) return;
    
    try {
        await API.deleteLivre(id);
        livres = await API.getLivres();
        afficher_tableau();
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression du livre');
    }
}

// Gestion du formulaire
form_livre.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const livre = {
        titre: document.getElementById('titre').value,
        auteur: document.getElementById('auteur').value,
        nombre_exemplaires: parseInt(document.getElementById('exemplaire').value),
        categorie: document.getElementById('categorie').value,
        statut: document.getElementById('statut').value
    };

    try {
        if (mode_edition) {
            await API.updateLivre(livre_en_cours, livre);
        } else {
            await API.createLivre(livre);
        }
        
        livres = await API.getLivres();
        afficher_tableau();
        fermer_popup(popup);
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de l\'enregistrement du livre');
    }
});

// Recherche
const barre_recherche = document.getElementById('barre-recherche');
barre_recherche.addEventListener('input', e => {
    afficher_tableau(e.target.value);
});

// Initialisation
window.addEventListener('load', () => {
    afficher_tableau();
});

