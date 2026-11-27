"use client";

import { useState } from "react";

export default function CopyLink({
                                     label,
                                     url,
                                     note,
                                 }: {
    label: string;
    url: string;
    note?: string;
}) {
    const [copied, setCopied] = useState(false);

    async function copy() {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // fallback if the clipboard is blocked
            window.prompt("Link kopieren:", url);
        }
    }

    return (
        <div className="hint">
            <b>{label}</b>
            <button type="button" className="copy" onClick={copy} title="Zum Kopieren klicken">
                <span>{url}</span>
                <span className="copy-state">{copied ? "Kopiert ✓" : "Kopieren"}</span>
            </button>
            {note && <small>{note}</small>}
        </div>
    );
}