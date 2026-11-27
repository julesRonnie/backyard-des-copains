# Backyard des copains – mettre l'appli en ligne

L'appli est un site web qui s'installe comme une application sur téléphone ou ordinateur. Elle est hébergée gratuitement sur **GitHub Pages**. Les données (tâches, dossiers, ressources, équipe) sont stockées dans **Firebase**, un service gratuit de Google qui gère aussi la connexion des organisateurs.

Compte environ 30 minutes, une seule fois. Tu n'as rien à installer sur ton ordinateur : tout se fait dans le navigateur.

**Ce qu'il te faut :**
- ton compte Google (celui qui sera administrateur de l'appli) ;
- ce dossier `backyard-des-copains` ;
- le fichier `donnees-de-depart.json`, fourni à part. **Ne le mets pas sur GitHub** : il contient les téléphones de l'équipe et le dépôt GitHub sera public.

---

## Étape 1 – Créer le projet Firebase

1. Va sur <https://console.firebase.google.com> et connecte-toi avec ton compte Google.
2. Clique sur **Créer un projet** (ou « Ajouter un projet »), nomme-le par exemple `backyard-des-copains`.
3. Google Analytics n'est pas utile : tu peux le désactiver. Valide.

Le projet reste sur la formule gratuite (« Spark »). Aucune carte bancaire n'est demandée.

## Étape 2 – Relier l'appli au projet

1. Sur la page d'accueil du projet, clique sur l'icône **Web** (`</>`) pour ajouter une application web.
2. Donne-lui un surnom (`Backyard`). Ne coche pas « Firebase Hosting ». Clique sur **Enregistrer l'application**.
3. Firebase affiche un bloc de code assez long (lignes `import`, `initializeApp`…). **Tu n'as pas besoin de tout copier** : seule compte la partie `const firebaseConfig = { ... };`, qui contient six lignes du type `apiKey: "AIza..."`. Le reste du bloc est déjà dans l'appli.
4. Ouvre le fichier `firebase-config.js` de ce dossier avec un éditeur de texte (Bloc-notes, TextEdit en texte brut…). Deux façons de faire, au choix :
   - **ligne par ligne** : remplace chacune des six valeurs `A_REMPLACER` par la valeur correspondante affichée par Firebase, en gardant les guillemets ;
   - **en un bloc** (plus simple) : sélectionne dans Firebase tout le passage de `const firebaseConfig = {` jusqu'à `};` inclus, copie-le, et colle-le à la place du même passage dans `firebase-config.js`.
5. Toujours dans ce fichier, remplace `ton.adresse@gmail.com` par **ton adresse Google**, en minuscules.
6. Ne touche pas à la dernière ligne (`export { ... }`), puis enregistre le fichier.

Une ligne `measurementId` en plus (si Analytics est activé) ne pose pas de problème.

Exemple de fichier complété (avec des valeurs fictives) :

```js
const firebaseConfig = {
  apiKey: "AIzaSyB1x2y3z4ExempleExempleExemple",
  authDomain: "backyard-des-copains.firebaseapp.com",
  projectId: "backyard-des-copains",
  storageBucket: "backyard-des-copains.firebasestorage.app",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};

const ADMIN_EMAIL = "prenom.nom@gmail.com";

export { firebaseConfig, ADMIN_EMAIL };
```

Ces valeurs ne sont pas secrètes : c'est normal qu'elles soient visibles sur le site. Ce sont les règles de l'étape 3 qui protègent les données.

## Étape 3 – Créer la base de données et la protéger

1. Dans le menu de gauche : **Créer** (Build) > **Firestore Database** > **Créer une base de données**.
2. Choisis une région en Europe (par exemple `europe-west9`, Paris), puis le **mode production**.
3. Une fois la base créée, ouvre l'onglet **Règles**.
4. Efface tout le contenu et colle celui du fichier `firestore.rules` de ce dossier.
5. Dans le texte collé, remplace `ton.adresse@gmail.com` par ta même adresse Google, en minuscules.
6. Clique sur **Publier**.

Avec ces règles, seules les personnes inscrites dans l'onglet Équipe de l'appli peuvent lire ou modifier les données.

## Étape 4 – Activer la connexion

1. Menu de gauche : **Créer** > **Authentication** > **Commencer**.
2. Onglet **Méthode de connexion** :
   - active **Google** (choisis ton adresse comme e-mail d'assistance) et enregistre ;
   - active **Adresse e-mail/Mot de passe** (le premier interrupteur seulement) et enregistre. Ça sert aux organisateurs qui n'ont pas de compte Google.
3. Onglet **Paramètres** > **Domaines autorisés** > **Ajouter un domaine** : saisis `TON-PSEUDO.github.io`, en remplaçant TON-PSEUDO par ton nom d'utilisateur GitHub (étape 5).

## Étape 5 – Mettre le site en ligne avec GitHub Pages

1. Crée un compte gratuit sur <https://github.com> si tu n'en as pas. Ton nom d'utilisateur fera partie de l'adresse du site.
2. Clique sur **+** en haut à droite > **New repository**.
   - Nom : `backyard-des-copains`.
   - Visibilité : **Public** (obligatoire pour GitHub Pages gratuit).
   - Clique sur **Create repository**.
3. Sur la page du dépôt vide, clique sur le lien **uploading an existing file**.
4. Glisse **le contenu** du dossier `backyard-des-copains` : `index.html`, `firebase-config.js` (déjà complété), `manifest.webmanifest`, `sw.js`, `firestore.rules`, ce fichier `LISEZ-MOI.md` et le dossier `icons`. Pas `donnees-de-depart.json`.
5. Clique sur **Commit changes**.
6. Dans le dépôt : **Settings** > **Pages**. Sous « Build and deployment », Source : **Deploy from a branch**, branche **main**, dossier **/ (root)**. Clique sur **Save**.
7. Attends une à deux minutes. L'adresse du site s'affiche en haut de la page Pages :
   `https://TON-PSEUDO.github.io/backyard-des-copains/`

## Étape 6 – Première connexion et import des données

1. Ouvre l'adresse du site et clique sur **Se connecter avec Google**, avec l'adresse indiquée aux étapes 2 et 3.
2. Le tableau de bord affiche l'encadré « Première connexion : importer les données ». Clique sur **Choisir le fichier…** et sélectionne `donnees-de-depart.json`.
3. Les 8 dossiers, les 42 tâches du rétroplanning, les ressources et les paramètres de la course apparaissent.

Garde ensuite `donnees-de-depart.json` en lieu sûr ou supprime-le : il ne sert plus.

## Étape 7 – Donner accès à l'équipe

1. Onglet **Équipe** : sous la liste, des boutons « + Tranch », « + Gio »… correspondent aux personnes de l'équipe qui n'ont pas encore accès.
2. Clique sur chaque bouton, saisis l'**adresse e-mail** de la personne (celle avec laquelle elle se connectera), puis **Enregistrer**. Coche « Administrateur » si elle doit pouvoir ajouter ou retirer des personnes.
3. Envoie-leur l'adresse du site. Chacun se connecte :
   - avec **Google**, si son adresse est un compte Google (Gmail…) ;
   - sinon avec **Créer un compte** (adresse e-mail + mot de passe), puis en cliquant sur le lien de confirmation reçu par e-mail.

Une personne qui n'est pas dans la liste voit un message lui demandant de se faire ajouter.

## Étape 8 – Installer l'appli sur son téléphone

- **Android (Chrome)** : ouvrir le site, puis toucher le bouton **Installer l'appli** dans le bandeau vert (ou menu ⋮ > Installer l'application).
- **iPhone (Safari)** : ouvrir le site dans Safari, toucher **Partager** puis **Sur l'écran d'accueil**. Le bouton « Installer l'appli » du bandeau rappelle la marche à suivre.

L'appli garde une copie des données sur le téléphone : elle s'ouvre et se consulte sans réseau, et les modifications faites hors connexion partent au retour du réseau.

---

## Bon à savoir

- **Gratuit** : pour une équipe d'organisateurs, l'usage reste très loin des limites gratuites de Firebase et de GitHub Pages.
- **Fichiers** : la rubrique Ressources enregistre des liens. Pour un fichier (tracé GPX, affiche, statuts…), dépose-le sur Google Drive et colle son lien de partage. Le stockage de fichiers dans Firebase demanderait d'activer la facturation.
- **Modifier l'appli plus tard** : dans le dépôt GitHub, ouvre le fichier à changer, clique sur le crayon, modifie, puis **Commit changes**. Pour que les téléphones prennent la nouvelle version, change aussi `backyard-v1` en `backyard-v2` (puis v3…) en haut du fichier `sw.js`.
- **Sauvegarde** : les données sont dans Firestore (console Firebase > Firestore Database), consultables à tout moment.
- **Problème de connexion** :
  - « Ce site n'est pas autorisé dans Firebase » : le domaine `TON-PSEUDO.github.io` manque à l'étape 4.
  - « Accès refusé » juste après l'import : vérifie que l'adresse est identique (en minuscules) dans `firebase-config.js` et dans les règles Firestore, puis republie les règles.
  - Sur iPhone, si la fenêtre Google ne s'ouvre pas depuis l'icône, connecte-toi avec une adresse e-mail et un mot de passe.
