/* ==========================================
   PLATEFORME DE GESTION DE CHALLENGE
   Challenge 1000 Abonnés - 15 Jours
   
   STRUCTURE DES DONNÉES :
   - participants : tableau d'objets participant
   - submissions : tableau d'objets publication
   
   STOCKAGE : LocalStorage
   ========================================== */

// ==========================================
// ÉTAT GLOBAL DE L'APPLICATION
// ==========================================

let currentUser = null; // Participant actuellement connecté
let participants = []; // Liste de tous les participants
let submissions = []; // Liste de toutes les soumissions
let currentSubmissionId = null; // ID de la soumission en cours de validation

// ==========================================
// INITIALISATION AU CHARGEMENT
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    loadData(); // Charger les données du LocalStorage
    initializeEventListeners(); // Initialiser tous les événements
    updateUI(); // Mettre à jour l'interface
});

// ==========================================
// GESTION DES DONNÉES (LocalStorage)
// ==========================================

/**
 * Charger les données depuis le LocalStorage
 */
function loadData() {
    const savedParticipants = localStorage.getItem('challenge_participants');
    const savedSubmissions = localStorage.getItem('challenge_submissions');
    
    if (savedParticipants) {
        participants = JSON.parse(savedParticipants);
    }
    
    if (savedSubmissions) {
        submissions = JSON.parse(savedSubmissions);
    }
    
    console.log('Données chargées:', {
        participants: participants.length,
        submissions: submissions.length
    });
}

/**
 * Sauvegarder les participants dans le LocalStorage
 */
function saveParticipants() {
    localStorage.setItem('challenge_participants', JSON.stringify(participants));
}

/**
 * Sauvegarder les soumissions dans le LocalStorage
 */
function saveSubmissions() {
    localStorage.setItem('challenge_submissions', JSON.stringify(submissions));
}

// ==========================================
// GESTION DES ÉVÉNEMENTS
// ==========================================

/**
 * Initialiser tous les événements de la page
 */
function initializeEventListeners() {
    // Navigation entre pages
    document.getElementById('switchToParticipant').addEventListener('click', showParticipantPage);
    document.getElementById('switchToAdmin').addEventListener('click', showAdminPage);
    
    // Page Participant - Connexion
    document.getElementById('loginBtn').addEventListener('click', loginParticipant);
    document.getElementById('participantId').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') loginParticipant();
    });
    
    // Page Participant - Déconnexion
    document.getElementById('logoutBtn').addEventListener('click', logoutParticipant);
    
    // Page Participant - Formulaire de soumission
    document.getElementById('submissionForm').addEventListener('submit', submitPost);
    
    // Page Participant - Prévisualisation image
    document.getElementById('postImage').addEventListener('change', previewImage);
    
    // Page Admin - Import CSV
    document.getElementById('importBtn').addEventListener('click', importCSV);
    
    // Page Admin - Filtrer les soumissions
    document.getElementById('filterStatus').addEventListener('change', filterSubmissions);
    
    // Modal - Fermeture
    document.querySelector('.modal-close').addEventListener('click', closeModal);
    
    // Modal - Validation/Refus
    document.getElementById('validateBtn').addEventListener('click', validateSubmission);
    document.getElementById('rejectBtn').addEventListener('click', rejectSubmission);
    
    // Fermer modal en cliquant à l'extérieur
    document.getElementById('validationModal').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });
}

// ==========================================
// NAVIGATION ENTRE PAGES
// ==========================================

/**
 * Afficher la page participant
 */
function showParticipantPage() {
    document.getElementById('participantPage').classList.add('active');
    document.getElementById('adminPage').classList.remove('active');
}

/**
 * Afficher la page admin
 */
function showAdminPage() {
    document.getElementById('participantPage').classList.remove('active');
    document.getElementById('adminPage').classList.add('active');
    updateAdminUI(); // Rafraîchir l'interface admin
}

// ==========================================
// PARTICIPANT - CONNEXION
// ==========================================

/**
 * Connecter un participant avec son ID
 */
function loginParticipant() {
    const participantId = document.getElementById('participantId').value.trim().toUpperCase();
    const errorElement = document.getElementById('loginError');
    
    if (!participantId) {
        errorElement.textContent = 'Veuillez entrer votre identifiant';
        return;
    }
    
    // Rechercher le participant
    const participant = participants.find(p => p.id === participantId);
    
    if (!participant) {
        errorElement.textContent = 'Identifiant incorrect. Vérifiez votre ID.';
        return;
    }
    
    // Connexion réussie
    currentUser = participant;
    errorElement.textContent = '';
    
    // Afficher la section de soumission
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('submissionSection').classList.remove('hidden');
    
    // Mettre à jour les informations du participant
    updateParticipantInfo();
    
    showToast(`Bienvenue ${participant.firstName} !`, 'success');
}

