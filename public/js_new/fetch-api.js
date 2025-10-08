// Utilitaire pour les appels API
const API = {
    // Livres
    async getLivres() {
        const response = await fetch('/livres');
        if (!response.ok) throw new Error('Erreur lors du chargement des livres');
        return await response.json();
    },

    async createLivre(livre) {
        const response = await fetch('/livres', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(livre)
        });
        if (!response.ok) throw new Error('Erreur lors de l\'ajout du livre');
        return await response.json();
    },

    async updateLivre(id, livre) {
        const response = await fetch(`/livres/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(livre)
        });
        if (!response.ok) throw new Error('Erreur lors de la modification du livre');
        return await response.json();
    },

    async deleteLivre(id) {
        const response = await fetch(`/livres/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Erreur lors de la suppression du livre');
        return await response.json();
    },

    // Lecteurs
    async getLecteurs() {
        const response = await fetch('/lecteurs');
        if (!response.ok) throw new Error('Erreur lors du chargement des lecteurs');
        return await response.json();
    },

    async createLecteur(lecteur) {
        const response = await fetch('/lecteurs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(lecteur)
        });
        if (!response.ok) throw new Error('Erreur lors de l\'ajout du lecteur');
        return await response.json();
    },

    async updateLecteur(id, lecteur) {
        const response = await fetch(`/lecteurs/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(lecteur)
        });
        if (!response.ok) throw new Error('Erreur lors de la modification du lecteur');
        return await response.json();
    },

    async deleteLecteur(id) {
        const response = await fetch(`/lecteurs/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Erreur lors de la suppression du lecteur');
        return await response.json();
    },

    // Emprunts
    async getEmprunts() {
        const response = await fetch('/emprunts');
        if (!response.ok) throw new Error('Erreur lors du chargement des emprunts');
        return await response.json();
    },

    async createEmprunt(emprunt) {
        const response = await fetch('/emprunts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(emprunt)
        });
        if (!response.ok) throw new Error('Erreur lors de l\'ajout de l\'emprunt');
        return await response.json();
    },

    async updateEmprunt(id, emprunt) {
        const response = await fetch(`/emprunts/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(emprunt)
        });
        if (!response.ok) throw new Error('Erreur lors de la modification de l\'emprunt');
        return await response.json();
    },

    async deleteEmprunt(id) {
        const response = await fetch(`/emprunts/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Erreur lors de la suppression de l\'emprunt');
        return await response.json();
    }
};