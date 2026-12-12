<script lang="ts">
    let {data, form} = $props()
</script>

<h1>My Task List</h1>

<form class = "single-item" method = "POST" action = "?/create">
    <textarea name = "title" class = "input single-item-input" rows = "2" placeholder = "Enter a task" required> </textarea>
    <button class = "single-item-button" type="submit">Add task</button>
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
                <span class = "task-title">
                    {toDo.title}
                </span>
                <a href={`/todo/${toDo.id}`}>View/Edit</a>
            </li>
        {/each}
    </ul>
{/if}

<a href="/done">View Completed Tasks</a>