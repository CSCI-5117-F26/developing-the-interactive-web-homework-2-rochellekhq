import { ObjectId } from "mongodb";
import { dbPromise } from "../mongodb";
import type { toDo } from "../models/todo";

async function getCollection() {
    const db = await dbPromise;
    return db.collection<toDo>('todos');
}

export async function getUserToDos(userId: string, complete: boolean) {
    const collection = await getCollection();
    return collection
        .find({userId, complete})
        .sort({createdAt: -1})
        .toArray();
}

export async function getToDo(userId: string, id: string) {
    if (!ObjectId.isValid(id)) { 
        return null;
    }

    const db = await dbPromise;
    const collection = await getCollection();
    return collection.findOne({
        _id: new ObjectId(id),
        userId
    });
}

export async function createToDo(userId: string, title: string, categoryId: ObjectId | null = null){
    const collection = await getCollection();
    const curr_date = new Date();
    const to_do: toDo = {
        userId,
        title,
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
    const collection = await getCollection()

    const result = collection.deleteOne({
        _id: new ObjectId(id),
        userId
    });
    return 1;
}

export async function updateToDo(userId: string, id: string, title: string, complete: boolean) {
    if (!ObjectId.isValid(id)){
        return false;
    }

    const db = await dbPromise;
    const collection = await getCollection();
    const result = collection.updateOne(
        {
            _id: new ObjectId(id),
            userId
        },
        {
            $set: {
                title,
                complete,
                updatedAt: new Date()
            }
        }
    );
    return (await result).matchedCount === 1;
}