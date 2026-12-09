import { svelteKitHandler } from "better-auth/svelte-kit";
import { auth } from "#lib/auth.ts";
import { building } from "$app/env";

// session state handler
export async function handle({event, resolve}){
    const ses = await auth.api.getSession({
        headers: event.request.headers
    });

    event.locals.user = ses?.user ?? null;
    event.locals.session = ses?.session ?? null;

    return svelteKitHandler({
        event,
        resolve,
        auth,
        building
    });
}