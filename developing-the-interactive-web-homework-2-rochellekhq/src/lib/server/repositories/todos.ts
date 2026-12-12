import { ObjectId } from "mongodb";
import { dbPromise } from "../mongodb";
import type { toDo } from "../models/todo";
import type { category } from "../models/category";

async function getCollection() {
    const db = await dbPromise;
    return db.collection<toDo>('todos');
}

async function getCategoryCollection() {
    const db = await dbPromise;
    return db.collection<category>('categories');
}

export async function getUserToDos(userId: string, complete: boolean, categoryId?: string) {
    const collection = await getCollection();
    const filter: any = {userId};

    if(complete !== undefined) {
        filter.complete = complete;
    }

    if (categoryId) {
        if (!ObjectId.isValid(categoryId)){
            return [];
        }
        filter.categoryId = new ObjectId(categoryId);
    }
    return collection
        .find(filter)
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
    const catCollection = await getCategoryCollection();
    const db = await dbPromise;
    const curr_date = new Date();

    if (categoryId) {
        const category = await catCollection.findOne({
            _id: new ObjectId(categoryId),
            userId
        });

        if (!category) {
            throw new Error('Invalid category.');
        }
    }

    const to_do: toDo = {
        userId,
        title,
        complete: false,
        createdAt: curr_date,
        updatedAt: curr_date,
        categoryId: categoryId ? new ObjectId(categoryId) : null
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

export async function updateToDo(userId: string, id: string, title: string, complete: boolean, categoryId?: string | null) {
    if (!ObjectId.isValid(id)){
        return false;
    }

    // const db = await dbPromise;
    const collection = await getCollection();
    const catCollection = await getCategoryCollection();
    const changes: any = {
        title,
        complete,
        updatedAt: new Date()
    };

    if (categoryId !== undefined) {
        if (categoryId !== null) {
            if (!ObjectId.isValid(categoryId)){
                return false;
            }

            const cat = await catCollection.findOne({
                _id: new ObjectId(categoryId),
                userId
            });

            if (!cat) {
                return false;
            }
            
            changes.categoryId = categoryId ? new ObjectId(categoryId): null;
        }

        const result = collection.updateOne({
            _id: new ObjectId(id),
            userId
        },
        {
            $set: changes
        });

            return (await result).matchedCount === 1;
    }
    return 0;
}