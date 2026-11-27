import Link from "next/link";

export default function NotFound() {
    return (
        <div className="page">
            <main>
                <h1>Liste nicht gefunden 🤷</h1>
                <p className="intro">
                    Diesen Code gibt es nicht. Prüfe, ob der Link vollständig kopiert wurde.
                </p>
                <Link href="/">Zur Startseite</Link>
            </main>
        </div>
    );
}