<script>
    import { isAuthenticated } from "./AuthService.svelte";
    import { onMount } from "svelte";

    onMount(() => {
        if (!$isAuthenticated){
            window.location.href = "/login";
        }
    })
</script>

{#if $isAuthenticated}
    <slot />
{/if}