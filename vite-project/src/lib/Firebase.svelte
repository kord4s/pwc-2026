<script context="module">

    import { initializeApp } from "firebase/app";
    import { getAuth } from "firebase/auth";

    const firebaseConfig = {
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
        authDomain: "pwc-2026.firebaseapp.com",
        projectId: "pwc-2026",
        storageBucket: "pwc-2026.firebasestorage.app",
        messagingSenderId: "486389104303",
        appId: "1:486389104303:web:5e96dde0c9a66e0e439e5a"
    };

    const app = initializeApp(firebaseConfig);
    export const auth = getAuth(app);

</script>