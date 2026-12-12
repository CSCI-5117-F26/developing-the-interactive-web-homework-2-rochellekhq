<script lang="ts">
    let {data} = $props();
</script>

<h1>Stars in the Sky</h1>
{#if data.toDos.length === 0}
    <span>No completed tasks.</span>
{:else}
    <ul>
        {#each data.toDos as toDo}
            <li>
                <div class= "complete-list-item">
                    <span>•</span>
                    <span class = "task-title">
                        {toDo.title}
                    </span>
                    <form method = "POST" action="?/undo">
                        <input type = 'hidden' name = "id" value = {toDo.id} />
                        <button type = "submit">Move to Incomplete</button>
                    </form>
                    <a href={`/todo/${toDo.id}`}>View/Edit</a>
                </div>
            </li>
        {/each}
    </ul>
{/if}

<a href="/todos">Back to Active Tasks</a>

<style>
    li {
        list-style: none;
    }
</style>