import { ObjectId } from "mongodb";
import { dbPromise } from "../mongodb";
import type { category } from "../models/category";

async function getCollection() {
    const db = await dbPromise;
    return db.collection<category>('categories');
}

export async function getUserCategories(userId: string) {
    const collection = await getCollection();
    return collection
        .find({userId})
        .sort({name: 1})
        .toArray();
}

export async function getCategory(userId: string, categoryId: string) {
    if (!ObjectId.isValid(categoryId)) { 
        return null;
    }

    const db = await dbPromise;
    const collection = await getCollection();
    return collection.findOne({
        _id: new ObjectId(categoryId),
        userId
    });
}

export async function createToDo(userId: string, categoryName: string){
    const collection = await getCollection();
    const curr_date = new Date();
    const checkName = categoryName;
    if (!checkName){
        throw new Error('Name cannot be empty');
    }

    const existing = await collection.findOne({userId, name: checkName});
    if (existing) {
        throw new Error('Pre-existing category!');
    }


    const cat: category = {
        userId,
        name: categoryName,
        createdAt: curr_date,
    };
    return collection.insertOne(cat);
}


export async function deleteCategory(userId: string, categoryId: string) {
    if (!ObjectId.isValid(categoryId)) {
        return false;
    }

    const db = await dbPromise;
    const collection = await getCollection()

    const result = collection.deleteOne({
        _id: new ObjectId(categoryId),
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