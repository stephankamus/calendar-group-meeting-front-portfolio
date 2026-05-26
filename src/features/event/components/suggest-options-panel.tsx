import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { DateOptionsEditor, getSuggestedDateRange } from "@/components/date-options-editor";
import { Button } from "@/components/ui/button";
import { updateEvent } from "@/lib/api/events";
import { toIsoFromLocalInput } from "@/lib/format";
import type { DateRangeOptionInput } from "@/lib/types";

type SuggestOptionsPanelProps = {
  eventToken: string;
  onSuggestedOptionsSaved: () => Promise<void>;
};

export function SuggestOptionsPanel({ eventToken, onSuggestedOptionsSaved }: SuggestOptionsPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [options, setOptions] = useState<DateRangeOptionInput[]>([getSuggestedDateRange(1)]);
  const [formError, setFormError] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const updateEventMutation = useMutation({
    mutationFn: (payload: DateRangeOptionInput[]) =>
      updateEvent(eventToken, {
        newOptions: payload
          .map((option) => ({
            startDateTime: toIsoFromLocalInput(option.startDateTime),
            endDateTime: toIsoFromLocalInput(option.endDateTime),
          }))
          .sort(
            (first, second) =>
              first.startDateTime.localeCompare(second.startDateTime) ||
              first.endDateTime.localeCompare(second.endDateTime),
          ),
      }),
    onSuccess: async () => {
      setFormMessage("Novas opções adicionadas ao evento.");
      setFormError("");
      setOptions([getSuggestedDateRange(1)]);
      await onSuggestedOptionsSaved();
    },
  });

  async function handleSuggestOptions() {
    setFormError("");
    setFormMessage("");

    const hasIncompleteOption = options.some(
      (option) => !option.startDateTime.trim() || !option.endDateTime.trim(),
    );

    const hasInvalidRange = options.some((option) => {
      if (!option.startDateTime || !option.endDateTime) {
        return false;
      }

      return new Date(option.endDateTime).getTime() <= new Date(option.startDateTime).getTime();
    });

    if (options.length === 0) {
      setFormError("Adicione pelo menos uma data para sugerir.");
      return;
    }

    if (hasIncompleteOption) {
      setFormError("Preencha inicio e fim em todas as opções.");
      return;
    }

    if (hasInvalidRange) {
      setFormError("O fim do periodo deve ser depois do inicio.");
      return;
    }

    try {
      await updateEventMutation.mutateAsync(options);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Nao foi possivel sugerir novas opções.");
    }
  }

  return (
    <div className="space-y-3 rounded-2xl border border-white/75 bg-white/45 p-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-stone-900">Novas datas para o evento</h2>
          <p className="text-sm text-stone-600">Sugira outras opções de datas ou horários.</p>
        </div>
        <Button variant="secondary" onClick={() => setIsExpanded((current) => !current)}>
          {isExpanded ? "Ocultar sugestao" : "Sugerir novas opções"}
        </Button>
      </div>

      {isExpanded ? (
        <div className="space-y-4 rounded-2xl border border-dashed border-orange-200 bg-orange-50/60 p-3">
          <DateOptionsEditor
            options={options}
            onChangeOptions={setOptions}
            title="Datas sugeridas por você"
            hint="Estas opções entram no evento e ficam disponiveis para todos votarem."
            minOptions={1}
            disabled={updateEventMutation.isPending}
          />

          {formError ? <p className="text-sm text-red-600">{formError}</p> : null}
          {formMessage ? <p className="text-sm text-emerald-700">{formMessage}</p> : null}

          <Button
            className="w-full"
            size="lg"
            onClick={handleSuggestOptions}
            disabled={updateEventMutation.isPending}
          >
            {updateEventMutation.isPending ? "Salvando novas opções..." : "Salvar novas opções"}
          </Button>
        </div>
      ) : null}
    </div>
  );
}