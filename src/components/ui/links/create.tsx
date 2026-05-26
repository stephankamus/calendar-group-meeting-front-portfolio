import Link from "next/link";

export default function CreateLink() {

    return (
        <Link
            href="/create"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-800 shadow-sm transition hover:bg-orange-100"
            aria-label="Criar novo evento"
            title="Criar novo evento"
        >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 text-orange-800" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
            </svg>
        </Link>
    )
}