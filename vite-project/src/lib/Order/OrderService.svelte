<script context="module">
  import { apiFetch } from "../ApiFetch.svelte";

  const BASKET_KEY = "basket";

  export function getBasketItems() {
    const raw = localStorage.getItem(BASKET_KEY);
    if (!raw) return [];

    return raw.split(";").map(e => {
      const [productId, count] = e.split("=");
      return {
        productId,
        count: Number(count)
      };
    });
  }

  export function saveBasketItems(items) {
    const raw = items
      .map(i => `${i.productId}=${i.count}`)
      .join(";");
    localStorage.setItem(BASKET_KEY, raw);
  }

  export function clearBasket() {
    localStorage.removeItem(BASKET_KEY);
  }

  export async function placeOrder(items, price) {
    const res = await apiFetch("http://localhost:8080/api/orders", {
      method: "POST",
      body: JSON.stringify({
        items,
        price
      })
    });

    if (!res.ok) {
      throw new Error("Nie udało się złożyć zamówienia");
    }

    clearBasket();
    return await res.json();
  }

  export async function getOrderById(id) {
  const res = await apiFetch(
    `http://localhost:8080/api/orders/id/${id}`, {
      method: "GET"
    }
  );

  if (!res.ok) {
    throw new Error("Nie udało się pobrać zamówienia");
  }
  return await res.json();
  }

</script>
