import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAh9VvoT5zrsdKalmcsrvP9F_0a_xiz8ZM",
  authDomain: "credex-credentials.firebaseapp.com",
  projectId: "credex-credentials",
  storageBucket: "credex-credentials.firebasestorage.app",
  messagingSenderId: "13460416684",
  appId: "1:13460416684:web:22aca9b67de2b1e0ac5709",
  measurementId: "G-VS5WSBVZDZ"
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Analytics (Only on client side)
export const initAnalytics = async () => {
  if (typeof window !== "undefined") {
    const supported = await isSupported();
    if (supported) {
      return getAnalytics(app);
    }
  }
  return null;
};

export { app };
