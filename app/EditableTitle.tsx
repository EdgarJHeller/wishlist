"use client";

import { useRef, useState } from "react";

export default function EditableTitle({
                                          emoji,
                                          title,
                                          action,
                                      }: {
    emoji: string;
    title: string;
    action: (formData: FormData) => void | Promise<void>;
}) {
    const [editing, setEditing] = useState(false);
    const [current, setCurrent] = useState(title);
    const cancelled = useRef(false);

    async function save(formData: FormData) {
        const next = String(formData.get("title") || "").trim();
        setEditing(false);
        if (cancelled.current || !next || next === current) return;
        setCurrent(next);
        await action(formData);
    }

    if (!editing) {
        return (
            <h1>
                {emoji}{" "}
                <button
                    type="button"
                    className="title-btn"
                    title="Zum Bearbeiten klicken"
                    onClick={() => {
                        cancelled.current = false;
                        setEditing(true);
                    }}
                >
                    {current}
                </button>
                <span className="title-hint" aria-hidden="true"> ✏️</span>
            </h1>
        );
    }

    return (
        <h1>
            <form action={save} className="title-form">
                <span>{emoji}</span>
                <input
                    name="title"
                    className="title-input"
                    defaultValue={current}
                    maxLength={100}
                    required
                    autoFocus
                    onFocus={(e) => e.currentTarget.select()}
                    onBlur={(e) => e.currentTarget.form?.requestSubmit()}
                    onKeyDown={(e) => {
                        if (e.key === "Escape") {
                            cancelled.current = true;
                            setEditing(false);
                        }
                    }}
                />
            </form>
        </h1>
    );
}