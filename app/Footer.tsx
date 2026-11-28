import Link from "next/link";

export default function Footer() {
    return (
        <footer className="site-footer">
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
        </footer>
    );
}