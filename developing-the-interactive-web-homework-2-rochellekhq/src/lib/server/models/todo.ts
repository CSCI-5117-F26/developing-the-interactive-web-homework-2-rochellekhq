import type { ObjectId } from "mongodb";

export interface toDo {
    _id?: ObjectId;
    userId: string;
    title: string;
    complete: boolean;
    createdAt: Date;
    updatedAt: Date;
    categoryId?: ObjectId | null;
}