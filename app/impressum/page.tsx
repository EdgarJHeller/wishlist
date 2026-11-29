import Link from "next/link";
import Footer from "@/app/Footer";
import {legal} from "@/lib/legal";

export const metadata = {title: "Impressum – Wunschliste"};

export default function Impressum() {
    return (
        <div className="page">
            <main className="legal">
                <h1>Impressum</h1>

                <h2>Angaben gemäß § 5 DDG</h2>
                <p>
                    {legal.name}<br/>
                    {legal.street}<br/>
                    {legal.city}
                </p>

                <h2>Kontakt</h2>
                <p>E-Mail: {legal.email}</p>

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