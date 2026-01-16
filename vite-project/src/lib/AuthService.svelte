<script context="module">
    import { writable } from "svelte/store";
    import { auth } from "./Firebase.svelte";
    import { onAuthStateChanged, signOut } from "firebase/auth";

    export const isAuthenticated = writable(false);
    export let currentToken = null;

    onAuthStateChanged(auth, async (user) => {
        if (user) {
            currentToken = await user.getIdToken(true);
            localStorage.setItem("token", currentToken);
            isAuthenticated.set(true);
        } else {
            currentToken = null;
            localStorage.removeItem("token");
            isAuthenticated.set(false);
        }
    });

    export function getToken() {
        return currentToken ?? localStorage.getItem("token");
    }

    export async function forceRefreshToken() {
        const user = auth.currentUser;
        if (!user) return null;
        currentToken = await user.getIdToken(true);
        localStorage.setItem("token", currentToken);
        return currentToken;
    }

    export async function logout() {
        await signOut(auth);
        currentToken = null;
        isAuthenticated.set(false);
    }
</script>
