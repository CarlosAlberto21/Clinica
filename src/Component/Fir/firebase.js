// 1. IMPORTA getFirestore AQUÍ
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // <--- ESTA LÍNEA TE FALTA

const firebaseConfig = {
  apiKey: "AIzaSyCsF7BU-mej2XEsQGW5gtrJBhl3Q0f4bNc",
  authDomain: "clinica-64f19.firebaseapp.com",
  projectId: "clinica-64f19",
  storageBucket: "clinica-64f19.firebasestorage.app",
  messagingSenderId: "230866270546",
  appId: "1:230866270546:web:7eff96283372956774628b",
  measurementId: "G-1NSHC0L6ZQ"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// 2. Ahora sí, esto funcionará
export const db = getFirestore(app);