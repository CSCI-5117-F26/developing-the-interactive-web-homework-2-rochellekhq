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
                {toDo.text}
                <form method = "POST" action="?/undo">
                    <input type = 'hidden' name = "id" value = {toDo.id} />
                    <button type = "submit">Move to Incomplete</button>
                </form>

                <a href={`/todo/${toDo.id}`}>View/Edit</a>
            </li>
        {/each}
    </ul>
{/if}

<a href="/todos">Back to Active Tasks</a>