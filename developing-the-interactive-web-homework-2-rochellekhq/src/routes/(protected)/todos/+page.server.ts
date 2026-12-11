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
    const toDos = await getUserToDos(locals.user.id, false);

    return {
        toDos: toDos
                .filter((toDo) => !toDo.complete)
                .map((toDo) => ({
                    id: toDo._id.toString(),
                    title: toDo.title,
                    complete: toDo.complete,
                    createdAt: toDo.createdAt.toISOString()
                }))
    };
}

export const actions: Actions = {
    create: async({request, locals}) => {
        const data = await request.formData();
        const title = data.get('title')?.toString().trim();

        if(!title) {
            return fail(400, {
                message: 'Enter a To Do item!'
            });
        }

        await createToDo(locals.user.id, title);

        return {
            success: true
        };
    }
}