/**
 * Déconnecter le participant
 */
function logoutParticipant() {
    currentUser = null;
    document.getElementById('loginSection').classList.remove('hidden');
    document.getElementById('submissionSection').classList.add('hidden');
    document.getElementById('participantId').value = '';
    document.getElementById('submissionForm').reset();
    document.getElementById('imagePreview').classList.add('hidden');
}

/**
 * Mettre à jour les informations du participant connecté
 */
function updateParticipantInfo() {
    if (!currentUser) return;
    
    // Nom du participant
    document.getElementById('participantName').textContent = 
        `${currentUser.firstName} ${currentUser.lastName}`;
    
    // Calculer les statistiques
    const userSubmissions = submissions.filter(s => s.participantId === currentUser.id);
    const validatedSubmissions = userSubmissions.filter(s => s.status === 'validated');
    const totalPoints = validatedSubmissions.reduce((sum, s) => sum + (s.points || 0), 0);
    
    // Mettre à jour les stats
    document.getElementById('participantScore').textContent = totalPoints;
    document.getElementById('participantPosts').textContent = userSubmissions.length;
    
    // Calculer le jour du challenge
    const challengeStartDate = new Date('2025-01-01'); // À ajuster selon votre date de début
    const today = new Date();
    const dayNumber = Math.floor((today - challengeStartDate) / (1000 * 60 * 60 * 24)) + 1;
    const currentDay = Math.min(Math.max(dayNumber, 1), 15);
    document.getElementById('currentDay').textContent = `Jour ${currentDay}`;
    
    // Afficher l'historique
    displayParticipantHistory();
}

/**
 * Afficher l'historique des soumissions du participant
 */
