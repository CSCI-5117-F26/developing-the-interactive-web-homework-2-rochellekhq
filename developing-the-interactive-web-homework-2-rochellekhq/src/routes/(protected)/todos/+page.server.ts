import type {PageServerLoad} from './$types';
import { redirect } from '@sveltejs/kit';
import { getUserToDos } from '#lib/server/repositories/todos.ts';
import { dbPromise } from '#lib/server/mongodb.ts';

export const load : PageServerLoad = async({locals}) => {
    const user = locals.user;
    if (!user) {
        redirect(303, '/');
    }

    const toDos = await getUserToDos(user.id);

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