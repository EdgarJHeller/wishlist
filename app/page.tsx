import {createList, openList} from "./actions";
import Footer from "@/app/Footer";

export default function Home() {
    return (
        <div className="page">
            <main>
                <h1>Wunschlisten 🎁</h1>
                <p className="intro">
                    Erstelle eine Wunschliste und teile den Link mit Freunden und Familie.
                    Wer etwas schenkt, hakt es ab. So schenkt niemand doppelt.
                </p>

                <form action={createList} className="stack">
                    <input name="title" placeholder="Titel, z. B. Geburtstag 2027 (optional)"/>
                    <div className="row">
                        <label><input type="radio" name="theme" value="birthday" defaultChecked/> 🎂 Geburtstag</label>
                        <label><input type="radio" name="theme" value="christmas"/> 🎄 Weihnachten</label>
                    </div>
                    <button className="primary">Wunschliste erstellen</button>
                </form>

                <ol className="steps">
                    <li>Wunschliste erstellen und Wünsche eintragen.</li>
                    <li>Den Teilen-Link an Freunde schicken.</li>
                    <li>Freunde haken ab, was sie schenken wollen.</li>
                </ol>

                <hr/>

                <form action={openList} className="row">
                    <input name="code" placeholder="Du hast einen Code?"/>
                    <button>Öffnen</button>
                </form>

                <Footer/>
            </main>
        </div>
    );
}