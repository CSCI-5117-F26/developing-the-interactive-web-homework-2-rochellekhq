import type {PageServerLoad, Actions} from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { getUserToDos, createToDo } from '#lib/server/repositories/todos.ts';
import { dbPromise } from '#lib/server/mongodb.ts';

export const load : PageServerLoad = async({locals}) => {
    const user = locals.user;
    if (!user) {
        redirect(303, '/');
    }

    const db = await dbPromise;
    const toDos = await getUserToDos(locals.user.id);

    return {
        toDos: toDos
                .filter((toDo) => !toDo.complete)
                .map((toDo) => ({
                    id: toDo._id.toString(),
                    title: toDo.title,
                    description: toDo.description,
                    complete: toDo.complete,
                    createdAt: toDo.createdAt.toISOString()
                }))
    };
}

export const actions: Actions = {
    create: async({request, locals}) => {
        const data = await request.formData();
        const text = data.get('text')?.toString().trim();

        if(!text) {
            return fail(400, {
                message: 'Enter a To Do item!'
            });
        }

        await createToDo(locals.user.id, text, text);

        return {
            success: true
        };
    }
}