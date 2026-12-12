import type {PageServerLoad, Actions} from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { getUserToDos, createToDo } from '#lib/server/repositories/todos.ts';
import { getUserCategories, getCategory } from '#lib/server/repositories/categories.ts';
import { dbPromise } from '#lib/server/mongodb.ts';

export const load : PageServerLoad = async({params, locals}) => {
    const user = locals.user;
    const [tds, cats] = await Promise.all([
        getUserToDos(user.id, false),
        getCategory(user.id, params.category)
    ])
    if (!user) {
        redirect(303, '/');
    }
    if (!cats) {
        redirect(404, 'Category not found');
    }

    const db = await dbPromise;

    return {
        tds: tds
                .map((toDo) => ({
                    id: toDo._id.toString(),
                    title: toDo.title,
                    complete: toDo.complete,
                    createdAt: toDo.createdAt.toISOString()
                })),
        cat: {
            id: cats._id!.toString(),
            name: cats.name
        }
    };
}

export const actions: Actions = {
    createCat: async({request, params, locals}) => {
        const cat = await getCategory(locals.user.id, params.category);
        if (!cat) {return fail(404, {message: 'Category not found.'})}

        const data = await request.formData();
        const title = data.get('title')?.toString().trim();

        if(!title) {
            return fail(400, {
                message: 'Enter a To Do item!'
            });
        }

        await createToDo(locals.user.id, title, cat._id);

        return {
            success: true
        };
    },
}