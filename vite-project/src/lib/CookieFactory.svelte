<script context="module">
    export function setCookie(key,value, settings=""){
        document.cookie=`${key}=${value};${settings}`;
    }

    export function getCookie(key)
    {
        const cookies = document.cookie.split('; ');
        for(const cookie of cookies)
        {
            const [cookieKey, cookieValue] = cookie.split('=');
            if(cookieKey == key)
                return cookieValue;
        }
        return null;
    }

    export function deleteCookie(key)
    {
        document.cookie=`${key}=`;
        document.cookie=`${key}=; expires=Thu, 01 Jan 1970 00:00:00 UTC;`;
    }
</script>