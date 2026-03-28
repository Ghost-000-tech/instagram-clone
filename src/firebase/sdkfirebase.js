import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDvs13jOgAjKc6cHzIEYI-H3_UQ0Eh1Bwg",
  authDomain: "clone-instagram-f587c.firebaseapp.com",
  projectId: "clone-instagram-f587c",
  storageBucket: "clone-instagram-f587c.firebasestorage.app",
  messagingSenderId: "124743963814",
  appId: "1:124743963814:web:20cb2f83957a56daa51067"
};
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);