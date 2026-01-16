<script>
    import { onMount } from "svelte";
    import { logout } from "../lib/AuthService.svelte";

    onMount(async () => {
        await logout();
        window.location.href = "/";
    })
</script>

<div class="loginForm">
    <p>Wylogowywanie zakończyło się sukcesem</p>
    <p>Poczekaj na przekierowanie</p>
</div>