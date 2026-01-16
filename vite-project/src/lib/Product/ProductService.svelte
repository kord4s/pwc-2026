<script context="module">
    import { apiFetch } from "../ApiFetch.svelte";

    const BASE_URL = "http://localhost:8080/api/products";

    export async function getAllProducts() {
        const res = await apiFetch(BASE_URL, {
            method: "GET"
        });
        if (!res.ok) throw new Error("Nie udało się pobrać produktów");
        return await res.json();
    }

    export async function getProductById(id) {
        const res = await apiFetch(`${BASE_URL}/${id}`,{
            method: "GET"
        });
        if (!res.ok) throw new Error("Nie udało się pobrać produktu");
        return await res.json();
    }
    export async function addProduct(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        const res = await apiFetch(BASE_URL, {
            method: "POST",
            body: JSON.stringify(data),
        });

        if (!res.ok) {
            const err = await res.text();
            throw new Error(err || "Błąd dodawania produktu");
        }

        return await res.json();
    }
    export async function updateProduct(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        const res = await apiFetch(BASE_URL, {
            method: "POST",
            body: JSON.stringify(data),
        });

        if (!res.ok) {
            const err = await res.text();
            throw new Error(err || "Błąd aktualizacji produktu");
        }

        return await res.json();
    }

    export async function deleteProduct(id) {
        const res = await apiFetch(`${BASE_URL}/${id}`, {
            method: "DELETE",
        });

        if (!res.ok) {
            const err = await res.text();
            throw new Error(err || "Błąd usuwania produktu");
        }

        return true;
    }
</script>
