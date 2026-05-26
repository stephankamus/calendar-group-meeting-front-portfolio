"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DateOptionsEditor, getSuggestedDateRange } from "@/components/date-options-editor";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { createEvent } from "@/lib/api/events";
import { toIsoFromLocalInput } from "@/lib/format";
import type { DateRangeOptionInput } from "@/lib/types";

export function CreateEventForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [options, setOptions] = useState<DateRangeOptionInput[]>([
    getSuggestedDateRange(1),
    getSuggestedDateRange(2),
  ]);
  const [formError, setFormError] = useState("");

  const createEventMutation = useMutation({
    mutationFn: createEvent,
    onSuccess: ({ eventToken }) => {
      router.push(`/event/${eventToken}`);
    },
  });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    const hasIncompleteOption = options.some(
      (option) => !option.startDateTime.trim() || !option.endDateTime.trim(),
    );

    const hasInvalidRange = options.some((option) => {
      if (!option.startDateTime || !option.endDateTime) {
        return false;
      }

      return new Date(option.endDateTime).getTime() <= new Date(option.startDateTime).getTime();
    });

    if (!trimmedName) {
      setFormError("Informe o nome do evento.");
      return;
    }

    if (trimmedDescription.length > 500) {
      setFormError("A descricao deve ter no maximo 500 caracteres.");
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
      await createEventMutation.mutateAsync({
        name: trimmedName,
        description: trimmedDescription || undefined,
        options: options
          .map((option) => ({
            startDateTime: toIsoFromLocalInput(option.startDateTime),
            endDateTime: toIsoFromLocalInput(option.endDateTime),
          }))
          .sort(
            (first, second) =>
              first.startDateTime.localeCompare(second.startDateTime) ||
              first.endDateTime.localeCompare(second.endDateTime),
          ),
      });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : "Nao foi possivel criar o evento.");
    }
  }

  return (
    <Card className="space-y-5">
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          label="Nome do evento"
          name="event-name"
          placeholder="Ex: Churrasco da equipe"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <label className="flex w-full flex-col gap-2" htmlFor="event-description">
          <span className="text-sm font-semibold text-stone-700">Descricao do evento</span>
          <textarea
            id="event-description"
            name="event-description"
            placeholder="Conte o contexto do encontro para o grupo."
            value={description}
            maxLength={500}
            rows={4}
            onChange={(event) => setDescription(event.target.value)}
            className="rounded-[1.15rem] border border-white/75 bg-white/88 px-4 py-3 text-base text-stone-950 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
          />
          <span className="text-right text-xs text-stone-500">{description.length}/500</span>
        </label>

        <DateOptionsEditor options={options} onChangeOptions={setOptions} minOptions={1} />

        {formError ? <p className="text-sm text-red-600">{formError}</p> : null}

        <Button className="w-full" size="lg" type="submit" disabled={createEventMutation.isPending}>
          {createEventMutation.isPending ? "Criando link..." : "Criar evento"}
        </Button>
      </form>
    </Card>
  );
}