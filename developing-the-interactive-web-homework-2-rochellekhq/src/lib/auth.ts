import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { dbPromise } from "./mongodb";
import { BETTER_AUTH_SECRET, BETTER_AUTH_URL } from '$app/env/private';

const db = await dbPromise;

export const auth = betterAuth({
    database: mongodbAdapter(db),
    secret: BETTER_AUTH_SECRET,
    baseURL: BETTER_AUTH_URL
});