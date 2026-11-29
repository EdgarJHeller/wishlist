"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { randomBytes, randomUUID } from "crypto";
import { redis } from "@/lib/redis";
import type { List } from "@/lib/types";

const code = (bytes: number) => randomBytes(bytes).toString("base64url");
const TTL = 60 * 60 * 24 * 90; // 90 days in seconds

export async function createList(formData: FormData) {
    const title = String(formData.get("title") || "").trim() || "Meine Wunschliste";
    const theme = formData.get("theme") === "christmas" ? "christmas" : "birthday";
    const id = code(5);
    const editKey = code(12);
    const list: List = { title, theme, editKey, items: [] };
    await redis.set(`list:${id}`, list, { ex: TTL });
    redirect(`/${id}?key=${editKey}`);
}

export async function openList(formData: FormData) {
    const id = String(formData.get("code") || "").trim();
    if (id) redirect(`/${id}`);
}

export async function addItem(id: string, key: string, formData: FormData) {
    const list = await redis.get<List>(`list:${id}`);
    const text = String(formData.get("text") || "").trim();
    if (!list || list.editKey !== key || !text) return;
    list.items.push({ id: randomUUID(), text, bought: false });
    await redis.set(`list:${id}`, list, { ex: TTL });
    revalidatePath(`/${id}`);
}

export async function deleteItem(id: string, key: string, itemId: string) {
    const list = await redis.get<List>(`list:${id}`);
    if (!list || list.editKey !== key) return;
    list.items = list.items.filter((i) => i.id !== itemId);
    await redis.set(`list:${id}`, list, { ex: TTL });
    revalidatePath(`/${id}`);
}

export async function toggleBought(id: string, itemId: string) {
    const list = await redis.get<List>(`list:${id}`);
    if (!list) return;
    const item = list.items.find((i) => i.id === itemId);
    if (item) item.bought = !item.bought;
    await redis.set(`list:${id}`, list, { ex: TTL });
    revalidatePath(`/${id}`);
}

export async function updateTitle(id: string, key: string, formData: FormData) {
    const list = await redis.get<List>(`list:${id}`);
    const title = String(formData.get("title") || "").trim().slice(0, 100);
    if (!list || list.editKey !== key || !title) return;
    list.title = title;
    await redis.set(`list:${id}`, list, { ex: TTL });
    revalidatePath(`/${id}`);
}