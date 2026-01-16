<script>
  import OrderDetailsFactory from "../lib/Order/OrderDetailsFactory.svelte";

  let orderId = window.location.pathname.split("/")[2];
</script>

<OrderDetailsFactory {orderId} />
