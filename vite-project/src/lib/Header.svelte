<script>
    import { isAuthenticated } from "./AuthService.svelte";

</script>

<div class="header">
    <a href="/">🏠</a>
    {#if $isAuthenticated}
    <a href="/account">Konto</a>
    <a href="/logout">Wyloguj</a>
    {:else}
    <a href="/register">Rejestracja</a>
    <a href="/login">Login</a>
    {/if}
    <a href="/cart">Koszyk</a>
</div>