# BI-KE - Système de Gestion de Bibliothèque

Application web complète pour gérer une bibliothèque avec gestion des livres, lecteurs, prêts et historique.

## 🚀 Installation

```bash
npm install
```

## 📦 Dépendances

- **express** (^5.1.0) - Framework web
- **sqlite3** (^5.1.7) - Base de données
- **body-parser** (^2.2.0) - Middleware pour parser les requêtes JSON
- **nodemon** (^3.1.10) - Dev dependency pour le rechargement automatique

## 🎯 Démarrage

### Mode développement
```bash
npm run dev
```

### Mode production
```bash
npm start
```

L'application sera disponible sur **http://localhost:3000**

## 📁 Structure du Projet

```
bike/
├── index.js                        # Point d'entrée du serveur Express
├── db.js                           # Configuration SQLite + migrations
├── package.json                    # Dépendances npm
├── .gitignore                      # Fichiers à exclure de Git
├── routes/
│   ├── livres.js                   # API CRUD pour les livres
│   ├── lecteurs.js                 # API CRUD pour les lecteurs
│   └── emprunts.js                 # API CRUD pour les emprunts
└── public/
    ├── Gestion_Livres.html         # Interface gestion livres
    ├── Gestion_Lecteurs.html       # Interface gestion lecteurs
    ├── Gestion_Prêt.html           # Interface gestion emprunts
    ├── Historique.html             # Interface historique
    ├── css/
    │   ├── livre.css               # Styles gestion livres
    │   ├── lecteur.css             # Styles gestion lecteurs
    │   ├── prêt.css                # Styles gestion emprunts + autocomplétion
    │   └── historique.css          # Styles historique
    └── js/
        ├── fetch-api.js            # Utilitaires API (GET, POST, PUT, DELETE)
        ├── livres.js               # Logique frontend livres
        ├── lecteurs.js             # Logique frontend lecteurs
        ├── prêts-ameliore.js       # Logique frontend emprunts (avec autocomplétion)
        └── historique.js           # Logique frontend historique
```

## 🔧 Fonctionnalités

### 📚 Gestion des Livres
- Ajouter un nouveau livre (titre, auteur, nombre d'exemplaires, catégorie, statut)
- Modifier les informations d'un livre
- Supprimer un livre
- Rechercher des livres par titre ou auteur
- Voir le statut (Disponible/Indisponible)

### 👥 Gestion des Lecteurs
- Ajouter un nouveau lecteur (nom, email, téléphone, adresse)
- Modifier les informations d'un lecteur
- Supprimer un lecteur
- Rechercher des lecteurs

### 📖 Gestion des Prêts
- **Autocomplétion dynamique** pour la sélection des livres et lecteurs
- Créer un nouveau prêt avec validation du stock disponible
- Modifier un prêt existant (dates, statut, lecteur, livre)
- **Gestion automatique des exemplaires** (stock mis à jour automatiquement)
- Marquer un livre comme rendu (statut "remis")
- Voir les prêts en cours et terminés
- Supprimer un prêt avec confirmation
- Interface responsive (mobile, tablette, desktop)

### 📊 Historique
- Voir l'historique complet des prêts remis
- Statistiques par mois
- Voir les retards
- Calculer la durée des prêts

## 🔌 API Endpoints

### Livres
- `GET /livres` - Récupérer tous les livres
- `GET /livres/:id` - Récupérer un livre spécifique
- `POST /livres` - Créer un nouveau livre
- `PUT /livres/:id` - Modifier un livre
- `DELETE /livres/:id` - Supprimer un livre

### Lecteurs
- `GET /lecteurs` - Récupérer tous les lecteurs
- `GET /lecteurs/:id` - Récupérer un lecteur spécifique
- `POST /lecteurs` - Créer un nouveau lecteur
- `PUT /lecteurs/:id` - Modifier un lecteur
- `DELETE /lecteurs/:id` - Supprimer un lecteur

### Emprunts
- `GET /emprunts` - Récupérer tous les emprunts
- `GET /emprunts/:id` - Récupérer un emprunt spécifique
- `POST /emprunts` - Créer un nouveau emprunt
- `PUT /emprunts/:id` - Modifier un emprunt
- `DELETE /emprunts/:id` - Supprimer un emprunt

## 💡 Utilisation

1. Lancez l'application avec `npm start`
2. Ouvrez votre navigateur sur `http://localhost:3000`
3. Naviguez entre les différentes sections via le menu latéral
4. Utilisez la barre de recherche pour filtrer les résultats
5. Utilisez les boutons d'action pour gérer les livres, lecteurs et prêts

## 🎨 Interface Utilisateur

L'application dispose de 4 pages principales:

1. **Gestion des Livres** - Interface pour gérer le catalogue de livres
2. **Gestion des Lecteurs** - Interface pour gérer les membres de la bibliothèque
3. **Gestion des Prêts** - Interface pour gérer les emprunts en cours
4. **Historique** - Visualisation de l'historique complet des prêts

## ✨ Fonctionnalités Avancées

### 🔍 Autocomplétion Intelligente
- **Recherche en temps réel** avec debounce (300ms) pour optimiser les performances
- **Suggestions enrichies** : nom + email pour les lecteurs, titre + auteur + stock pour les livres
- **Validation des stocks** : impossible d'emprunter si aucun exemplaire disponible

### 📊 Gestion Automatique des Stocks
Le système gère automatiquement le nombre d'exemplaires disponibles :
- **Ajout d'un prêt "en cours"** → -1 exemplaire
- **Modification de statut à "remis"** → +1 exemplaire
- **Suppression d'un prêt en cours** → +1 exemplaire (restitution automatique)

### 📱 Interface Responsive
- Design adaptatif pour mobile, tablette et desktop
- Tableaux scrollables sur petits écrans
- Popups optimisées pour tous les formats
- Navigation tactile fluide

### ⌨️ Raccourcis Clavier
- **ESC** : Ferme toutes les popups/modales
- Aucune animation de transition (navigation instantanée)

## ✅ Tests Effectués

Tous les tests API sont passés avec succès:
- ✅ Création de livres
- ✅ Création de lecteurs (avec adresse)
- ✅ Création d'emprunts
- ✅ Modification de livres et emprunts
- ✅ Récupération de toutes les données avec les bonnes structures

## 📝 Notes

- La base de données SQLite (`bibliotheque.db`) est créée automatiquement au premier lancement
- Les tables sont créées automatiquement si elles n'existent pas
- L'application utilise une architecture REST API avec un frontend vanilla JavaScript
- La recherche est en temps réel avec mise en surbrillance des résultats
