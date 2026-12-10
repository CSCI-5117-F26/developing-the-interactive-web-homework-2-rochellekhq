<script lang="ts">
    let {data, form} = $props()
</script>

<h1>My Task List</h1>

<form method = "POST" action = "?/create">
    <input type="text" name = "text" placeholder="Enter a task" required/>
    <button type="submit">Add task</button>
</form>

{#if form?.message}
    <p>{form.message}</p>
{/if}

{#if data.toDos.length === 0}
    <p>Float around! You earned it!</p>
{:else}
    <ul>
        {#each data.toDos as toDo}
            <li>
                {toDo.description}
                <a href={`/todo/${toDo.id}`}>View/Edit</a>
            </li>
        {/each}
    </ul>
{/if}

<a href="/done">View Completed Tasks</a>