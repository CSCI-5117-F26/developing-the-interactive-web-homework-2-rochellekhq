<script lang="ts">
    import {authClient} from '#lib/auth-client.ts'
</script>

<nav>
    <a href="/todos">Active Tasks</a>
    <a href="/done">Completed Tasks</a>
    <button onclick={() => authClient.signOut({
        fetchOptions: {
            onSuccess:() => {
                window.location.href='/';
            }
        }
        })
    }>
        </button>
</nav>