// ===== GESTION DES EMPRUNTS AMÉLIORÉE =====
// Avec autocomplétion, modification, suppression et gestion des exemplaires

// ===== SÉLECTEURS =====
const btnAjouter = document.getElementById('ajouter-prêt');
const popup = document.getElementById('popup');
const popupMail = document.getElementById('popup-mail');
const btnEnregistrer = document.getElementById('Enregistrer-prêt');
const btnModifier = document.getElementById('maj-emprunt');
const btnFermer = document.getElementById('fermer-ajout');
const listePrets = document.getElementById('liste-prêts');
const barreRecherche = document.getElementById('barre-recherche');
const formPopup = document.getElementById('form-popup');
const titrePopup = document.getElementById('titre-popup');

// Champs du formulaire
const inputLecteur = document.getElementById('nom-lecteur');
const inputLivre = document.getElementById('titre-livre');
const hiddenLecteurId = document.getElementById('lecteur-id');
const hiddenLivreId = document.getElementById('livre-id');
const inputDatePret = document.getElementById('date-prêt');
const inputDateRetour = document.getElementById('date-retour');
const selectStatut = document.getElementById('statut-emprunt');

// Suggestions d'autocomplétion
const lecteurSuggestions = document.getElementById('lecteur-suggestions');
const livreSuggestions = document.getElementById('livre-suggestions');
const clearLecteur = document.getElementById('clear-lecteur');
const clearLivre = document.getElementById('clear-livre');

// ===== ÉTAT =====
let emprunts = [];
let livres = [];
let lecteurs = [];
let modeEdition = false;
let empruntEnCours = null;
let ancienStatut = null; // Pour gérer la gestion des exemplaires

// Timers pour debounce
let lecteurTimeout = null;
let livreTimeout = null;

// ===== FONCTIONS UTILITAIRES =====

// Ouvrir popup
function ouvrirPopup() {
    popup.style.display = 'flex';
}

// Fermer popup et réinitialiser
function fermerPopup() {
    popup.style.display = 'none';
    formPopup.reset();
    modeEdition = false;
    empruntEnCours = null;
    ancienStatut = null;
    
    // Réinitialiser l'autocomplétion
    hiddenLecteurId.value = '';
    hiddenLivreId.value = '';
    lecteurSuggestions.classList.remove('active');
    livreSuggestions.classList.remove('active');
    inputLecteur.classList.remove('input-selected');
    inputLivre.classList.remove('input-selected');
    clearLecteur.classList.remove('visible');
    clearLivre.classList.remove('visible');
    
    // Afficher/cacher les bons boutons
    btnEnregistrer.style.display = 'block';
    btnModifier.style.display = 'none';
    titrePopup.textContent = 'Ajouter un prêt';
}

// Fermeture avec ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (popup.style.display === 'flex') {
            fermerPopup();
        }
        if (popupMail && popupMail.style.display === 'flex') {
            popupMail.style.display = 'none';
        }
    }
});

// ===== AUTOCOMPLÉTION AVEC DEBOUNCE =====

// Fonction de debounce générique
function debounce(func, delay) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), delay);
    };
}

// Autocomplétion pour les lecteurs
async function rechercherLecteurs(query) {
    if (query.length < 2) {
        lecteurSuggestions.classList.remove('active');
        return;
    }

    try {
        lecteurSuggestions.innerHTML = '<div class="autocomplete-loading">Recherche...</div>';
        lecteurSuggestions.classList.add('active');

        const response = await fetch('/lecteurs');
        if (!response.ok) throw new Error('Erreur lors de la recherche des lecteurs');
        
        const allLecteurs = await response.json();
        const filtered = allLecteurs.filter(l => 
            l.nom.toLowerCase().includes(query.toLowerCase()) ||
            (l.email && l.email.toLowerCase().includes(query.toLowerCase()))
        );

        afficherSuggestionsLecteurs(filtered);
    } catch (error) {
        console.error('Erreur:', error);
        lecteurSuggestions.innerHTML = '<div class="autocomplete-no-results">Erreur de recherche</div>';
    }
}

// Afficher suggestions de lecteurs
function afficherSuggestionsLecteurs(lecteurs) {
    if (lecteurs.length === 0) {
        lecteurSuggestions.innerHTML = '<div class="autocomplete-no-results">Aucun lecteur trouvé</div>';
        return;
    }

    lecteurSuggestions.innerHTML = lecteurs.map(l => `
        <div class="autocomplete-suggestion" data-id="${l.id}" data-nom="${l.nom}">
            <strong>${l.nom}</strong>
            ${l.email ? `<br><small style="color: #6b7280;">${l.email}</small>` : ''}
        </div>
    `).join('');

    // Ajouter événements de clic
    lecteurSuggestions.querySelectorAll('.autocomplete-suggestion').forEach(item => {
        item.addEventListener('click', () => {
            selectionnerLecteur(item.dataset.id, item.dataset.nom);
        });
    });
}

