import {redis} from "@/lib/redis";
import type {List} from "@/lib/types";

const TTL_SECONDS = 60 * 60 * 24 * 90; // lists expire after 90 days without changes
const redisKey = (id: string) => `list:${id}`;

export const getList = (id: string) => redis.get<List>(redisKey(id));

export const saveList = (id: string, list: List) =>
    redis.set(redisKey(id), list, {ex: TTL_SECONDS});

/** Returns the list only if the edit key matches. */
export async function getOwnedList(id: string, editKey: string) {
    const list = await getList(id);
    return list && list.editKey === editKey ? list : null;
}