# 🚀 Challenge 1K - Plateforme de Gestion de Challenge Social Media

## 📖 Description

Plateforme web complète pour gérer un challenge de création de contenu sur les réseaux sociaux (Facebook/LinkedIn).
Objectif : aider des débutants à publier du contenu quotidien pendant 15 jours pour atteindre 1000 abonnés.

**Technologies** : HTML5, CSS3, JavaScript Vanilla (aucun framework, aucun backend)

---

## 🎯 Fonctionnalités principales

### Espace Participant
- ✅ Connexion avec identifiant unique (sans mot de passe)
- ✅ Soumission quotidienne de publications (texte + lien + image)
- ✅ Prévention de double soumission journalière
- ✅ Visualisation de l'historique personnel
- ✅ Suivi des points en temps réel

### Espace Administrateur
- ✅ Import CSV de participants (génération automatique d'ID)
- ✅ Visualisation de tous les participants
- ✅ Validation/Refus des publications
- ✅ Attribution de points personnalisés
- ✅ Filtrage des soumissions par statut
- ✅ Commentaires sur les validations

---

## 📁 Structure des fichiers

```
challenge-1k/
│
├── index.html              # Page principale (structure HTML)
├── styles.css              # Styles et design
├── script.js               # Logique JavaScript
├── participants_exemple.csv # Exemple de fichier CSV
├── GUIDE_UTILISATION.md    # Guide utilisateur complet
└── README.md               # Ce fichier
```

---

## 🏗️ Architecture technique

### Stockage des données

**LocalStorage** est utilisé pour persister les données :

```javascript
// Clés de stockage
localStorage.setItem('challenge_participants', JSON.stringify(participants));
localStorage.setItem('challenge_submissions', JSON.stringify(submissions));
```

### Structure de données

#### Objet Participant
```javascript
{
  id: 'P001',                    // ID unique généré automatiquement
  firstName: 'Jean',
  lastName: 'Dupont',
  email: 'jean@email.com',
  contact: '0612345678',
  registeredAt: '2024-12-26T10:00:00.000Z'
}
```

#### Objet Submission (Publication)
```javascript
{
  id: 'SUB_1703593200000',       // ID unique basé sur timestamp
  participantId: 'P001',          // Lien vers le participant
  participantName: 'Jean Dupont',
  platform: 'facebook',           // 'facebook' | 'linkedin'
  text: 'Texte de la publication...',
  link: 'https://...',
  image: 'data:image/jpeg;base64,...', // Image en base64
  timestamp: '2024-12-26T10:00:00.000Z',
  status: 'pending',              // 'pending' | 'validated' | 'rejected'
  points: 10,
  comment: 'Commentaire admin',
  validatedAt: '2024-12-26T11:00:00.000Z' // Si validé
}
```

---

## 🎨 Design System

### Variables CSS

Les couleurs et espacements sont définis dans `:root` :

```css
:root {
    /* Couleurs principales */
    --primary: #0066FF;
    --success: #10B981;
    --danger: #EF4444;
    
    /* Typographie */
    --font-main: 'Outfit', sans-serif;
    --font-mono: 'DM Mono', monospace;
    
    /* Espacements */
    --spacing-sm: 1rem;
    --spacing-md: 1.5rem;
    --spacing-lg: 2rem;
}
```

### Polices utilisées

- **Outfit** : Police principale (titres et textes)
- **DM Mono** : Police monospace (code et détails techniques)

---

## 🔧 Guide du développeur

### Où modifier le code

#### 1. Changer la date de début du challenge

📍 **Fichier** : `script.js`  
📍 **Ligne** : ~253

```javascript
const challengeStartDate = new Date('2025-01-01'); // MODIFIER ICI
```

#### 2. Modifier les points par défaut

📍 **Fichier** : `script.js`  
📍 **Ligne** : ~743

```javascript
document.getElementById('pointsInput').value = 10; // MODIFIER ICI
```

#### 3. Changer les couleurs du thème

📍 **Fichier** : `styles.css`  
📍 **Ligne** : 8-25

```css
:root {
    --primary: #0066FF;  /* Couleur principale */
    --secondary: #FF6B35; /* Couleur secondaire */
    /* etc. */
}
```

#### 4. Ajouter une nouvelle plateforme

📍 **Fichier** : `index.html`  
📍 **Ligne** : ~78

```html
<select id="platform" class="input-field" required>
    <option value="">Sélectionnez une plateforme</option>
    <option value="facebook">Facebook</option>
    <option value="linkedin">LinkedIn</option>
    <option value="twitter">Twitter</option> <!-- AJOUTER ICI -->
</select>
```

Puis dans `styles.css`, ajouter le badge correspondant :

```css
.platform-twitter {
    background: #E8F5FD;
    color: #1DA1F2;
}
```

### Fonctions principales

#### Navigation
```javascript
showParticipantPage()  // Afficher page participant
showAdminPage()         // Afficher page admin
```

#### Participant
```javascript
loginParticipant()      // Connexion participant
logoutParticipant()     // Déconnexion
submitPost(e)           // Soumettre une publication
updateParticipantInfo() // Mettre à jour les stats
```

#### Admin
```javascript
importCSV()                    // Import fichier CSV
updateParticipantsTable()      // Rafraîchir tableau participants
updateSubmissionsList()        // Rafraîchir liste soumissions
openValidationModal(id)        // Ouvrir modal validation
validateSubmission()           // Valider une publication
rejectSubmission()             // Refuser une publication
```

#### Stockage
```javascript
loadData()          // Charger depuis LocalStorage
saveParticipants()  // Sauvegarder participants
saveSubmissions()   // Sauvegarder soumissions
```

#### Utilitaires
```javascript
showToast(message, type)  // Afficher notification
previewImage(e)           // Prévisualiser image
getFilteredSubmissions()  // Filtrer soumissions
```

---

## 🧪 Tests et débogage

### Console du navigateur

Deux fonctions de débogage sont exposées :

```javascript
// Ajouter des participants de test
addTestData();

// Réinitialiser toutes les données
resetAllData();
```

### Inspecter les données

```javascript
// Voir tous les participants
console.log(participants);

// Voir toutes les soumissions
console.log(submissions);

// Voir le participant connecté
console.log(currentUser);
```

---

## 🚀 Déploiement

### Option 1 : Hébergement local
1. Placer tous les fichiers dans un dossier
2. Ouvrir `index.html` dans un navigateur

### Option 2 : Hébergement web
1. Upload des 3 fichiers (HTML, CSS, JS) sur un serveur
2. Accès via URL : `https://votredomaine.com/index.html`

### Services recommandés (gratuits)
- **Netlify** : Drag & drop des fichiers
- **GitHub Pages** : Hébergement depuis un repo GitHub
- **Vercel** : Déploiement automatique

⚠️ **Important** : Les données sont stockées localement dans le navigateur de chaque utilisateur. Pour une version multi-utilisateurs synchronisée, un backend serait nécessaire.

---

## ⚠️ Limitations actuelles

### Stockage
- ❌ Données locales au navigateur (non partagées entre utilisateurs)
- ❌ Perte de données si cache effacé
- ❌ Limite de 5-10 MB par domaine (LocalStorage)

### Sécurité
- ❌ Pas d'authentification robuste (ID simple)
- ❌ Pas de chiffrement des données
- ❌ Accès admin non protégé

### Fonctionnalités
- ❌ Pas de synchronisation temps réel
- ❌ Pas de notifications automatiques
- ❌ Pas de backup automatique

---

## 🔮 Évolutions futures

### Version 2.0 (avec backend)
- Backend Node.js + Express
- Base de données MongoDB/PostgreSQL
- API REST pour synchronisation
- Authentification JWT
- Notifications email automatiques
- Export PDF/Excel des résultats

### Fonctionnalités supplémentaires
- Système de badges et récompenses
- Graphiques de progression
- Classement en temps réel
- Chat entre participants
- Vérification automatique des liens
- Intégration API Facebook/LinkedIn

---

## 📊 Performance

### Optimisations appliquées

1. **CSS optimisé**
   - Variables CSS pour cohérence
   - Transitions GPU (transform, opacity)
   - Animations CSS pures

2. **JavaScript efficace**
   - Pas de frameworks lourds
   - Délégation d'événements
   - Manipulation DOM minimale

3. **Images**
   - Stockage base64 (pas de requêtes réseau)
   - Compression recommandée côté utilisateur

### Métriques cibles
- ⚡ First Contentful Paint : < 1s
- ⚡ Time to Interactive : < 2s
- ⚡ Total Blocking Time : < 300ms

---

## 🐛 Problèmes connus

### 1. Images volumineuses
**Problème** : Les grandes images peuvent ralentir l'interface  
**Solution** : Recommander aux utilisateurs de compresser leurs images (< 1 MB)

### 2. Compatibilité navigateur
**Problème** : LocalStorage peut être désactivé  
**Solution** : Vérification au chargement + message d'erreur

### 3. Date système incorrecte
**Problème** : Si l'horloge de l'utilisateur est mal réglée  
**Solution** : Utiliser une API de temps ou valider côté admin

---

## 📝 Changelog

### Version 1.0.0 (Décembre 2024)
- ✨ Première version fonctionnelle
- ✨ Espace participant avec soumissions
- ✨ Espace admin avec validation
- ✨ Import CSV
- ✨ Système de points
- ✨ Design responsive

---

## 🤝 Contribution

Ce projet est conçu pour être facilement modifiable. N'hésitez pas à :
- Adapter le design à votre identité visuelle
- Ajouter de nouvelles fonctionnalités
- Optimiser le code existant
- Corriger les bugs

### Convention de code
- Indentation : 4 espaces
- Commentaires en français
- Variables en camelCase
- Fonctions documentées avec JSDoc

---

## 📄 License

Ce code est fourni à titre d'exemple et peut être librement modifié et réutilisé.

---

## 👨‍💻 Auteur

Développé pour faciliter la gestion de challenges de création de contenu social media.

**Stack technique** : HTML5 / CSS3 / JavaScript ES6+

---

**Bonne utilisation ! 🚀**
