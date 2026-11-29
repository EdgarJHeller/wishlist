import {notFound} from "next/navigation";
import {headers} from "next/headers";
import {redis} from "@/lib/redis";
import type {List} from "@/lib/types";
import {addItem, deleteItem, toggleBought, updateTitle} from "@/app/actions";
import CopyLink from "@/app/CopyLink";
import Link from "next/link";
import Footer from "@/app/Footer";
import EditableTitle from "@/app/EditableTitle";

function TrashIcon() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M3 6h18"/>
            <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            <path d="M10 11v6M14 11v6"/>
        </svg>
    );
}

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
                {isOwner ? (
                    <EditableTitle
                        key={list.title}
                        emoji={list.theme === "christmas" ? "🎄" : "🎂"}
                        title={list.title}
                        action={updateTitle.bind(null, code, key!)}
                    />
                ) : (
                    <h1>{list.theme === "christmas" ? "🎄" : "🎂"} {list.title}</h1>
                )}
                {isOwner && (
                    <p className="intro">
                        Du siehst nicht, was schon geschenkt wurde. Das bleibt eine Überraschung. 🎁
                    </p>
                )}

                {!isOwner && (
                    <p className="intro">
                        Hak einen Wunsch ab, wenn du ihn schenken möchtest. So sehen alle anderen,
                        dass er schon vergeben ist.
                    </p>
                )}

                {list.items.length === 0 && (
                    <p className="empty">
                        {isOwner ? "Noch keine Wünsche. Trag unten den ersten ein." : "Hier ist noch nichts eingetragen."}
                    </p>
                )}

                <ul className="items">
                    {list.items.map((item) => (
                        <li key={item.id}>
                            {!isOwner && (
                                <form action={toggleBought.bind(null, code, item.id)}>
                                    <button className="icon-btn" aria-label="Als gekauft markieren"
                                            title="Als gekauft markieren">
                                        {item.bought ? "☑" : "☐"}
                                    </button>
                                </form>
                            )}
                            <span className={!isOwner && item.bought ? "done" : ""}>{item.text}</span>
                            {isOwner && (
                                <form action={deleteItem.bind(null, code, key!, item.id)}>
                                    <button className="icon-btn danger" aria-label="Löschen" title="Löschen">
                                        <TrashIcon/>
                                    </button>
                                </form>
                            )}
                        </li>
                    ))}
                </ul>

                {isOwner && (
                    <>
                        <form action={addItem.bind(null, code, key!)} className="row">
                            <input name="text" placeholder="Neuen Wunsch hinzufügen… 🎁" required/>
                            <button className="primary">Hinzufügen</button>
                        </form>

                        <section className="share">
                            <h2>Teilen &amp; speichern</h2>
                            <CopyLink
                                label="Zum Teilen mit Freunden:"
                                url={`${origin}/${code}`}
                            />
                            <CopyLink
                                label="Dein privater Bearbeiten-Link (nicht weitergeben!):"
                                url={`${origin}/${code}?key=${key}`}
                                note="Nur mit diesem Link kannst du Wünsche hinzufügen oder löschen. Speichere ihn dir, zum Beispiel als Lesezeichen."
                            />
                            <p className="share-note">
                                Die Liste wird nach 3 Monaten ohne Änderung automatisch gelöscht.
                            </p>
                        </section>
                    </>
                )}
                {!isOwner && (
                    <footer className="cta">
                        <p>Du möchtest dir auch etwas wünschen?</p>
                        <Link href="/">Erstelle deine eigene Wunschliste!</Link>
                    </footer>
                )}
            </main>

            <Footer/>
        </div>
    );
}