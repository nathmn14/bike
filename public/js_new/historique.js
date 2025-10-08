
            var tableau = [
              {lecteur: "jean-charles nawej" , livre:'cathechisme', date_prêt :"15-9-2025" , date_retour:"2-10-2025", date_remise:"2-10-2025"},
              {lecteur: "Nathan"             ,  livre:'Doctrine'  , date_prêt :"15-9-2025" , date_retour:"10-10-2025" , date_remise :"15-10-2025"}
            ]


            // afficher les livres
       const liste_pret= document.querySelector('.liste-octobre');
       function afficher_tableau(filtre = "") {
  // nettoyer la recherche (supprimer espaces superflus)
  filtre = filtre.trim();

  // utilitaire pour échapper les caractères spéciaux avant de construire la RegExp
  const regex_echap = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  liste_pret.innerHTML = "";

  tableau
    .filter(l =>
      l.livre.toLowerCase().includes(filtre.toLowerCase()) ||
      l.lecteur.toLowerCase().includes(filtre.toLowerCase())
    )
    .forEach(l => {
      const ligne = document.createElement('tr');

      // fonction pour surligner la partie correspondante
      const surligner = texte => {
        if (!filtre) return texte;
        const regex = new RegExp(`(${regex_echap(filtre)})`, 'gi');
        return texte.replace(regex, '<span class="recherche">$1</span>');
      };

      ligne.innerHTML = `
        <td>${surligner(l.lecteur)}</td>
        <td>${surligner(l.livre)}</td>
        <td>Du <strong>${l.date_prêt}</strong> au <strong>${l.date_retour}</strong></td>
        <td><span class="statut">${l.date_remise}</span></td>
      `;

      // Couleur selon le statut
      const statut = ligne.querySelector('.statut');
      if (l.date_remise<=l.date_retour) {
        statut.classList.add('statut-encours');
      } else if (l.date_remise>l.date_retour) {
        statut.classList.add('statut-retard');
      }


      liste_pret.appendChild(ligne);
    });
}
       afficher_tableau();
   
       
       //barre de recherche
      const barre_recherche= document.getElementById('barre-recherche');
      barre_recherche.addEventListener('input', e => {
        afficher_tableau(e.target.value);
        afficher_tableau_S(e.target.value);//pour le mois de septembre
    
    });

      













// LIVRES DU MOIS DE SEPTEMBRE (à supprimer plus tard)
            var tableau_S = [
              {lecteur: "jean-charles nawej" , livre:'cathechisme', date_prêt :"2-9-2025" , date_retour:"26-9-2025", date_remise:"20-9-2025"},
              {lecteur: "Nathan"             ,  livre:'Doctrine'  , date_prêt :"10-9-2025" , date_retour:"25-9-2025" , date_remise :"25-9-2025"},
              {lecteur: "jean-charles nawej" , livre:'cathechisme', date_prêt :"15-8-2025" , date_retour:"10-9-2025", date_remise:"12-9-2025"},
              {lecteur: "Nathan"             ,  livre:'Doctrine'  , date_prêt :"5-8-2025" , date_retour:"5-10-2025" , date_remise :"5-10-2025"}
            ]


            // afficher les livres
       const liste_pret_S= document.querySelector('.liste-septembre');
       function afficher_tableau_S(filtre = "") {
  // nettoyer la recherche (supprimer espaces superflus)
  filtre = filtre.trim();

  // utilitaire pour échapper les caractères spéciaux avant de construire la RegExp
  const regex_echap = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  liste_pret_S.innerHTML = "";

  tableau_S
    .filter(l =>
      l.livre.toLowerCase().includes(filtre.toLowerCase()) ||
      l.lecteur.toLowerCase().includes(filtre.toLowerCase())
    )
    .forEach(l => {
      const ligne = document.createElement('tr');

      // fonction pour surligner la partie correspondante
      const surligner = texte => {
        if (!filtre) return texte;
        const regex = new RegExp(`(${regex_echap(filtre)})`, 'gi');
        return texte.replace(regex, '<span class="recherche">$1</span>');
      };

      ligne.innerHTML = `
        <td>${surligner(l.lecteur)}</td>
        <td>${surligner(l.livre)}</td>
        <td>Du <strong>${l.date_prêt}</strong> au <strong>${l.date_retour}</strong></td>
        <td><span class="statut">${l.date_remise}</span></td>
      `;

      // Couleur selon le statut
      const statut_S = ligne.querySelector('.statut');
      if (l.date_remise<=l.date_retour) {
        statut_S.classList.add('statut-encours');
      } else if (l.date_remise>l.date_retour) {
        statut_S.classList.add('statut-retard');
      }


      liste_pret_S.appendChild(ligne);
    });
}
       afficher_tableau_S();
   








       