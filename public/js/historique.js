// Sélecteurs
const barreRecherche = document.getElementById('barre-recherche');
const listeOctobre = document.querySelector('.liste-octobre');
const listeSeptembre = document.querySelector('.liste-septembre');

// État
let emprunts = [];

// Charger les emprunts
async function chargerEmprunts() {
    try {
        emprunts = await API.getEmprunts();
    } catch (error) {
        console.error('Erreur lors du chargement des emprunts:', error);
    }
}

// Calculer la durée du prêt
function calculerDuree(dateEmprunt, dateRemise) {
    const debut = new Date(dateEmprunt);
    const fin = new Date(dateRemise);
    const diffTime = Math.abs(fin - debut);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return `${diffDays} jours`;
}

// Filtrer les emprunts par mois
function filtrerParMois(mois, annee) {
    return emprunts.filter(e => {
        if (!e.date_remise) return false;
        const date = new Date(e.date_remise);
        return date.getMonth() === mois && date.getFullYear() === annee;
    });
}

// Afficher un tableau d'emprunts
function afficherTableau(tableau, element, filtre = "") {
    filtre = filtre.trim();
    const regex_echap = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    element.innerHTML = "";

    const empruntsFiltre = tableau.filter(e =>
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

        const duree = calculerDuree(e.date_emprunt, e.date_remise);
        const dateEmpruntObj = new Date(e.date_emprunt);
        const dateRemiseObj = new Date(e.date_remise);
        
        // Vérifier si le retour est en retard (simplifié - on suppose une durée max de 30 jours)
        const diffTime = dateRemiseObj - dateEmpruntObj;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const estEnRetard = diffDays > 30;
        const statutClass = estEnRetard ? 'statut-retard' : 'statut-encours';

        ligne.innerHTML = `
            <td>${index + 1}</td>
            <td>${surligner(e.lecteur)}</td>
            <td>${surligner(e.livre)}</td>
            <td>Du <strong>${e.date_emprunt}</strong> au <strong>${e.date_remise}</strong> (${duree})</td>
            <td><span class="statut ${statutClass}">${e.date_remise}</span></td>
        `;

        element.appendChild(ligne);
    });
}

// Mettre à jour les statistiques
function mettreAJourStats(mois, annee, elementStat) {
    const empruntsduMois = filtrerParMois(mois, annee);
    const total = empruntsduMois.length;
    
    let retards = 0;
    empruntsduMois.forEach(e => {
        const dateEmprunt = new Date(e.date_emprunt);
        const dateRemise = new Date(e.date_remise);
        const diffDays = Math.ceil((dateRemise - dateEmprunt) / (1000 * 60 * 60 * 24));
        if (diffDays > 30) retards++;
    });

    if (elementStat) {
        elementStat.querySelector('p:nth-of-type(1)').textContent = `Livres remis : ${total}`;
        elementStat.querySelector('p:nth-of-type(2)').textContent = `Retard : ${retards}`;
    }
}

// Afficher tous les tableaux
function afficherTousLesTableaux(filtre = "") {
    const dateActuelle = new Date();
    const moisActuel = dateActuelle.getMonth();
    const anneeActuelle = dateActuelle.getFullYear();
    
    // Octobre 2025 (mois 9 en JS car janvier = 0)
    const empruntsOctobre = filtrerParMois(9, 2025);
    afficherTableau(empruntsOctobre, listeOctobre, filtre);
    
    // Septembre 2025 (mois 8)
    const empruntsSeptembre = filtrerParMois(8, 2025);
    afficherTableau(empruntsSeptembre, listeSeptembre, filtre);

    // Mettre à jour les stats
    const statOctobre = document.querySelector('.stat:first-of-type');
    const statSeptembre = document.querySelector('.stat:last-of-type');
    
    mettreAJourStats(9, 2025, statOctobre);
    mettreAJourStats(8, 2025, statSeptembre);
}

// Recherche dynamique
barreRecherche.addEventListener('input', e => {
    afficherTousLesTableaux(e.target.value);
});

// Initialisation
window.addEventListener('load', async () => {
    await chargerEmprunts();
    afficherTousLesTableaux();
});
