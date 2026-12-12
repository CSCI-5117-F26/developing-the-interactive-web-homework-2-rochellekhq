import { redirect } from "@sveltejs/kit";
import type { LayoutServerLoad } from "./$types";
import { getUserToDos } from "#lib/server/repositories/todos.ts";

export const load: LayoutServerLoad = async({locals}) => {
    if (!locals.user) {
        return {user: null, completedToDos: []};
    }

    const completedToDos = await getUserToDos(locals.user.id, true);

    return {
        user: locals.user,
        completedToDos: completedToDos.map((toDo) => ({
            id: toDo._id.toString(),
            title: toDo.title
        }))
    };
}
