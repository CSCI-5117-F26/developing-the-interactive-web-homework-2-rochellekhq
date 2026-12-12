<script lang="ts">
    import { authClient } from '#lib/auth-client.js';
    let { children, data } = $props();
</script>

<div class="app-container">
        <div class = "starfield" aria-hidden = "true"> 
            {#each data.completedToDos as toDo, i (toDo.id)}
                <span class = "star" style:left = {`${(i * 37 + 11) % 96}%`} style:top = {`${(i * 53 + 17) % 90}%`} style:animation-delay = {`${(i % 8) * 0.2}s`}>✦</span>
            {/each}
        </div>


    <header>
        <a href="/todos" class="header-title">★ Do a Task, Light a Star ★</a>
        <div class="user-info">
            <span>
                Welcome, {data.user.name}!
            </span>

            <button onclick={() => authClient.signOut()}>
                Log Out
            </button>
        </div>
    </header>

    <main>
        {@render children()}
    </main>
</div>

<style>
    .app-container { 
        position: relative;
        min-height: 100vh;
        color: #f5f5ff;
    }

    .starfield {
        position: fixed;
        inset: 0;
        overflow: hidden;
        pointer-events: none;
        z-index: 0;
    }

    .star {
        position: absolute;
        color: #fdfd96;
        font-size: 19px;
        text-shadow: 0 0 12px #829dff;
        opacity: 0.9;
    }

    .header-title { 
        font-size: 24px;
        font-weight: bold;
        color: #fff5c4;
        text-shadow: 0 0 12px #829dff;
    }

    .user-info {
        display: flex;
        align-items: center;
        gap: 15px;
    }

    main :global(ul) {
        list-style-position: inside;
        padding-inline-start: 0;
    }

    main :global(.task-title) {
        display: inline-block;
        max-width: min(30%);
        vertical-align: bottom;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    main :global(.single-item) {
        display: flex;
        flex-direction: column;
    }

    main :global(.single-item-input) {
        width: 40%;
        text-wrap: wrap;
        align-self: center;
        margin: 1% 0;
    }

    main :global(.single-item-button) {
        width: 30%;
        align-self: center;
    }

    header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 15px;
        padding: 25px 5%;
        border-bottom: 1px solid #263653;
        position: relative;
        z-index: 1;
    }

    main {
        position: relative;
        z-index: 1;
        text-align: center;
    }
</style>