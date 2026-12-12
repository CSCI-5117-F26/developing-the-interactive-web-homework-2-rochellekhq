import type {PageServerLoad, Actions} from './$types';
import { fail, redirect } from '@sveltejs/kit';
import { getUserToDos, createToDo } from '#lib/server/repositories/todos.ts';
import { getUserCategories, createCategory, deleteCategory } from '#lib/server/repositories/categories.ts';
import { dbPromise } from '#lib/server/mongodb.ts';

export const load : PageServerLoad = async({locals}) => {
    const user = locals.user;
    const [tds, cats] = await Promise.all([
        getUserToDos(user.id, false),
        getUserCategories(user.id)
    ])
    if (!user) {
        redirect(303, '/');
    }

    const db = await dbPromise;
    const toDos = await getUserToDos(locals.user.id, false);

    return {
        tds: toDos
                .filter((toDo) => !toDo.complete)
                .map((toDo) => ({
                    id: toDo._id.toString(),
                    title: toDo.title,
                    complete: toDo.complete,
                    createdAt: toDo.createdAt.toISOString()
                })),
        cat: cats
                .map((category) => ({
                    id: category._id.toString(),
                    name: category.name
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
    },
    createCat: async({request, locals}) => {
        const data = await request.formData();
        const name = data.get('name')?.toString().trim();

        if (!name) {
            return fail(400, {message: 'Please enter category name.'})
        }

        try {
            await createCategory(locals.user.id, name);
        } catch(error) {
            return fail(400, {
                message: "Cannot create category."
            })
        }
        return {success: true}
    },
    deleteCat: async({request, locals}) => {
        const data = await request.formData();
        const id = data.get('categoryId')?.toString();
        if(!id) {
            return fail(400, {message: 'Category Id not filled.'});
        }

        const deleted = await deleteCategory(locals.user.id, id);
        if (!deleted) {
            return fail(404, {message: 'Category not found.'});
        }
        return {success: true}
    }
}