<script>
  import { isAuthenticated, authLoading } from "./AuthService.svelte";
</script>

<div class="header">
  <a href="/">🏠</a>

  {#if $authLoading}
    <span>Ładowanie…</span>
  {:else if $isAuthenticated}
    <a href="/account">Konto</a>
    <a href="/logout">Wyloguj</a>
  {:else}
    <a href="/register">Rejestracja</a>
    <a href="/login">Login</a>
  {/if}

  <a href="/cart">Koszyk</a>
</div>
