
          const btn_Ajouter= document.getElementById('ajouter-prêt');
      const popup= document.getElementById('popup');
      const popup_mail= document.getElementById('popup-mail');
      const btn_Enregistrer= document.getElementById('Enregistrer-prêt');
      const btn_fermer= document.getElementById('fermer-ajout');

      function ouvrir_popup(p){
        p.style.display='flex';
       }

       function fermer_popup(p){
        p.style.display='none';
       } 
      
      btn_Ajouter.addEventListener('click', () => {
            ouvrir_popup(popup);
          } );
       
       btn_fermer.addEventListener('click', ()=> {fermer_popup(popup)} );




          
       var tableau = [
              {lecteur: "jean-charles nawej" , livres:'cathechisme de l eglise catholique', date :"25/5/2025" , retour:"26/7/2025", statut: 'en cours'},
              {lecteur: "Nathan" , livres:'priere', date :"5/9/2025" , retour:"6/7/2025", statut :'en retard'}
            ]


            // afficher les livres
       const liste_pret= document.querySelector('#liste-prêts');
       function afficher_tableau(filtre = "") {
  // nettoyer la recherche (supprimer espaces superflus)
  filtre = filtre.trim();

  // utilitaire pour échapper les caractères spéciaux avant de construire la RegExp
  const regex_echap = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  liste_pret.innerHTML = "";

  tableau
    .filter(l =>
      l.livres.toLowerCase().includes(filtre.toLowerCase()) ||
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
        <td>${surligner(l.livres)}</td>
        <td>${l.date}</td>
        <td>${l.retour}</td>
        <td><span class="statut">${l.statut}</span></td>
        <td>
          <button class="bouton-action remettre-livre">Récupérer</button>
          <button class="bouton-action envoyer-mail">Email</button>
        </td>
      `;

      // Couleur selon le statut
      const statut = ligne.querySelector('.statut');
      if (l.statut === 'en cours') {
        statut.classList.add('statut-encours');
      } else if (l.statut === 'en retard') {
        statut.classList.add('statut-retard');
      }

      // Attacher l'événement sur le bouton mail (sécurisé si null)
      const boutonMail = ligne.querySelector('.envoyer-mail');
      if (boutonMail) {
        boutonMail.addEventListener('click', () => ouvrir_popup(popup_mail));
      }

      liste_pret.appendChild(ligne);
    });
}
       afficher_tableau();
   
       
       //barre de recherche
      const barre_recherche= document.getElementById('barre-recherche');
      barre_recherche.addEventListener('input', e => {afficher_tableau(e.target.value);});
       

            document.getElementById('fermer-mail').addEventListener('click', () => fermer_popup(popup_mail));
       
    
    
