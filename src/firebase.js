// Firebase SDK Configuration for Freshfold
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Freshfold Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDDQlnjVfOr5__oMxVk-sku1X8an4c179s",
  authDomain: "freshfold-992af.firebaseapp.com",
  projectId: "freshfold-992af",
  storageBucket: "freshfold-992af.firebasestorage.app",
  messagingSenderId: "860608816295",
  appId: "1:860608816295:web:852be1604974087df2e782",
  measurementId: "G-5L6E8V0ZQ4"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Analytics (only in browser environment)
let analytics = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, analytics };
export default app;
