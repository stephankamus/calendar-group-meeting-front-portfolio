import { DateOptionCard } from "@/components/date-option-card";
import { Button } from "@/components/ui/button";
import type { EventOption } from "@/lib/types";

type AvailabilityStepProps = {
  attendeeName: string;
  options: EventOption[];
  selectedOptionIds: string[];
  isSubmitting: boolean;
  submitError: string;
  submitMessage: string;
  hasExistingResponse: boolean;
  onToggleOption: (optionId: string) => void;
  onSubmit: () => void;
};

export function AvailabilityStep({
  attendeeName,
  options,
  selectedOptionIds,
  isSubmitting,
  submitError,
  submitMessage,
  hasExistingResponse,
  onToggleOption,
  onSubmit,
}: AvailabilityStepProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-stone-950">Olá, {attendeeName}</h2>
        <p className="text-sm text-stone-600">Toque nas datas em que você pode participar.</p>
      </div>

      <div className="space-y-3">
        {options.map((option) => (
          <DateOptionCard
            key={option.id}
            startDateTime={option.startDateTime}
            endDateTime={option.endDateTime}
            selected={selectedOptionIds.includes(option.id)}
            onClick={() => onToggleOption(option.id)}
          />
        ))}
      </div>

      {submitError ? <p className="text-sm text-red-600">{submitError}</p> : null}
      {submitMessage ? <p className="text-sm text-emerald-700">{submitMessage}</p> : null}

      <Button className="w-full" size="lg" disabled={isSubmitting} onClick={onSubmit}>
        {isSubmitting
          ? "Salvando..."
          : hasExistingResponse
            ? "Atualizar disponibilidade"
            : "Enviar disponibilidade"}
      </Button>
    </div>
  );
}