<script>
  import { getOrderById } from "./OrderService.svelte";
  import { getProductById } from "../Product/ProductService.svelte";
  export let orderId;

  // od razu promise zamówienia
  let orderPromise = getOrderById(orderId);

  // funkcja do pobrania szczegółów produktów
  async function getItemsWithProducts(items) {
    const promises = items.map(async (item) => {
      const product = await getProductById(item.productId);
      return {
        ...product,
        count: item.count
      };
    });
    return await Promise.all(promises);
  }
</script>

{#await orderPromise}
  <p>Ładowanie zamówienia…</p>
{:then order}
  <div class="order-details">
    <h2>Zamówienie: {order.id}</h2>
    <p>Status: {order.status}</p>
    <p>Data: {order.date}</p>
    <p>Suma: {order.price} zł</p>
  </div>

  {#await getItemsWithProducts(order.items)}
    <p>Ładowanie produktów…</p>
  {:then products}
    <div class="order-items">
      {#each products as product}
        <a href="/product/{product.id}">
          <div class="product-card">
            <img src="/src/assets/{product.imageURL.split('.')[0]}.webp" alt={product.name} />
            <div class="overlay">
              <p class="name">{product.name}</p>
              <p class="price">{(product.price * product.count).toFixed(2)} zł</p>
              <p>Ilość: {product.count}</p>
            </div>
          </div>
        </a>
      {/each}
    </div>
  {:catch error}
    <p>Błąd przy ładowaniu produktów: {error.message}</p>
  {/await}

{:catch error}
  <p>Błąd przy ładowaniu zamówienia: {error.message}</p>
{/await}
