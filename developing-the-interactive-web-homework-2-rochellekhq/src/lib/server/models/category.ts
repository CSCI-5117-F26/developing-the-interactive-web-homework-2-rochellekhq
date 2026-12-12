import type { ObjectId } from "mongodb";

export interface category {
    _id?: ObjectId;
    userId: string;
    name: string;
    createdAt: Date;
}