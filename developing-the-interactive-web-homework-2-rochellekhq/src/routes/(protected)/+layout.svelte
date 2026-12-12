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
        <a href="/todos" class="header-title">★ Complete a Task, Light a Star ★</a>
        <div class="user-info">
            <span>
                Welcome, {data.user.name}!
            </span>

            <button type = "button" onclick={() => authClient.signOut({
                fetchOptions: {
                    onSuccess: () => {
                        window.location.assign('/');
                    }
                }
            })}>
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
        margin-right: 5px;
    }

    main :global(.complete-list-item >.task-title) {
        display: inline-block;
        max-width: min(30%);
        vertical-align: bottom;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-right: 5px;
    }

    main :global(.single-item) {
        display: flex;
        flex-direction: column;
    }

    main :global(.single-item-input) {
        width: 35%;
        text-wrap: wrap;
        align-self: center;
        margin: 1% 0;
        background-color: #111827;
		color: white;
		border: 1px solid #64748b;
		border-radius: 6px;
		padding: 10px;
        font-family: 'Times New Roman', Times, serif;
    }

    main :global(.single-item-button) {
        width: 30%;
        align-self: center;
    }

    main :global(.complete-list-item) {
        display: inline-flex;
        width: min(36rem, calc(100% - 2rem));
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        gap: 12px;
    }

    main :global(.complete-list-item > .task-title) {
        max-width: 50%;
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