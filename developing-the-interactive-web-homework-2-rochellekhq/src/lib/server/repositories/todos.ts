import { ObjectId } from "mongodb";
import { dbPromise } from "../mongodb";
import type { toDo } from "../models/todo";

async function getCollection() {
    const db = await dbPromise;
    return db.collection<toDo>('todos');
}

export async function getUserToDos(userId: string) {
    const collection = await getCollection();
    return collection
        .find({userId})
        .sort({createdAt: -1})
        .toArray();
}

export async function createToDo(userId: string, title: string, description: string, categoryId: ObjectId | null = null){
    const collection = await getCollection();
    const curr_date = new Date();
    const to_do: toDo = {
        userId,
        title,
        description,
        complete: false,
        createdAt: curr_date,
        updatedAt: curr_date
    };
    return collection.insertOne(to_do);
}

export async function completeToDo(toDoId: string, userId: string){
    if (!ObjectId.isValid(toDoId)){
        throw new Error('Invalid item id');
    }

    const collection = await getCollection();

    return collection.updateOne({
        id: new ObjectId(toDoId),
        userId
    },
    {
        $set: {
            completed: true,
            updatedAt: new Date()
        }
    })
}

export async function deleteToDo(userId: string, id: string) {
    if (!ObjectId.isValid(id)) {
        return false;
    }

    const db = await dbPromise;

    const result = await db.collection('toDos').deleteOne({
        _id: new ObjectId(id),
        userId
    });
}