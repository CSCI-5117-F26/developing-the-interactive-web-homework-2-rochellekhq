<script lang="ts">
    let {data, form} = $props();
</script>

<h1>Edit To-Do Item</h1>
<form method = "POST" action="?/update">
    <label for="text">To Do</label>

    <input id = "text" type="text" name="title" value={data.toDo.title} required/>

    <label>
        <input type="checkbox" name="done" checked={data.toDo.complete}/>
        Mark as Complete
    </label>

    <button type="submit">Save Changes</button>
</form>

{#if form?.message}
    <span>{form.message}</span>
{/if}

<form method="POST" action="?/delete">
    <button type="submit">Delete</button>
</form>

<a href="/todos">Back to To-Do List</a>