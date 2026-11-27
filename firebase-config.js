// Configuration Firebase du projet « backyard-des-copains » (voir le guide LISEZ-MOI.md, étape 2).
// Ces valeurs ne sont pas secrètes : ce sont les règles Firestore qui protègent les données.

const firebaseConfig = {
  apiKey: "AIzaSyCd0OV8-awv8zfPmy-7dw3Hbbd-GVafoxo",
  authDomain: "backyard-des-copains.firebaseapp.com",
  projectId: "backyard-des-copains",
  storageBucket: "backyard-des-copains.firebasestorage.app",
  messagingSenderId: "1060256593005",
  appId: "1:1060256593005:web:b1a1d90efce27e19627b64",
  measurementId: "G-2E43MS4RMC"
};

// L'adresse Google de l'administrateur, en minuscules. Elle doit être identique à celle écrite dans firestore.rules.
const ADMIN_EMAIL = "petreaujules@gmail.com";

// Ne pas modifier cette dernière ligne.
export { firebaseConfig, ADMIN_EMAIL };
