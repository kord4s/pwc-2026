<script>
  import { Router } from "@mateothegreat/svelte5-router";
  import Index from './routes/Index.svelte';
  import Error from './routes/Error.svelte';
  import Login from './routes/Login.svelte';
  import Header from "./lib/Header.svelte";
  import Logout from "./routes/Logout.svelte";
  import Product from "./routes/Product.svelte";
    import Basket from "./routes/Basket.svelte";

  const routes = [
    { path: "/", component: Index},
    { path: "/error", component: Error},
    { path: "/login", component: Login},
    { path: "/logout", component: Logout},
    { path: "/product/*", component: Product},
    { path: "/cart", component: Basket}
  ];

</script>

<main>
  <Header/>
  <Router {routes}/>
</main>

