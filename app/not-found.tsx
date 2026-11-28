import Link from "next/link";
import Footer from "@/app/Footer";

export default function NotFound() {
    return (
        <div className="page">
            <main>
                <h1>Liste nicht gefunden 🤷</h1>
                <p className="intro">
                    Diesen Code gibt es nicht. Prüfe, ob der Link vollständig kopiert wurde.
                </p>
                <Link href="/">Zur Startseite</Link>

                <Footer/>
            </main>
        </div>
    );
}