import {notFound} from "next/navigation";
import {headers} from "next/headers";
import {redis} from "@/lib/redis";
import type {List} from "@/lib/types";
import {addItem, deleteItem, toggleBought} from "@/app/actions";

export default async function ListPage({
                                           params,
                                           searchParams,
                                       }: {
    params: Promise<{ code: string }>;
    searchParams: Promise<{ key?: string }>;
}) {
    const {code} = await params;
    const {key} = await searchParams;

    const list = await redis.get<List>(`list:${code}`);
    if (!list) notFound();
    const isOwner = key === list.editKey;

    const h = await headers();
    const origin = `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host")}`;

    return (
        <div className={`page ${list.theme}`}>
            <main>
                <h1>{list.theme === "christmas" ? "🎄" : "🎂"} {list.title}</h1>

                <ul className="items">
                    {list.items.map((item) => (
                        <li key={item.id}>
                            <form action={toggleBought.bind(null, code, item.id)}>
                                <button className="icon-btn" aria-label="Toggle bought">
                                    {item.bought ? "☑" : "☐"}
                                </button>
                            </form>
                            <span className={item.bought ? "done" : ""}>{item.text}</span>
                            {isOwner && (
                                <form action={deleteItem.bind(null, code, key!, item.id)}>
                                    <button className="icon-btn" aria-label="Delete">🗑</button>
                                </form>
                            )}
                        </li>
                    ))}
                </ul>

                {isOwner && (
                    <>
                        <form action={addItem.bind(null, code, key!)} className="row">
                            <input name="text" placeholder="Add a wish… 🎁" required/>
                            <button className="primary">Add</button>
                        </form>

                        <p className="hint">
                            <b>Share with friends:</b><br/>
                            {origin}/l/{code}
                        </p>
                        <p className="hint">
                            <b>Your private edit link (keep it secret!):</b><br/>
                            {origin}/l/{code}?key={key}
                        </p>
                    </>
                )}
            </main>
        </div>
    );
}