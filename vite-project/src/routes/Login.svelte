<script>
  import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
  import { auth } from "../lib/Firebase.svelte";

  let error = "";
  let userToken = null;
  let response = null;
  

  async function login(e) {
    e.preventDefault();
    error = "";
    const formData = new FormData(e.target);
    let data = Object.fromEntries(formData.entries());
    try {
      const userCredential = await signInWithEmailAndPassword(auth, String(data.email), String(data.password));
      const user = userCredential.user;
      userToken = await user.getIdToken();
      localStorage.setItem("token", userToken);
      console.log(userToken);
      return userToken;
    } catch (e) {
      error = e.message;
      userToken = false;
    }
  }

  function tryToLogin(e){
    response = login(e);
  }
</script>

<div class="loginForm">
    {#if userToken == null || userToken == false}
    <form on:submit|preventDefault={tryToLogin}>
        <input type="text" name="email" minlength="8" placeholder="e-mail"/>
        <input type="password" name="password" minlength="8" placeholder="hasło (co najmniej 8 znaków)"/>
        <input type="submit" value="login"/>
        {#if error}
            <p>{error}</p>
        {/if}
        <p>Potrzebujesz konta? <a href="/register">Kliknij tutaj</a></p>
    </form>
    {:else}
        {#if response != false}
            <p>Sukces</p>
            <p>Poczekaj na przekierowanie</p>
            <meta http-equiv="refresh" content="1; url='/'">
        {/if}
    {/if}
</div>
