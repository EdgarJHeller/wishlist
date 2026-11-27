import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { redis } from "@/lib/redis";
import type { List } from "@/lib/types";
import { addItem, deleteItem, toggleBought } from "@/app/actions";

export default async function ListPage({
                                           params,
                                           searchParams,
                                       }: {
    params: Promise<{ code: string }>;
    searchParams: Promise<{ key?: string }>;
}) {
    const { code } = await params;
    const { key } = await searchParams;

    const list = await redis.get<List>(`list:${code}`);
    if (!list) notFound();
    const isOwner = key === list.editKey;

    const h = await headers();
    const origin = `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;

    return (
        <div className={list.theme} style={{ minHeight: "100vh", padding: 16 }}>
            <main style={{ maxWidth: 480, margin: "0 auto" }}>
                <h1>{list.theme === "christmas" ? "🎄" : "🎂"} {list.title}</h1>

                <ul style={{ listStyle: "none", padding: 0 }}>
                    {list.items.map((item) => (
                        <li key={item.id} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                            <form action={toggleBought.bind(null, code, item.id)}>
                                <button>{item.bought ? "☑" : "☐"}</button>
                            </form>
                            <span style={{ flex: 1, textDecoration: item.bought ? "line-through" : "none" }}>
                {item.text}
              </span>
                            {isOwner && (
                                <form action={deleteItem.bind(null, code, key!, item.id)}>
                                    <button>🗑</button>
                                </form>
                            )}
                        </li>
                    ))}
                </ul>

                {isOwner && (
                    <>
                        <form action={addItem.bind(null, code, key!)}>
                            <input name="text" placeholder="Add a wish…" required />
                            <button>Add</button>
                        </form>

                        <p style={{ marginTop: 24 }}>
                            <b>Share with friends:</b><br />
                            {origin}/l/{code} (code: {code})
                        </p>
                        <p>
                            <b>Your private edit link (keep it secret!):</b><br />
                            {origin}/l/{code}?key={key}
                        </p>
                    </>
                )}
            </main>
        </div>
    );
}