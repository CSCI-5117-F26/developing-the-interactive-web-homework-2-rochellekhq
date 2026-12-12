import type {PageServerLoad, Actions} from './$types'
import { completeToDo, getToDo, getUserToDos, updateToDo } from '#lib/server/repositories/todos.ts'
import { fail } from '@sveltejs/kit'

export const load: PageServerLoad = async({locals}) => {
    const toDos = await getUserToDos(locals.user.id, true);
    return {
        toDos: toDos.map((toDo) => ({
            id: toDo._id.toString(),
            title: toDo.title,
            done: toDo.complete,
            createdAt: toDo.createdAt.toISOString()
        }))
    }
} 

export const actions: Actions = {
    undo: async ({request, locals}) => {
        const data = await request.formData();
        const id = data.get('id')?.toString();

        if (!id) {
            return fail(400, {message: 'Missing to-do item Id'});
        }

        const toDo = await getToDo(locals.user.id, id);

        if(!toDo) {
            return fail(404, {message: 'To-do item not found.'});
        }

        await updateToDo(locals.user.id, id, toDo.title, false);

        return {success: true};
    }
}