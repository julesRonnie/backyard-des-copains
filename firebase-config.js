// Configuration Firebase du projet « back-des-copains » (voir le guide LISEZ-MOI.md, étape 2).
// Ces valeurs ne sont pas secrètes : ce sont les règles Firestore qui protègent les données.

const firebaseConfig = {
  apiKey: "AIzaSyDK58mHsqNNhP5NuMhtgeNU9XJQxnpMnb0",
  authDomain: "back-des-copains.firebaseapp.com",
  projectId: "back-des-copains",
  storageBucket: "back-des-copains.firebasestorage.app",
  messagingSenderId: "16912011049",
  appId: "1:16912011049:web:7c64c1703fa6b50c70f138"
};

// L'adresse Google de l'administrateur, en minuscules. Elle doit être identique à celle écrite dans firestore.rules.
const ADMIN_EMAIL = "petreaujules@gmail.com";

// Ne pas modifier cette dernière ligne.
export { firebaseConfig, ADMIN_EMAIL };
