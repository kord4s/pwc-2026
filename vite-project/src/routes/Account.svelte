<script>
    import { apiFetch } from "../lib/ApiFetch.svelte";
    import { authUser } from "../lib/AuthService.svelte";
    import { onMount } from "svelte";

    let orders = [];
    let loading = true;


    onMount(async () => {
        const res = await apiFetch("http://localhost:8080/api/orders");
        orders = await res.json();
        loading = false;
    });
</script>

<div class="account">
{#if !loading && $authUser?.email}
<h2>Konto</h2>

<p><strong>Email:</strong> {$authUser?.email}</p>

<h3>Moje zamówienia</h3>
{/if}
{#if loading && $authUser?.email}
    <p>Ładowanie…</p>
{:else if orders.length === 0}
    <p>Brak zamówień</p>
{:else}
    {#each orders as order}
    <a href="/order/{order.id}">
        <div class="order">
            <p>Data: {order.date}</p>
            <p>Status: {order.status}</p>
            <p>Suma: {order.price} zł</p>
        </div>
    </a>
    {/each}
{/if}
</div>