// Sélectionner un lecteur
function selectionnerLecteur(id, nom) {
    hiddenLecteurId.value = id;
    inputLecteur.value = nom;
    inputLecteur.classList.add('input-selected');
    clearLecteur.classList.add('visible');
    lecteurSuggestions.classList.remove('active');
}

// Autocomplétion pour les livres
async function rechercherLivres(query) {
    if (query.length < 2) {
        livreSuggestions.classList.remove('active');
        return;
    }

    try {
        livreSuggestions.innerHTML = '<div class="autocomplete-loading">Recherche...</div>';
        livreSuggestions.classList.add('active');

        const response = await fetch('/livres');
        if (!response.ok) throw new Error('Erreur lors de la recherche des livres');
        
        const allLivres = await response.json();
        const filtered = allLivres.filter(l => 
            l.titre.toLowerCase().includes(query.toLowerCase()) ||
            (l.auteur && l.auteur.toLowerCase().includes(query.toLowerCase()))
        );

        afficherSuggestionsLivres(filtered);
    } catch (error) {
        console.error('Erreur:', error);
        livreSuggestions.innerHTML = '<div class="autocomplete-no-results">Erreur de recherche</div>';
    }
}

// Afficher suggestions de livres
function afficherSuggestionsLivres(livres) {
    if (livres.length === 0) {
        livreSuggestions.innerHTML = '<div class="autocomplete-no-results">Aucun livre trouvé</div>';
        return;
    }

    livreSuggestions.innerHTML = livres.map(l => `
        <div class="autocomplete-suggestion" data-id="${l.id}" data-titre="${l.titre}">
            <strong>${l.titre}</strong>
            ${l.auteur ? `<br><small style="color: #6b7280;">par ${l.auteur}</small>` : ''}
            ${l.nombre_exemplaires !== undefined ? `<br><small style="color: ${l.nombre_exemplaires > 0 ? '#22c55e' : '#ef4444'};">📚 ${l.nombre_exemplaires} exemplaire(s)</small>` : ''}
        </div>
    `).join('');

    // Ajouter événements de clic
    livreSuggestions.querySelectorAll('.autocomplete-suggestion').forEach(item => {
        item.addEventListener('click', () => {
            selectionnerLivre(item.dataset.id, item.dataset.titre);
        });
    });
}

// Sélectionner un livre
function selectionnerLivre(id, titre) {
    hiddenLivreId.value = id;
    inputLivre.value = titre;
    inputLivre.classList.add('input-selected');
    clearLivre.classList.add('visible');
    livreSuggestions.classList.remove('active');
}

// Debounce des recherches
const rechercherLecteursDebounced = debounce(rechercherLecteurs, 300);
const rechercherLivresDebounced = debounce(rechercherLivres, 300);

// Événements sur les inputs
inputLecteur.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    if (!hiddenLecteurId.value || inputLecteur.value !== inputLecteur.dataset.selectedName) {
        hiddenLecteurId.value = '';
        inputLecteur.classList.remove('input-selected');
        clearLecteur.classList.remove('visible');
    }
    rechercherLecteursDebounced(query);
});

inputLivre.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    if (!hiddenLivreId.value || inputLivre.value !== inputLivre.dataset.selectedTitle) {
        hiddenLivreId.value = '';
        inputLivre.classList.remove('input-selected');
        clearLivre.classList.remove('visible');
    }
    rechercherLivresDebounced(query);
});

// Boutons pour effacer la sélection
clearLecteur.addEventListener('click', () => {
    inputLecteur.value = '';
    hiddenLecteurId.value = '';
    inputLecteur.classList.remove('input-selected');
    clearLecteur.classList.remove('visible');
    lecteurSuggestions.classList.remove('active');
    inputLecteur.focus();
});

clearLivre.addEventListener('click', () => {
    inputLivre.value = '';
    hiddenLivreId.value = '';
    inputLivre.classList.remove('input-selected');
    clearLivre.classList.remove('visible');
    livreSuggestions.classList.remove('active');
    inputLivre.focus();
});

