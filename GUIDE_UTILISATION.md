# 🚀 GUIDE D'UTILISATION - Challenge 1000 Abonnés

## 📋 Table des matières
1. [Installation](#installation)
2. [Structure du projet](#structure-du-projet)
3. [Guide Administrateur](#guide-administrateur)
4. [Guide Participant](#guide-participant)
5. [Personnalisation](#personnalisation)
6. [Dépannage](#dépannage)

---

## 📦 Installation

### Étape 1 : Télécharger les fichiers
Vous avez besoin de 3 fichiers :
- `index.html` (page principale)
- `styles.css` (design)
- `script.js` (logique)

### Étape 2 : Organisation
Placez les 3 fichiers dans le même dossier :
```
mon-challenge/
├── index.html
├── styles.css
└── script.js
```

### Étape 3 : Lancement
Double-cliquez sur `index.html` pour ouvrir la plateforme dans votre navigateur.

---

## 🗂️ Structure du projet

### Technologies utilisées
- **HTML5** : Structure de la page
- **CSS3** : Design et mise en forme
- **JavaScript Vanilla** : Logique et interactions
- **LocalStorage** : Stockage des données (dans le navigateur)

### Données stockées
La plateforme stocke deux types de données :
1. **Participants** : liste des participants avec leurs infos
2. **Soumissions** : liste des publications soumises

⚠️ **Important** : Les données sont stockées dans le LocalStorage du navigateur. Si vous effacez les données du navigateur, tout sera perdu !

---

## 👨‍💼 Guide Administrateur

### 1. Accès à l'interface admin
- Cliquez sur le bouton **"Espace Admin"** dans la navigation

### 2. Import des participants (CSV)

#### Format du fichier CSV
Votre fichier CSV doit avoir exactement cette structure :
```csv
Nom,Prénom,Email,Contact
Dupont,Jean,jean@email.com,0612345678
Martin,Marie,marie@email.com,0698765432
```

**Règles importantes :**
- La première ligne contient les en-têtes (ne pas modifier)
- Chaque ligne suivante = un participant
- 4 colonnes obligatoires : Nom, Prénom, Email, Contact
- Pas d'espaces avant/après les virgules
- Encodage UTF-8 recommandé

#### Comment importer
1. Cliquez sur **"Choisir un fichier CSV"**
2. Sélectionnez votre fichier
3. Cliquez sur **"Importer les participants"**
4. Les participants apparaissent dans le tableau avec un ID unique (P001, P002, etc.)

#### Génération automatique des ID
La plateforme génère automatiquement un ID unique pour chaque participant :
- Format : P001, P002, P003, etc.
- C'est cet ID que les participants utiliseront pour se connecter

### 3. Liste des participants

Dans cette section, vous pouvez voir :
- **ID** : Identifiant unique du participant
- **Nom complet** : Prénom + Nom
- **Email** : Adresse email
- **Contact** : Numéro de téléphone
- **Points** : Total des points accumulés
- **Publications** : Nombre de publications soumises

### 4. Validation des publications

#### Filtrer les soumissions
Utilisez le menu déroulant pour filtrer :
- **Tous les statuts** : Afficher toutes les publications
- **En attente** : Publications à valider
- **Validées** : Publications déjà validées
- **Refusées** : Publications refusées

#### Valider une publication
1. Cliquez sur une carte de publication
2. Une fenêtre modale s'ouvre avec tous les détails :
   - Informations du participant
   - Date et heure de soumission
   - Plateforme (Facebook/LinkedIn)
   - Texte de la publication
   - Lien vers la publication (cliquez pour vérifier)
   - Image de la publication
3. Entrez le nombre de points à attribuer (par défaut : 10)
4. Ajoutez un commentaire (optionnel)
5. Cliquez sur **"✅ Valider"** ou **"❌ Refuser"**

#### Système de points
- Vous décidez du nombre de points (0-100)
- Valeurs suggérées :
  - 10 points : Publication standard
  - 15 points : Bonne qualité
  - 20 points : Excellente publication
  - 5 points : Publication correcte mais améliorable

---

## 👤 Guide Participant

### 1. Connexion

1. Sur la page d'accueil, entrez votre **identifiant personnel**
   - Format : P001, P002, etc.
   - Cet ID vous a été fourni par l'administrateur
2. Cliquez sur **"Se connecter"**

### 2. Tableau de bord

Après connexion, vous voyez :
- Votre nom
- Vos statistiques :
  - **Points** : Total des points gagnés
  - **Publications** : Nombre de posts soumis
  - **Jour** : Jour actuel du challenge (1 à 15)

### 3. Soumettre une publication

#### Règles importantes
- ✅ Une seule publication par jour
- ❌ Impossible de soumettre deux fois le même jour
- ⏰ Le système détecte automatiquement la date

#### Étapes de soumission
1. **Sélectionnez la plateforme**
   - Facebook
   - LinkedIn

2. **Collez le texte de votre publication**
   - Copiez votre post depuis Facebook/LinkedIn
   - Collez-le dans la zone de texte

3. **Ajoutez le lien de votre publication**
   - URL complète de votre post
   - Ex : https://www.facebook.com/...

4. **Téléversez l'image**
   - Cliquez sur la zone de téléchargement
   - Sélectionnez l'image de votre post
   - Aperçu immédiat de l'image

5. **Soumettez**
   - Cliquez sur **"Soumettre ma publication"**
   - Notification de confirmation
   - Votre publication apparaît dans "Mes soumissions"

### 4. Historique de vos soumissions

En bas de la page, vous voyez toutes vos publications avec :
- Date de soumission
- Plateforme utilisée
- Statut actuel :
  - 🟡 **En attente** : Pas encore validée
  - 🟢 **Validée** : Publication acceptée + points gagnés
  - 🔴 **Refusée** : Publication non acceptée

---

## 🎨 Personnalisation

### Modifier les couleurs

Ouvrez `styles.css` et modifiez les variables CSS au début du fichier :

```css
:root {
    /* Couleur principale */
    --primary: #0066FF;  /* Bleu par défaut */
    
    /* Couleur secondaire */
    --secondary: #FF6B35; /* Orange par défaut */
    
    /* Couleur de succès */
    --success: #10B981;  /* Vert par défaut */
    
    /* Etc. */
}
```

### Modifier la durée du challenge

Ouvrez `script.js` et cherchez cette ligne (environ ligne 253) :

```javascript
const challengeStartDate = new Date('2025-01-01'); // Date de début
```

Remplacez par votre date de début du challenge.

### Modifier les points par défaut

Dans `script.js`, cherchez (environ ligne 743) :

```javascript
document.getElementById('pointsInput').value = 10; // Points par défaut
```

### Changer les polices de caractères

Dans `index.html`, dans la section `<head>`, modifiez :

```html
<link href="https://fonts.googleapis.com/css2?family=VotrePolice&display=swap" rel="stylesheet">
```

Puis dans `styles.css` :

```css
:root {
    --font-main: 'VotrePolice', sans-serif;
}
```

---

## 🔧 Dépannage

### Problème : Les données disparaissent

**Cause** : Le LocalStorage a été effacé
**Solution** : 
- Ne pas effacer les données du navigateur
- Utiliser toujours le même navigateur
- Alternative : Exporter régulièrement les données (voir section suivante)

### Problème : Import CSV ne fonctionne pas

**Vérifications** :
1. Le fichier est bien au format `.csv`
2. Les colonnes sont : Nom, Prénom, Email, Contact (dans cet ordre)
3. Pas d'accents dans les en-têtes
4. Utiliser des virgules (pas de point-virgule)

### Problème : Impossible de se connecter en tant que participant

**Vérifications** :
1. L'ID est bien en majuscules (P001, pas p001)
2. Les participants ont bien été importés (vérifier dans l'espace admin)
3. Pas d'espaces avant/après l'ID

### Problème : L'image ne s'affiche pas

**Vérifications** :
1. Format d'image supporté (JPG, PNG, GIF, WEBP)
2. Taille de l'image raisonnable (< 5 MB recommandé)
3. Vider le cache du navigateur

---

## 💾 Sauvegarde et export des données

### Sauvegarder les données

Les données sont dans le LocalStorage. Pour les sauvegarder :

1. Ouvrez la **Console du navigateur** (F12 → Console)
2. Tapez ces commandes :

```javascript
// Récupérer les participants
const participants = localStorage.getItem('challenge_participants');
console.log(participants);

// Récupérer les soumissions
const submissions = localStorage.getItem('challenge_submissions');
console.log(submissions);
```

3. Copiez le contenu affiché
4. Sauvegardez dans un fichier texte

### Restaurer les données

1. Ouvrez la Console
2. Collez ce code (en remplaçant par vos données) :

```javascript
localStorage.setItem('challenge_participants', 'VOS_DONNEES_ICI');
localStorage.setItem('challenge_submissions', 'VOS_DONNEES_ICI');
location.reload();
```

---

## 🛠️ Fonctions de débogage

Ouvrez la Console du navigateur (F12) et utilisez :

### Réinitialiser toutes les données
```javascript
resetAllData()
```

### Ajouter des participants de test
```javascript
addTestData()
```

Cela crée 3 participants :
- P001 (Jean Dupont)
- P002 (Marie Martin)
- P003 (Pierre Durand)

---

## 📊 Exemple de workflow complet

### Jour 1 - Configuration
1. L'admin prépare son fichier CSV avec tous les participants
2. L'admin importe le CSV dans la plateforme
3. L'admin communique à chaque participant son ID unique

### Jour 2 - Premier post
1. Participant publie sur Facebook/LinkedIn
2. Participant se connecte avec son ID
3. Participant soumet sa publication (texte + lien + image)

### Jour 3 - Validation
1. L'admin filtre les publications "En attente"
2. L'admin clique sur chaque publication
3. L'admin vérifie le contenu et le lien
4. L'admin valide et attribue des points
5. Le participant voit ses points mis à jour

### Jour 15 - Fin du challenge
1. L'admin exporte les données (console)
2. L'admin classe les participants par points
3. Annonce des gagnants !

---

## 🎯 Conseils pour un challenge réussi

### Pour les administrateurs
- ✅ Validez les publications quotidiennement
- ✅ Soyez cohérent dans l'attribution des points
- ✅ Ajoutez des commentaires constructifs
- ✅ Sauvegardez régulièrement les données

### Pour les participants
- ✅ Publiez à la même heure chaque jour
- ✅ Soumettez immédiatement après publication
- ✅ Vérifiez que votre lien fonctionne
- ✅ Utilisez des images de qualité

---

## 📞 Support

En cas de problème technique :
1. Vérifiez la section [Dépannage](#dépannage)
2. Consultez la console du navigateur (F12) pour les erreurs
3. Vérifiez que JavaScript est activé dans votre navigateur

---

## 🚀 Évolutions possibles

Cette plateforme est extensible. Voici quelques idées :

### Fonctionnalités avancées
- Export CSV des résultats
- Statistiques graphiques
- Système de badges
- Notifications par email
- Classement en temps réel
- Mode sombre

### Intégrations
- API Facebook/LinkedIn pour vérification automatique
- Google Sheets pour backup automatique
- Système d'authentification plus robuste

---

**Version de la plateforme : 1.0**
**Dernière mise à jour : Décembre 2024**

🎉 **Bon challenge à tous !**
