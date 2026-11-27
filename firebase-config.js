// À compléter une seule fois (voir le guide LISEZ-MOI.md, étape 2).
// Dans la console Firebase, copie seulement le passage qui va de « const firebaseConfig = { » jusqu'à « }; »
// et colle-le à la place du passage ci-dessous (inutile de copier les lignes import et initializeApp).
// Ces valeurs ne sont pas secrètes : ce sont les règles Firestore qui protègent les données.

const firebaseConfig = {
  apiKey: "A_REMPLACER",
  authDomain: "A_REMPLACER.firebaseapp.com",
  projectId: "A_REMPLACER",
  storageBucket: "A_REMPLACER.appspot.com",
  messagingSenderId: "A_REMPLACER",
  appId: "A_REMPLACER"
};

// L'adresse Google de l'administrateur (toi), en minuscules. Elle doit être identique à celle écrite dans firestore.rules.
const ADMIN_EMAIL = "ton.adresse@gmail.com";

// Ne pas modifier cette dernière ligne.
export { firebaseConfig, ADMIN_EMAIL };