// Fermer suggestions en cliquant ailleurs
document.addEventListener('click', (e) => {
    if (!inputLecteur.contains(e.target) && !lecteurSuggestions.contains(e.target)) {
        lecteurSuggestions.classList.remove('active');
    }
    if (!inputLivre.contains(e.target) && !livreSuggestions.contains(e.target)) {
        livreSuggestions.classList.remove('active');
    }
});

// ===== CHARGEMENT DES DONNÉES =====

async function chargerDonnees() {
    try {
        emprunts = await API.getEmprunts();
        livres = await API.getLivres();
        lecteurs = await API.getLecteurs();
    } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        alert('Erreur lors du chargement des données');
    }
}

// ===== AFFICHAGE DES EMPRUNTS =====

function afficherTableau(filtre = "") {
    filtre = filtre.trim();
    const regex_echap = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    listePrets.innerHTML = "";

    const empruntsFiltre = emprunts.filter(e =>
        e.livre.toLowerCase().includes(filtre.toLowerCase()) ||
        e.lecteur.toLowerCase().includes(filtre.toLowerCase())
    );

    empruntsFiltre.forEach((e, index) => {
        const ligne = document.createElement('tr');

        const surligner = texte => {
            if (!filtre) return texte;
            const regex = new RegExp(`(${regex_echap(filtre)})`, 'gi');
            return texte.replace(regex, '<span class="recherche">$1</span>');
        };

        const statut = e.statut || (e.date_remise ? 'remis' : 'en cours');
        const statutClass = statut === 'remis' ? 'statut-remis' : 'statut-encours';

        ligne.innerHTML = `
            <td>${index + 1}</td>
            <td>${surligner(e.lecteur)}</td>
            <td>${surligner(e.livre)}</td>
            <td>${e.date_emprunt}</td>
            <td>${e.date_remise || 'En cours'}</td>
            <td><span class="statut ${statutClass}">${statut}</span></td>
            <td>
                <button class="bouton-action bouton-modifier" data-id="${e.id}">Modifier</button>
                <button class="bouton-action bouton-supprimer" data-id="${e.id}">Supprimer</button>
            </td>
        `;

        // Événement pour modifier
        const btnMod = ligne.querySelector('.bouton-modifier');
        btnMod.addEventListener('click', () => modifierEmprunt(e.id));

        // Événement pour supprimer
        const btnSupprimer = ligne.querySelector('.bouton-supprimer');
        btnSupprimer.addEventListener('click', () => supprimerEmprunt(e.id));

        listePrets.appendChild(ligne);
    });
}

// ===== MODIFICATION D'UN EMPRUNT =====

async function modifierEmprunt(id) {
    const emprunt = emprunts.find(e => e.id === id);
    if (!emprunt) {
        alert('Emprunt introuvable');
        return;
    }

    modeEdition = true;
    empruntEnCours = id;
    ancienStatut = emprunt.statut || (emprunt.date_remise ? 'remis' : 'en cours');

    // Pré-remplir le formulaire
    titrePopup.textContent = 'Modifier le prêt';
    
    // Lecteur
    const lecteur = lecteurs.find(l => l.id === emprunt.lecteur_id);
    if (lecteur) {
        inputLecteur.value = lecteur.nom;
        hiddenLecteurId.value = lecteur.id;
        inputLecteur.classList.add('input-selected');
        clearLecteur.classList.add('visible');
        inputLecteur.dataset.selectedName = lecteur.nom;
    }

    // Livre
    const livre = livres.find(l => l.id === emprunt.livre_id);
    if (livre) {
        inputLivre.value = livre.titre;
        hiddenLivreId.value = livre.id;
        inputLivre.classList.add('input-selected');
        clearLivre.classList.add('visible');
        inputLivre.dataset.selectedTitle = livre.titre;
    }

    // Dates et statut
    inputDatePret.value = emprunt.date_emprunt;
    inputDateRetour.value = emprunt.date_remise || '';
    selectStatut.value = emprunt.statut || (emprunt.date_remise ? 'remis' : 'en cours');

    // Afficher bouton modifier
    btnEnregistrer.style.display = 'none';
    btnModifier.style.display = 'block';

    ouvrirPopup();
}

// ===== SUPPRESSION D'UN EMPRUNT =====

async function supprimerEmprunt(id) {
    if (!confirm('Voulez-vous vraiment supprimer cet emprunt ?')) return;

    try {
        const emprunt = emprunts.find(e => e.id === id);
        
        // Si l'emprunt était en cours, on restitue l'exemplaire
        if (emprunt && emprunt.statut === 'en cours') {
            const livre = livres.find(l => l.id === emprunt.livre_id);
            if (livre) {
                await API.updateLivre(livre.id, {
                    ...livre,
                    nombre_exemplaires: livre.nombre_exemplaires + 1
                });
            }
        }

        await API.deleteEmprunt(id);
        await chargerDonnees();
        afficherTableau(barreRecherche.value);
        alert('Emprunt supprimé avec succès');
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression de l\'emprunt');
    }
}

