import { CreateEventForm } from "@/features/create/create-event-form";

export default function CreatePage() {
  return (
    <main className="px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-xl flex-col gap-6">
        <div className="space-y-3 pt-4">
          <span className="inline-flex rounded-full border border-white/70 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-stone-500 shadow-sm backdrop-blur">
            Novo evento
          </span>
          <div className="space-y-2">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-stone-950">
              Monte a enquete e gere o link.
            </h1>
            <p className="text-sm leading-6 text-stone-600">
              De nome ao evento, ajuste as datas e compartilhe com o grupo.
            </p>
          </div>
        </div>
        <CreateEventForm />
      </div>
    </main>
  );
}