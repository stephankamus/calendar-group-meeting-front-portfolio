import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/loader";
import { ProgressBar } from "@/components/ui/progress-bar";
import { formatDateOption } from "@/lib/format";
import type { EventOption, EventResult } from "@/lib/types";

type ResultsPanelProps = {
  options: EventOption[];
  results: EventResult[];
  isLoading: boolean;
  isError: boolean;
  deletingOptionId?: string | null;
  onDeleteOption?: (optionId: string) => void;
};

export function ResultsPanel({
  options,
  results,
  isLoading,
  isError,
  deletingOptionId = null,
  onDeleteOption,
}: ResultsPanelProps) {
  const mergedResults = options
    .map((option) => {
      const result = results.find((item) => item.optionId === option.id);

      return {
        optionId: option.id,
        startDateTime: option.startDateTime,
        endDateTime: option.endDateTime,
        votes: result?.votes ?? 0,
        voterNames: result?.voterNames ?? [],
      };
    })
    .sort(
      (first, second) =>
        second.votes - first.votes || first.startDateTime.localeCompare(second.startDateTime),
    );

  const topVotes = mergedResults[0]?.votes ?? 0;

  return (
    <Card className="space-y-4">
      <div className="space-y-1">
        <h2 className="font-display text-2xl font-semibold text-stone-950">Resultado parcial</h2>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
      ) : null}

      {!isLoading && isError ? (
        <p className="text-sm text-red-600">Nao foi possivel carregar os resultados agora.</p>
      ) : null}

      {!isLoading && !isError && mergedResults.length === 0 ? (
        <p className="text-sm text-stone-600">Nenhuma data cadastrada para este evento.</p>
      ) : null}

      {!isLoading && !isError ? (
        <div className="space-y-3">
          {mergedResults.map((item) => {
            const formatted = formatDateOption(item.startDateTime, item.endDateTime);
            const highlighted = topVotes > 0 && item.votes === topVotes;

            return (
              <div
                key={item.optionId}
                className="rounded-[1.4rem] border border-white/70 bg-white/80 p-4 shadow-sm"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
                      {formatted.weekday}
                    </p>
                    <p className="text-base font-semibold text-stone-950">{formatted.dateLabel}</p>
                    <p className="text-sm text-stone-600">{formatted.timeLabel}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-semibold text-stone-950">{item.votes}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-stone-500">votos</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <ProgressBar value={item.votes} max={topVotes} highlighted={highlighted} />
                  {highlighted ? <p className="text-sm font-medium text-emerald-700">Melhor opção até agora</p> : null}
                </div>

                <div className="mt-4 space-y-3 rounded-2xl bg-stone-50/80 p-3">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
                        Quem votou nesta opção
                      </p>
                      <p className="mt-1 text-sm text-stone-600">
                        {item.voterNames.length > 0
                          // ? `${item.voterNames.length} pessoa(s) marcaram esta data.`
                          ? ''
                          : "Nenhum voto registrado por enquanto."}
                      </p>
                    </div>

                    {item.votes === 0 && onDeleteOption ? (
                      <Button
                        variant="ghost"
                        className="justify-center rounded-xl border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                        disabled={deletingOptionId === item.optionId}
                        onClick={() => onDeleteOption(item.optionId)}
                      >
                        {deletingOptionId === item.optionId ? "Excluindo..." : "Excluir opção"}
                      </Button>
                    ) : null}
                  </div>

                  {item.voterNames.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {item.voterNames.map((name) => (
                        <span
                          key={`${item.optionId}-${name}`}
                          className="inline-flex items-center rounded-full bg-white px-3 py-1 text-sm font-medium text-stone-700 shadow-sm"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </Card>
  );
}