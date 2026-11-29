"use server";

import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import {randomBytes, randomUUID} from "crypto";
import {getList, getOwnedList, saveList} from "@/lib/lists";
import type {List} from "@/lib/types";

const code = (bytes: number) => randomBytes(bytes).toString("base64url");

export async function createList(formData: FormData) {
    const title = String(formData.get("title") || "").trim() || "Meine Wunschliste";
    const theme = formData.get("theme") === "christmas" ? "christmas" : "birthday";
    const id = code(5);
    const editKey = code(12);
    const list: List = {title, theme, editKey, items: []};
    await saveList(id, list);
    redirect(`/${id}?key=${editKey}`);
}

export async function openList(formData: FormData) {
    const id = String(formData.get("code") || "").trim();
    if (id) redirect(`/${id}`);
}

export async function addItem(id: string, key: string, formData: FormData) {
    const list = await getOwnedList(id, key);
    const text = String(formData.get("text") || "").trim();
    if (!list || !text) return;
    list.items.push({id: randomUUID(), text, bought: false});
    await saveList(id, list);
    revalidatePath(`/${id}`);
}

export async function deleteItem(id: string, key: string, itemId: string) {
    const list = await getOwnedList(id, key);
    if (!list) return;
    list.items = list.items.filter((i) => i.id !== itemId);
    await saveList(id, list);
    revalidatePath(`/${id}`);
}

export async function toggleBought(id: string, itemId: string) {
    const list = await getList(id);
    if (!list) return;
    const item = list.items.find((i) => i.id === itemId);
    if (item) item.bought = !item.bought;
    await saveList(id, list);
    revalidatePath(`/${id}`);
}

export async function updateTitle(id: string, key: string, formData: FormData) {
    const list = await getOwnedList(id, key);
    const title = String(formData.get("title") || "").trim().slice(0, 100);
    if (!list || !title) return;
    list.title = title;
    await saveList(id, list);
    revalidatePath(`/${id}`);
}