import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toLocalInputValue } from "@/lib/format";
import type { DateRangeOptionInput } from "@/lib/types";

type DateOptionsEditorProps = {
  options: DateRangeOptionInput[];
  onChangeOptions: (nextOptions: DateRangeOptionInput[]) => void;
  title?: string;
  hint?: string;
  addButtonLabel?: string;
  minOptions?: number;
  disabled?: boolean;
};

export function getSuggestedDateRange(daysAhead: number): DateRangeOptionInput {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() + daysAhead);
  startDate.setHours(19, 0, 0, 0);

  const endDate = new Date(startDate);
  endDate.setHours(endDate.getHours() + 3);

  return {
    startDateTime: toLocalInputValue(startDate),
    endDateTime: toLocalInputValue(endDate),
  };
}

export function DateOptionsEditor({
  options,
  onChangeOptions,
  title = "Datas sugeridas",
  hint = "Cada periodo vira um voto no evento.",
  addButtonLabel = "Adicionar data",
  minOptions = 1,
  disabled = false,
}: DateOptionsEditorProps) {
  function updateOptionStart(index: number, value: string) {
    onChangeOptions(
      options.map((item, itemIndex) => {
        if (itemIndex === index) {
          const startDate = new Date(value);
          const endDate = new Date(startDate);
          endDate.setHours(endDate.getHours() + 3);
          return {
            ...item,
            startDateTime: value,
            endDateTime: toLocalInputValue(endDate),
          };
        }
        return item;
      }),
    );
  }

  function updateOptionEnd(index: number, value: string) {
    onChangeOptions(
      options.map((item, itemIndex) =>
        itemIndex === index ? { ...item, endDateTime: value } : item,
      ),
    );
  }

  function addOption() {
    onChangeOptions([...options, getSuggestedDateRange(options.length + 1)]);
  }

  function removeOption(index: number) {
    onChangeOptions(options.filter((_, itemIndex) => itemIndex !== index));
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-stone-800">{title}</h2>
          <p className="text-sm text-stone-500">{hint}</p>
        </div>
        <Button variant="secondary" onClick={addOption} type="button" disabled={disabled}>
          {addButtonLabel}
        </Button>
      </div>

      <div className="space-y-3">
        {options.map((option, index) => (
          <div
            key={index}
            className="rounded-2xl border border-white/75 bg-white/45 p-3"
          >
            <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
              <Input
                className="flex-1"
                label={`Inicio da opção ${index + 1}`}
                name={`date-option-start-${index}`}
                type="datetime-local"
                value={option.startDateTime}
                onChange={(event) => updateOptionStart(index, event.target.value)}
                disabled={disabled}
              />
              <Input
                className="flex-1"
                label={`Fim da opção ${index + 1}`}
                name={`date-option-end-${index}`}
                type="datetime-local"
                value={option.endDateTime}
                onChange={(event) => updateOptionEnd(index, event.target.value)}
                disabled={disabled}
              />
              <Button
                aria-label={`Remover opção ${index + 1}`}
                variant="ghost"
                type="button"
                className="h-12 w-full rounded-[1.15rem] border border-white/75 bg-white/70 px-0 text-lg text-stone-500 sm:mb-1 sm:w-12"
                disabled={disabled || options.length <= minOptions}
                onClick={() => removeOption(index)}
              >
                x
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}