function displayParticipantHistory() {
    const historyContainer = document.getElementById('participantHistory');
    const userSubmissions = submissions
        .filter(s => s.participantId === currentUser.id)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    if (userSubmissions.length === 0) {
        historyContainer.innerHTML = '<p class="empty-state">Aucune publication soumise pour le moment</p>';
        return;
    }
    
    historyContainer.innerHTML = userSubmissions.map(submission => {
        const statusClass = `badge-${submission.status}`;
        const statusText = {
            'pending': 'En attente',
            'validated': 'Validée',
            'rejected': 'Refusée'
        }[submission.status];
        
        const points = submission.status === 'validated' ? `+${submission.points} pts` : '';
        
        return `
            <div class="submission-item">
                <div class="submission-item-info">
                    <strong>${new Date(submission.timestamp).toLocaleDateString('fr-FR')}</strong>
                    <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 0.25rem;">
                        ${submission.platform === 'facebook' ? 'Facebook' : 'LinkedIn'}
                    </p>
                </div>
                <div class="submission-item-status">
                    <span class="badge ${statusClass}">${statusText}</span>
                    ${points ? `<strong style="color: var(--success);">${points}</strong>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// ==========================================
// PARTICIPANT - SOUMISSION DE PUBLICATION
// ==========================================

/**
 * Prévisualiser l'image sélectionnée
 */
function previewImage(e) {
    const file = e.target.files[0];
    const preview = document.getElementById('imagePreview');
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="Aperçu">`;
            preview.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    }
}

/**
 * Soumettre une nouvelle publication
 */
function submitPost(e) {
    e.preventDefault();
    
    if (!currentUser) {
        showToast('Erreur: Vous devez être connecté', 'error');
        return;
    }
    
    // Vérifier si le participant a déjà soumis aujourd'hui
    const today = new Date().toDateString();
    const alreadySubmittedToday = submissions.some(s => 
        s.participantId === currentUser.id && 
        new Date(s.timestamp).toDateString() === today
    );
    
    if (alreadySubmittedToday) {
        showToast('Vous avez déjà soumis une publication aujourd\'hui !', 'error');
        return;
    }
    
    // Récupérer les données du formulaire
    const platform = document.getElementById('platform').value;
    const postText = document.getElementById('postText').value;
    const postLink = document.getElementById('postLink').value;
    const imageFile = document.getElementById('postImage').files[0];
    
    // Convertir l'image en base64
    const reader = new FileReader();
    reader.onload = function(e) {
        const imageData = e.target.result;
        
        // Créer l'objet soumission
        const submission = {
            id: 'SUB_' + Date.now(),
            participantId: currentUser.id,
            participantName: `${currentUser.firstName} ${currentUser.lastName}`,
            platform: platform,
            text: postText,
            link: postLink,
            image: imageData,
            timestamp: new Date().toISOString(),
            status: 'pending', // pending | validated | rejected
            points: 0,
            comment: ''
        };
        
        // Ajouter la soumission
        submissions.push(submission);
        saveSubmissions();
        
        // Réinitialiser le formulaire
        document.getElementById('submissionForm').reset();
        document.getElementById('imagePreview').classList.add('hidden');
        
        // Mettre à jour l'interface
        updateParticipantInfo();
        
        showToast('Publication soumise avec succès !', 'success');
    };
    
    reader.readAsDataURL(imageFile);
}

// ==========================================
// ADMIN - IMPORT CSV
// ==========================================

/**
 * Importer les participants depuis un fichier CSV
 * Format attendu: Nom,Prénom,Email,Contact
 */
function importCSV() {
    const fileInput = document.getElementById('csvFile');
    const file = fileInput.files[0];
    const messageElement = document.getElementById('importMessage');
    
    if (!file) {
        messageElement.textContent = 'Veuillez sélectionner un fichier CSV';
        messageElement.style.color = 'var(--danger)';
        return;
    }
    
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const content = e.target.result;
        const lines = content.split('\n');
        
        // Ignorer la première ligne (en-têtes)
        const dataLines = lines.slice(1).filter(line => line.trim() !== '');
        
        let importedCount = 0;
        
        dataLines.forEach((line, index) => {
            const columns = line.split(',').map(col => col.trim());
            
            if (columns.length >= 4) {
                const [lastName, firstName, email, contact] = columns;
                
                // Générer un ID unique
                const id = 'P' + String(participants.length + index + 1).padStart(3, '0');
                
                // Vérifier si le participant n'existe pas déjà (par email)
                const exists = participants.some(p => p.email === email);
                
                if (!exists) {
                    const participant = {
                        id: id,
                        lastName: lastName,
                        firstName: firstName,
                        email: email,
                        contact: contact,
                        registeredAt: new Date().toISOString()
                    };
                    
                    participants.push(participant);
                    importedCount++;
                }
            }
        });
        
        // Sauvegarder les participants
        saveParticipants();
        
        // Afficher le message de succès
        messageElement.textContent = `${importedCount} participant(s) importé(s) avec succès !`;
        messageElement.style.color = 'var(--success)';
        
        // Mettre à jour l'interface admin
        updateAdminUI();
        
        showToast(`${importedCount} participants importés !`, 'success');
        
        // Réinitialiser le champ fichier
        fileInput.value = '';
    };
    
    reader.readAsText(file);
}

// ==========================================
// ADMIN - INTERFACE
// ==========================================

/**
 * Mettre à jour toute l'interface admin
 */
function updateAdminUI() {
    updateParticipantsTable();
    updateSubmissionsList();
    updateAdminStats();
}

/**
 * Mettre à jour les statistiques admin
 */
function updateAdminStats() {
    document.getElementById('participantCount').textContent = 
        `${participants.length} participant${participants.length > 1 ? 's' : ''}`;
    
    const filteredSubmissions = getFilteredSubmissions();
    document.getElementById('submissionCount').textContent = 
        `${filteredSubmissions.length} soumission${filteredSubmissions.length > 1 ? 's' : ''}`;
}

/**
 * Mettre à jour le tableau des participants
 */
function updateParticipantsTable() {
    const tbody = document.getElementById('participantsTableBody');
    
    if (participants.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">Aucun participant importé</td></tr>';
        return;
    }
    
    tbody.innerHTML = participants.map(participant => {
        // Calculer les statistiques
        const userSubmissions = submissions.filter(s => s.participantId === participant.id);
        const validatedSubmissions = userSubmissions.filter(s => s.status === 'validated');
        const totalPoints = validatedSubmissions.reduce((sum, s) => sum + (s.points || 0), 0);
        
        return `
            <tr>
                <td><strong>${participant.id}</strong></td>
                <td>${participant.firstName} ${participant.lastName}</td>
                <td>${participant.email}</td>
                <td>${participant.contact}</td>
                <td><strong style="color: var(--primary);">${totalPoints}</strong></td>
                <td>${userSubmissions.length}</td>
            </tr>
        `;
    }).join('');
}

/**
 * Obtenir les soumissions filtrées selon le statut sélectionné
 */
function getFilteredSubmissions() {
    const filterStatus = document.getElementById('filterStatus').value;
    
    if (filterStatus === 'all') {
        return submissions;
    }
    
    return submissions.filter(s => s.status === filterStatus);
}

/**
 * Filtrer les soumissions
 */
function filterSubmissions() {
    updateSubmissionsList();
}

/**
 * Mettre à jour la liste des soumissions
 */
function updateSubmissionsList() {
    const container = document.getElementById('submissionsList');
    const filteredSubmissions = getFilteredSubmissions();
    
    // Trier par date (plus récent en premier)
    const sortedSubmissions = [...filteredSubmissions].sort((a, b) => 
        new Date(b.timestamp) - new Date(a.timestamp)
    );
    
    if (sortedSubmissions.length === 0) {
        container.innerHTML = '<p class="empty-state">Aucune soumission à afficher</p>';
        return;
    }
    
    container.innerHTML = sortedSubmissions.map(submission => {
        const statusClass = `badge-${submission.status}`;
        const statusText = {
            'pending': 'En attente',
            'validated': 'Validée',
            'rejected': 'Refusée'
        }[submission.status];
        
        const platformClass = `platform-${submission.platform}`;
        const platformText = submission.platform === 'facebook' ? 'Facebook' : 'LinkedIn';
        
        const date = new Date(submission.timestamp);
        const formattedDate = date.toLocaleDateString('fr-FR');
        const formattedTime = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
        
        return `
            <div class="submission-card" onclick="openValidationModal('${submission.id}')">
                <div class="submission-header">
                    <strong>${submission.participantName}</strong>
                    <span class="badge ${statusClass}">${statusText}</span>
                </div>
                <p class="submission-info">
                    📅 ${formattedDate} à ${formattedTime}
                </p>
                <p class="submission-text">${submission.text}</p>
                ${submission.image ? `<img src="${submission.image}" class="submission-image" alt="Post image">` : ''}
                <div class="submission-footer">
                    <span class="platform-badge ${platformClass}">${platformText}</span>
                    ${submission.status === 'validated' ? 
                        `<strong style="color: var(--success);">+${submission.points} pts</strong>` : 
                        ''}
                </div>
            </div>
        `;
    }).join('');
    
    updateAdminStats();
}

// ==========================================
// ADMIN - VALIDATION DES PUBLICATIONS
// ==========================================

/**
 * Ouvrir le modal de validation pour une soumission
 */
function openValidationModal(submissionId) {
    const submission = submissions.find(s => s.id === submissionId);
    
    if (!submission) return;
    
    currentSubmissionId = submissionId;
    
    const modal = document.getElementById('validationModal');
    const modalBody = document.getElementById('modalBody');
    
    const date = new Date(submission.timestamp);
    const formattedDate = date.toLocaleDateString('fr-FR');
    const formattedTime = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    
    const platformText = submission.platform === 'facebook' ? 'Facebook' : 'LinkedIn';
    const statusText = {
        'pending': 'En attente',
        'validated': 'Validée',
        'rejected': 'Refusée'
    }[submission.status];
    
    modalBody.innerHTML = `
        <div class="modal-detail">
            <strong>Participant:</strong>
            <p>${submission.participantName} (${submission.participantId})</p>
        </div>
        <div class="modal-detail">
            <strong>Date et heure:</strong>
            <p>${formattedDate} à ${formattedTime}</p>
        </div>
        <div class="modal-detail">
            <strong>Plateforme:</strong>
            <p>${platformText}</p>
        </div>
        <div class="modal-detail">
            <strong>Statut actuel:</strong>
            <p><span class="badge badge-${submission.status}">${statusText}</span></p>
        </div>
        <div class="modal-detail">
            <strong>Texte de la publication:</strong>
            <p style="white-space: pre-wrap; background: var(--bg-hover); padding: var(--spacing-sm); border-radius: var(--radius-sm);">${submission.text}</p>
        </div>
        <div class="modal-detail">
            <strong>Lien de la publication:</strong>
            <p><a href="${submission.link}" target="_blank" style="color: var(--primary);">${submission.link}</a></p>
        </div>
        <div class="modal-detail">
            <strong>Image:</strong>
            <img src="${submission.image}" class="modal-image" alt="Publication">
        </div>
        ${submission.comment ? `
            <div class="modal-detail">
                <strong>Commentaire de validation:</strong>
                <p style="background: var(--bg-hover); padding: var(--spacing-sm); border-radius: var(--radius-sm);">${submission.comment}</p>
            </div>
        ` : ''}
    `;
    
    // Pré-remplir les champs si déjà validé
    if (submission.status === 'validated') {
        document.getElementById('pointsInput').value = submission.points;
    } else {
        document.getElementById('pointsInput').value = 10;
    }
    
    document.getElementById('commentInput').value = submission.comment || '';
    
    modal.classList.add('active');
}

/**
 * Fermer le modal
 */
function closeModal() {
    document.getElementById('validationModal').classList.remove('active');
    currentSubmissionId = null;
}

/**
 * Valider une soumission
 */
function validateSubmission() {
    if (!currentSubmissionId) return;
    
    const submission = submissions.find(s => s.id === currentSubmissionId);
    if (!submission) return;
    
    const points = parseInt(document.getElementById('pointsInput').value) || 0;
    const comment = document.getElementById('commentInput').value.trim();
    
    // Mettre à jour la soumission
    submission.status = 'validated';
    submission.points = points;
    submission.comment = comment;
    submission.validatedAt = new Date().toISOString();
    
    // Sauvegarder
    saveSubmissions();
    
    // Fermer le modal
    closeModal();
    
    // Mettre à jour l'interface
    updateAdminUI();
    
    showToast(`Publication validée ! +${points} points attribués`, 'success');
}

/**
 * Refuser une soumission
 */
function rejectSubmission() {
    if (!currentSubmissionId) return;
    
    const submission = submissions.find(s => s.id === currentSubmissionId);
    if (!submission) return;
    
    const comment = document.getElementById('commentInput').value.trim();
    
    // Mettre à jour la soumission
    submission.status = 'rejected';
    submission.points = 0;
    submission.comment = comment;
    submission.rejectedAt = new Date().toISOString();
    
    // Sauvegarder
    saveSubmissions();
    
    // Fermer le modal
    closeModal();
    
    // Mettre à jour l'interface
    updateAdminUI();
    
    showToast('Publication refusée', 'error');
}

// ==========================================
// UTILITAIRES
// ==========================================

/**
 * Afficher une notification toast
 */
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/**
 * Mettre à jour l'interface générale
 */
function updateUI() {
    // Mettre à jour l'interface participant si connecté
    if (currentUser) {
        updateParticipantInfo();
    }
}

// ==========================================
// FONCTIONS DE DÉBOGAGE (À RETIRER EN PRODUCTION)
// ==========================================

/**
 * Réinitialiser toutes les données (pour tests)
 * À utiliser dans la console : resetAllData()
 */
function resetAllData() {
    if (confirm('Voulez-vous vraiment effacer toutes les données ?')) {
        localStorage.removeItem('challenge_participants');
        localStorage.removeItem('challenge_submissions');
        participants = [];
        submissions = [];
        location.reload();
    }
}

/**
 * Ajouter des données de test
 * À utiliser dans la console : addTestData()
 */
function addTestData() {
    // Ajouter des participants de test
    const testParticipants = [
        { id: 'P001', firstName: 'Jean', lastName: 'Dupont', email: 'jean@test.com', contact: '0612345678' },
        { id: 'P002', firstName: 'Marie', lastName: 'Martin', email: 'marie@test.com', contact: '0698765432' },
        { id: 'P003', firstName: 'Pierre', lastName: 'Durand', email: 'pierre@test.com', contact: '0623456789' }
    ];
    
    participants = [...participants, ...testParticipants];
    saveParticipants();
    
    console.log('Données de test ajoutées !');
    console.log('Identifiants: P001, P002, P003');
    
    updateAdminUI();
}

// Exposer les fonctions de débogage dans la console
window.resetAllData = resetAllData;
window.addTestData = addTestData;

console.log('%c🚀 Challenge 1000 Abonnés', 'font-size: 20px; font-weight: bold; color: #0066FF;');
console.log('%cPlateforme chargée avec succès !', 'color: #10B981;');
console.log('%cFonctions disponibles:', 'font-weight: bold;');
console.log('- resetAllData() : Réinitialiser toutes les données');
console.log('- addTestData() : Ajouter des participants de test');
