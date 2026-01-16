<script>
  import { createUserWithEmailAndPassword } from "firebase/auth";
  import { auth } from "../lib/Firebase.svelte";
  import { isAuthenticated } from "../lib/AuthService.svelte";
  
  let email = "";
  let password = "";
  let passwordRepeat = "";

  let error = null;
  let loading = false;

  async function handleRegister(e) {
    e.preventDefault();
    error = null;

    if (!email || !password || !passwordRepeat) {
      error = "Wypełnij wszystkie pola";
      return;
    }

    if (password !== passwordRepeat) {
      error = "Hasła nie są takie same";
      return;
    }

    loading = true;

    try {
      await register(email, password);
      window.location.href = "/";
    } catch (e) {
      error = e.message || "Błąd rejestracji";
    } finally {
      loading = false;
    }
  }


  async function register(email, password){
    try{
      await createUserWithEmailAndPassword(auth, email, password);
    } catch(e) {
      error = e.message;
    }
  }
</script>

<div class="loginForm">
  <h2>Rejestracja</h2>

  <form on:submit={handleRegister}>
    <input type="email" placeholder="Email" bind:value={email} required/>
    <input type="password" placeholder="Hasło" bind:value={password} minlength="8" required/>
    <input type="password" placeholder="Powtórz hasło" bind:value={passwordRepeat} minlength="8" required/>
    <button disabled={loading}>{loading ? "Rejestracja..." : "Zarejestruj się"}</button>
    {#if error}
      <p class="error">{error}</p>
    {/if}
  </form>

  <p class="switch">
    Masz już konto?
    <a href="/login">Zaloguj się</a>
  </p>
</div>
