import Link from "next/link";
import Footer from "@/app/Footer";
import {legal} from "@/lib/legal";

export const metadata = {title: "Datenschutz – Wunschliste"};

export default function Datenschutz() {
    return (
        <div className="page">
            <main className="legal">
                <h1>Datenschutzerklärung</h1>

                <h2>1. Verantwortlicher</h2>
                <p>
                    {legal.name}, {legal.street}, {legal.city}<br />
                    E-Mail: {legal.email}
                </p>

                <h2>2. Worum es geht</h2>
                <p>
                    Mit dieser Seite kannst du Wunschlisten erstellen und per Link teilen.
                    Es gibt keine Benutzerkonten, keine Cookies und kein Tracking.
                </p>

                <h2>3. Gespeicherte Inhalte</h2>
                <p>
                    Gespeichert werden der Titel der Liste, die eingetragenen Wünsche, ob
                    ein Wunsch als gekauft markiert ist, sowie zufällig erzeugte Codes für
                    den Teilen-Link und den privaten Bearbeiten-Link. Wer den Teilen-Link
                    kennt, kann die Liste sehen. Bearbeiten kann sie nur, wer den privaten
                    Link kennt.
                </p>
                <p>
                    Bitte trage keine sensiblen personenbezogenen Daten ein (zum Beispiel
                    Gesundheitsdaten) und keine vollständigen Namen oder Adressen anderer
                    Personen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes
                    Interesse am Betrieb des Dienstes). Eine Liste wird automatisch gelöscht,
                    wenn sie 90 Tage (etwa 3 Monate) nicht geändert wurde. Jede Änderung, zum
                    Beispiel ein neuer Wunsch oder ein Haken, verlängert die Frist erneut.
                    Auf Anfrage löschen wir eine Liste auch früher.
                </p>

                <h2>4. Hosting und Server-Logfiles</h2>
                <p>
                    Diese Seite wird bei Vercel Inc. (USA) gehostet. Beim Aufruf werden
                    technisch notwendige Daten verarbeitet, unter anderem deine
                    IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite und Angaben zu
                    deinem Browser. Zweck ist der sichere und stabile Betrieb;
                    Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Vercel kann Daten in
                    den USA verarbeiten. Die Übermittlung stützt sich auf die von Vercel
                    bereitgestellten Garantien (zum Beispiel EU-Standardvertragsklauseln
                    oder das EU-US Data Privacy Framework).
                </p>

                <h2>5. Datenbank</h2>
                <p>
                    Die Listen werden bei Upstash Inc. gespeichert. Das Rechenzentrum
                    befindet sich in Belgien (EU). Auch hier stützt sich eine mögliche
                    Übermittlung in die USA auf die vom Anbieter bereitgestellten
                    Garantien.
                </p>

                <h2>6. Deine Rechte</h2>
                <p>
                    Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung
                    der Verarbeitung, Datenübertragbarkeit und Widerspruch. Schreib dazu
                    eine E-Mail an die oben genannte Adresse und nenne den Link der Liste.
                    Außerdem kannst du dich bei einer Datenschutzaufsichtsbehörde
                    beschweren, zum Beispiel beim Hamburgischen Beauftragten für
                    Datenschutz und Informationsfreiheit.
                </p>

                <p><Link href="/">← Zur Startseite</Link></p>
                <Footer/>
            </main>
        </div>
    );
}