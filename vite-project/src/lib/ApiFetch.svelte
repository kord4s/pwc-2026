<script context="module">
  import { getToken, forceRefreshToken } from "./AuthService.svelte";

  export async function apiFetch(url, options = {}) {
    let token = getToken();

    const headers = {
      "Content-Type": "application/json",
      ...(options.headers || {})
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    let res = await fetch(url, { ...options, headers });

    if (res.status === 401) {
      token = await forceRefreshToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
        res = await fetch(url, { ...options, headers });
      }
    }

    return res;
  }
</script>
