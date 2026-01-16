<script>
    import { onMount } from "svelte";
    import { getAllProducts } from "./ProductService.svelte";

    let productsPromise;
    onMount(() => {
        productsPromise = getAllProducts();
    })

</script>

{#await productsPromise}
    <p>Ładowanie produktów</p>
{:then products}
    {#each products as product}
        <a href="/product/{product.id}">
            <div class="product-card" id={product.id}>
                <img src="src/assets/{product.imageURL.split('.')[0]}.webp" alt='{product.name}'/>
                <div class="overlay">
                    <p class="name">{product.name}</p>
                    <p class="price">{product.price} zł</p>
                </div>
            </div>
        </a>
    {/each}
{:catch error}
 <p>Błąd: {error.message}</p>
{/await}