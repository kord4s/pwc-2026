<script context="module">
  import { writable, get } from "svelte/store";
  import { auth } from "./Firebase.svelte";
  import { onAuthStateChanged, signOut } from "firebase/auth";

  export const authUser = writable(null);
  export const authLoading = writable(true);
  export const isAuthenticated = writable(false);

  let cachedToken = null;

  onAuthStateChanged(auth, async (user) => {
    authUser.set(user);
    isAuthenticated.set(!!user);
    authLoading.set(false);

    if (user) {
      cachedToken = await user.getIdToken();
      localStorage.setItem("token", cachedToken);
    } else {
      cachedToken = null;
      localStorage.removeItem("token");
    }
  });

  export function getToken() {
    return cachedToken ?? localStorage.getItem("token");
  }

  export async function forceRefreshToken() {
    const user = get(authUser);
    if (!user) return null;

    cachedToken = await user.getIdToken(true);
    localStorage.setItem("token", cachedToken);
    return cachedToken;
  }

  export async function logout() {
    await signOut(auth);
  }
</script>
