import type {PageServerLoad, Actions} from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { getUserToDos, updateToDo, deleteToDo, getToDo } from "#lib/server/repositories/todos.ts";

export const load: PageServerLoad = async({params, locals}) => {
    const toDo = await getToDo(locals.user.id, params.id);

    if (!toDo) {
        redirect(303, '/404');
    }

    return {
        toDo: {
            id: toDo._id.toString(),
            title: toDo.title,
            complete: toDo.complete
        }
    }
};

export const actions: Actions = {
    update: async({request, params, locals}) => {
        const data = await request.formData();
        const title = data.get('title')?.toString().trim();
        const complete = data.get('done') === 'on';

        if(!title) {
            return fail(400, {
                message: 'To-Do text cannot be empty.'
            });
        }

        const updated = await updateToDo(locals.user.id, params.id, title, complete);
        if (!updated) {
            return fail(404, {
                message: 'To-Do item not found.'
            });
        }
        redirect(303, complete ? '/done': '/todos');
    }, 

    delete: async({params, locals}) => {
        const deleted = await deleteToDo(locals.user.id, params.id);

        if (!deleted) {
            return fail(404, {message: 'To-Do item not found.'});
        }

        redirect(303, '/todos');
    }
}