// ===== GESTION DES EXEMPLAIRES =====

async function gererExemplaires(livreId, ancienStatut, nouveauStatut) {
    // Si le statut passe de "en cours" à "remis", on augmente les exemplaires
    // Si le statut passe de "remis" à "en cours", on diminue les exemplaires
    
    const livre = livres.find(l => l.id === livreId);
    if (!livre) return;

    let nouvelleQuantite = livre.nombre_exemplaires;

    if (ancienStatut === 'en cours' && nouveauStatut === 'remis') {
        // Le livre est rendu : +1 exemplaire
        nouvelleQuantite += 1;
    } else if (ancienStatut === 'remis' && nouveauStatut === 'en cours') {
        // Le livre est re-emprunté : -1 exemplaire
        nouvelleQuantite -= 1;
    }

    if (nouvelleQuantite !== livre.nombre_exemplaires) {
        try {
            await API.updateLivre(livreId, {
                ...livre,
                nombre_exemplaires: nouvelleQuantite
            });
        } catch (error) {
            console.error('Erreur lors de la mise à jour des exemplaires:', error);
        }
    }
}

// ===== SOUMISSION DU FORMULAIRE =====

formPopup.addEventListener('submit', async (e) => {
    e.preventDefault();

    const livreId = parseInt(hiddenLivreId.value);
    const lecteurId = parseInt(hiddenLecteurId.value);
    const datePret = inputDatePret.value;
    const dateRetour = inputDateRetour.value || null;
    const statut = selectStatut.value;

    // Validation
    if (!livreId || !lecteurId) {
        alert('Veuillez sélectionner un lecteur et un livre valides');
        return;
    }

    try {
        if (modeEdition) {
            // MODE MODIFICATION
            await API.updateEmprunt(empruntEnCours, {
                livre_id: livreId,
                lecteur_id: lecteurId,
                date_emprunt: datePret,
                date_remise: dateRetour,
                statut: statut
            });

            // Gérer les exemplaires si changement de statut
            await gererExemplaires(livreId, ancienStatut, statut);

            alert('Emprunt modifié avec succès');
        } else {
            // MODE AJOUT
            // Si on ajoute un emprunt "en cours", on diminue les exemplaires
            if (statut === 'en cours') {
                const livre = livres.find(l => l.id === livreId);
                if (livre && livre.nombre_exemplaires > 0) {
                    await API.updateLivre(livreId, {
                        ...livre,
                        nombre_exemplaires: livre.nombre_exemplaires - 1
                    });
                } else if (livre && livre.nombre_exemplaires <= 0) {
                    alert('Ce livre n\'a plus d\'exemplaires disponibles');
                    return;
                }
            }

            await API.createEmprunt({
                livre_id: livreId,
                lecteur_id: lecteurId,
                date_emprunt: datePret,
                date_remise: dateRetour,
                statut: statut
            });

            alert('Emprunt ajouté avec succès');
        }

        await chargerDonnees();
        afficherTableau(barreRecherche.value);
        fermerPopup();
    } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de l\'enregistrement de l\'emprunt');
    }
});

// ===== ÉVÉNEMENTS =====

btnAjouter.addEventListener('click', () => {
    modeEdition = false;
    empruntEnCours = null;
    ancienStatut = null;
    titrePopup.textContent = 'Ajouter un prêt';
    btnEnregistrer.style.display = 'block';
    btnModifier.style.display = 'none';
    // Mettre la date d'aujourd'hui par défaut
    const today = new Date().toISOString().split('T')[0];
    inputDatePret.value = today;
    selectStatut.value = 'en cours';
    ouvrirPopup();
});

btnFermer.addEventListener('click', () => {
    fermerPopup();
});

// Recherche en temps réel
barreRecherche.addEventListener('input', e => {
    afficherTableau(e.target.value);
});

// Gestion du popup mail (si nécessaire)
if (popupMail) {
    const btnFermerMail = document.getElementById('fermer-mail');
    if (btnFermerMail) {
        btnFermerMail.addEventListener('click', () => {
            popupMail.style.display = 'none';
        });
    }
}

// ===== INITIALISATION =====

window.addEventListener('load', async () => {
    await chargerDonnees();
    afficherTableau();
});
