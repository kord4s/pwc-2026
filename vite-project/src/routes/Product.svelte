<script>
    import { onMount } from "svelte";
    import ProductDetailsFactory from "../lib/Product/ProductDetailsFactory.svelte";
    let productId = window.location.pathname.split('/')[2];
</script>

<div class="products">
    <ProductDetailsFactory {productId} />
</div> 