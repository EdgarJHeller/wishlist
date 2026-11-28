import Link from "next/link";
import Footer from "@/app/Footer";

export const metadata = {title: "Impressum – Wunschliste"};

export default function Impressum() {
    return (
        <div className="page">
            <main className="legal">
                <h1>Impressum</h1>

                <h2>Angaben gemäß § 5 DDG</h2>
                <p>
                    Hauke Heller<br/>
                    Bogenstraße 13<br/>
                    20144 Hamburg
                </p>

                <h2>Kontakt</h2>
                <p>E-Mail: hello@hejh.me</p>

                <h2>Hinweis</h2>
                <p>
                    Privates Hobbyprojekt ohne kommerzielle Absicht. Es gibt keine Gewähr
                    für Verfügbarkeit oder Inhalte.
                </p>

                <p><Link href="/">← Zur Startseite</Link></p>
                <Footer/>
            </main>
        </div>
    );
}