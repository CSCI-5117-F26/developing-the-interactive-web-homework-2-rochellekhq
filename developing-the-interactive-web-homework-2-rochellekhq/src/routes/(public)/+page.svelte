<script lang="ts">
    import {authClient} from '#lib/auth-client.ts';

    let loading = $state(false);

    async function login() {
        loading = true;

        await authClient.signIn.social({
            provider: 'google',
            callbackURL: '/todos'
        });

        loading= false;
    }
</script>

<svelte:head>
    <title>★ Complete a Task, Light a Star ★</title>
</svelte:head>

<main>
    <h1> ★ Complete a Task, Light a Star ★</h1>
    <span>Every task that gets completed earns you a twinkle in the sky.</span>
    <button onclick = {login} disabled = {loading}>{loading ? '... Creating your sky ...' : 'Sign In with Google'}</button>
</main>

<style>
    main {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
    }

    span {
        display: block;

    }

    button {
        padding: 10px;
        cursor: pointer;
    }
</style>