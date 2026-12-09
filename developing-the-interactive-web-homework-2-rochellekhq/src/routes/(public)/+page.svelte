<script lang="ts">
    import {authClient} from '#lib/auth-client.ts';

    let loading = false;

    async function login() {
        loading = true;

        await authClient.signIn.social({
            provider: 'google',
            callbackURL: '/todos'
        });

        loading= false;
    }
</script>

<main>
    <h1>
        
    </h1>
</main>