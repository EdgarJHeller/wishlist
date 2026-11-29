import Link from "next/link";

export default function Footer() {
    return (
        <footer className="site-footer">
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
            <a
                href="https://github.com/EdgarJHeller/wishlist"
                target="_blank"
                rel="noopener noreferrer"
            >
                GitHub
            </a>
        </footer>
    );
}