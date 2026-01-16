<script>
    import { isAuthenticated } from "../AuthService.svelte";
    export let productId;
    import { getProductById } from "./ProductService.svelte";

    let productPromise = getProductById(productId);
    let count = 1;
    let basket = localStorage.getItem("basket");
    let alreadyInBasket = basket?.includes(productId);

    function addToBasket(){
        let basket = localStorage.getItem("basket");
        if(basket != null && basket.length != 0){
            let basketList = basket.split(';');
            console.log(alreadyInBasket);
            //check if the item is already in the basket
            if(alreadyInBasket){
                let index = basketList.findIndex(function(e) {return e.trim().startsWith(productId);});
                console.log(index);
                let tempItem = basketList.at(index);
                let newItemCount = parseInt(tempItem.split('=')[1]) + count;
                console.log(newItemCount)
                tempItem = productId+'='+newItemCount.toString();
                console.log(tempItem)
                basketList[index] = tempItem;
                console.log(basketList);
                localStorage.setItem("basket", basketList.join(';'));
            //new item in the basket
            } else {
                basketList.push(productId+'='+count.toString())
                localStorage.setItem("basket", basketList.join(';'));
                alreadyInBasket = true;
            }
        }  else {
            let basketList = new Array()
            basketList.push(productId+'='+count.toString())
            localStorage.setItem("basket", basketList.join(';'));
            alreadyInBasket = true;
        }
    }

    function removeFromBasket(){
        if(alreadyInBasket){
            let basketList = basket.split(';');
            basketList = basketList.filter(function(e){
                const id = e.split('=')[0];
                return id !== productId;
            });
            if(basketList.length > 0){
                localStorage.setItem("basket", basketList.join(';'));
            } else {
                localStorage.removeItem("basket");
            }
            //just to make sure - reload the page after that
            window.location.href = "";
        }
    }

</script>

{#await productPromise}
    <p>Ładowanie produktów</p>
{:then product}
    {console.log(product)}
        <div class="product-card-big" id={product.id}>
            <img src="/src/assets/{product.imageURL.split('.')[0]}.webp" alt='{product.name}'/>
        </div>
        <div class="product-navigation-bar">
            <p class="name">{product.name}</p>
            <p class="price">Cena: {(count * product.price).toFixed(2)} zł</p>
            {#if $isAuthenticated}
                <input type="number" min="1" max="25" placeholder="Ilość" bind:value={count}/>
                {#if count<25}
                    <button on:click={addToBasket}>Dodaj do koszyka</button>
                {:else}
                    <p class="price">Za duża ilość produktów</p>
                {/if}
                {#if alreadyInBasket}
                <button on:click={removeFromBasket}>Usuń do koszyka</button>
                {/if}
                <!-- {$if admin}
                <button class="admin" on:click={() => {}}>Edytuj produkt</button>
                {/if} -->
            {/if}
        </div>
{:catch error}
 <p>Błąd: {error.message}</p>
{/await}