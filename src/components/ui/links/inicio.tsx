import Link from "next/link";

export default function InicioLink() {

    return (
        <Link
            href="/"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-800 shadow-sm transition hover:bg-orange-100"
            aria-label="Voltar para o início"
            title="Início"
        >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-orange-800" aria-hidden="true">
            <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
            <path d="M9 21V12h6v9" />
            </svg>
        </Link>
    )
}