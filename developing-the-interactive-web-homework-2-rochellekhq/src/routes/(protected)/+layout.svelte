<script lang="ts">
    import { authClient } from '#lib/auth-client.js';
    let { children, data } = $props();
</script>

<header>
    <a href="/todos">Do a Task, Light a Star</a>

    <div>
        <span>Welcome Constellation Enjoyer {data.user.name} !</span>
        <button onclick = {() => authClient.signOut()}>
            Log Out
        </button>
    </div>
</header>

<main>
    {@render children()}
</main>

<style>
    header {
        text-align: center;
    }

    main {
        text-align: center;
    }
</style>