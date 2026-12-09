import { MongoClient } from "mongodb";
import { MONGODB_DB, MONGODB_URI } from '$app/env/private'

const client = new MongoClient(MONGODB_URI);

const clientPromise = client.connect();

export const dbPromise = clientPromise.then((client) =>
    client.db(MONGODB_URI || "developing-the-interactive-web-homework-2-rochellekhq")
);
