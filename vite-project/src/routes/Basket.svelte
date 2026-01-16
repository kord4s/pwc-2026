<script>
  import { onMount } from "svelte";
  import {
    getBasketItems,
    saveBasketItems,
    placeOrder
  } from "../lib/Order/OrderService.svelte";
  import { getProductById } from "../lib/Product/ProductService.svelte";

  let basketItems = [];
  let products = [];
  let loading = true;
  let error = null;
  let success = false;

  onMount(async () => {
    basketItems = getBasketItems();

    const promises = basketItems.map(async item => {
      const product = await getProductById(item.productId);
      return {
        ...product,
        count: item.count
      };
    });

    products = await Promise.all(promises);
    loading = false;
  });

  function updateCount(id, count) {
    const item = basketItems.find(i => i.productId === id);
    item.count = count;
    saveBasketItems(basketItems);
  }

  function removeItem(id) {
    basketItems = basketItems.filter(i => i.productId !== id);
    saveBasketItems(basketItems);
    products = products.filter(p => p.id !== id);
  }

  function totalPrice() {
    return products
      .reduce((sum, p) => sum + p.price * p.count, 0)
      .toFixed(2);
  }

  async function order() {
    try {
      await placeOrder(basketItems, totalPrice());
      success = true;
    } catch (e) {
      error = e.message;
    }
  }
</script>

{#if loading}
<p class="basket-p">Ładowanie koszyka…</p>
{:else if success}
<p class="basket-p">Zamówienie złożone</p>
<meta http-equiv="refresh" content="5; url='/'">
{:else}
<div class="basket">
  {#each products as product}
    <div class="basket-item">
      <img
        alt={product.name}
        src="/src/assets/{product.imageURL.split('.')[0]}.webp"
      />
      <div class="info">
        <p class="name">{product.name}</p>
        <p class="price">
          {(product.price * product.count).toFixed(2)} zł
        </p>

        <input
          type="number"
          min="1"
          max="25"
          bind:value={product.count}
          on:change={() => updateCount(product.id, product.count)}
        />

        <button on:click={() => removeItem(product.id)}>Usuń</button>
      </div>
    </div>
  {/each}
  
  {#if basketItems.length > 0}
    <div class="basket-summary">
      <p>Suma: <strong>{totalPrice()} zł</strong></p>
      <button on:click={order}>Złóż zamówienie</button>
      {#if error}<p>{error}</p>{/if}
    </div>
  {:else}
    <div class="basket-summary-p">
      <p>Koszyk jest pusty</p>
      <meta http-equiv="refresh" content="5; url='/'">
    </div>
  {/if}
</div>
{/if}
