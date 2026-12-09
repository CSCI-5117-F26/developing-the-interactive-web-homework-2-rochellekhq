import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { dbPromise } from "./server/mongodb";
import { BETTER_AUTH_SECRET, BETTER_AUTH_URL, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } from '$app/env/private';

const db = await dbPromise;

export const auth = betterAuth({
    database: mongodbAdapter(db),
    secret: BETTER_AUTH_SECRET,
    baseURL: BETTER_AUTH_URL,
    socialProviders: {
        google: {
            clientId: GOOGLE_CLIENT_ID,
            clientSecret: GOOGLE_CLIENT_SECRET
        }
    }
});