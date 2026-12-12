<script lang="ts">
    let {data, form} = $props()
</script>

<h1>My Task List</h1>
<h2>Categories</h2>

<form method = "POST" action="?/createCat" style = "display: flex; flex-direction: column">
    <textarea class="single-item-input" name = "name" placeholder = "Enter category" required></textarea>
    <button class = "single-item-button" type="submit">Add Category</button>
</form>

{#if form?.message}
    <p>{form.message}</p>
{/if}

<div class = "categories">
    {#each data.cat as category (category.id)}
        <ul class = "category">
            <li style = "width: 40%;">
                <a href = {`/todos/${category.id}`}>{category.name}</a>
                <form method = "POST" action = "?/deleteCat">
                    <input type = "hidden" name = "categoryId" value = {category.id}/>
                    <button class = "single-item-button" type="submit">Delete</button>
                </form>
            </li>
        </ul>
    {/each}
</div>

<h2>To-Do tasks:</h2>
<form class = "single-item" method = "POST" action = "?/create">
    <textarea name = "title" class = "input single-item-input" rows = "2" placeholder = "Enter a task" required> </textarea>
    <button class = "single-item-button" type="submit">Add task</button>
</form>

{#if form?.message}
    <p>{form.message}</p>
{/if}

{#if data.tds.length === 0}
    <p>Float around! You earned it!</p>
{:else}
    <ul>
        {#each data.tds as toDo}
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

<style>
    .categories {
        display: flex;
        flex-direction: column;
        justify-content: center;
        margin: 0px 0 3%;
    }

    .category {
        display: flex;
        align-items: center;
        justify-content: center;
    }
</style>