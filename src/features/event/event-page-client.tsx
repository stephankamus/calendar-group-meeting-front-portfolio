"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageLoader } from "@/components/ui/loader";
import {
  createResponse,
  deleteEventOption,
  getEvent,
  getEventResults,
  getUserResponse,
  updateEventDescription,
  updateResponse,
} from "@/lib/api/events";
import { clearStoredResponse, loadStoredResponse, saveStoredResponse } from "@/lib/storage/response-draft";
import type { StoredResponse } from "@/lib/types";
import { AvailabilityStep } from "./components/availability-step";
import { NameStep } from "./components/name-step";
import { ResultsPanel } from "./components/results-panel";
import { ShareActions } from "./components/share-actions";
import { SuggestOptionsPanel } from "./components/suggest-options-panel";
import CreateLink from "@/components/ui/links/create";
import InicioLink from "@/components/ui/links/inicio";

type EventPageClientProps = {
  eventToken: string;
};

function getInitialStoredResponse(eventToken: string): StoredResponse | null {
  return loadStoredResponse(eventToken);
}

export function EventPageClient({ eventToken }: EventPageClientProps) {
  const queryClient = useQueryClient();
  const initialStoredResponse = getInitialStoredResponse(eventToken);
  const [attendeeName, setAttendeeName] = useState(initialStoredResponse?.attendeeName ?? "");
  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>(
    initialStoredResponse?.selectedOptionIds ?? [],
  );
  const [responseToken, setResponseToken] = useState<string | null>(
    initialStoredResponse?.responseToken ?? null,
  );
  const [isNameConfirmed, setIsNameConfirmed] = useState(Boolean(initialStoredResponse?.attendeeName));
  const [nameError, setNameError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");
  const [deletingOptionId, setDeletingOptionId] = useState<string | null>(null);
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [descriptionDraft, setDescriptionDraft] = useState("");
  const [descriptionError, setDescriptionError] = useState("");
  const [descriptionMessage, setDescriptionMessage] = useState("");

  const eventQuery = useQuery({
    queryKey: ["event", eventToken],
    queryFn: () => getEvent(eventToken),
  });

  const resultsQuery = useQuery({
    queryKey: ["event-results", eventToken],
    queryFn: () => getEventResults(eventToken),
  });

  const validOptionIds = new Set(eventQuery.data?.options.map((option) => option.id) ?? []);
  const sanitizedSelectedOptionIds = selectedOptionIds.filter((optionId) => validOptionIds.has(optionId));

  const userResponseMutation = useMutation({
    mutationFn: (name: string) => getUserResponse(eventToken, name),
  });

  const responseMutation = useMutation({
    mutationFn: async () => {
      const optionIds = [...sanitizedSelectedOptionIds];

      if (responseToken) {
        await updateResponse(responseToken, { selectedOptionIds: optionIds });
        return { responseToken };
      }

      return createResponse({
        eventToken,
        name: attendeeName,
        selectedOptionIds: optionIds,
      });
    },
    onSuccess: async ({ responseToken: nextResponseToken }) => {
      setResponseToken(nextResponseToken);
      saveStoredResponse(eventToken, {
        responseToken: nextResponseToken,
        attendeeName,
        selectedOptionIds: sanitizedSelectedOptionIds,
      });
      setSubmitMessage(responseToken ? "Disponibilidade atualizada." : "Disponibilidade enviada.");
      setSubmitError("");
      await queryClient.invalidateQueries({ queryKey: ["event-results", eventToken] });
    },
  });

  const deleteOptionMutation = useMutation({
    mutationFn: async (optionId: string) => {
      setDeletingOptionId(optionId);
      await deleteEventOption(eventToken, optionId);
      return optionId;
    },
    onSuccess: async (deletedOptionId) => {
      setSelectedOptionIds((current) => {
        const nextSelectedOptionIds = current.filter((optionId) => optionId !== deletedOptionId);

        if (responseToken && attendeeName) {
          saveStoredResponse(eventToken, {
            responseToken,
            attendeeName,
            selectedOptionIds: nextSelectedOptionIds,
          });
        }

        return nextSelectedOptionIds;
      });

      setSubmitError("");
      setSubmitMessage("opção removida do evento.");
      await refreshEventData();
    },
    onSettled: () => {
      setDeletingOptionId(null);
    },
  });

  const updateDescriptionMutation = useMutation({
    mutationFn: (description: string) => updateEventDescription(eventToken, { description }),
    onSuccess: async (_result, description) => {
      setDescriptionMessage("Descrição atualizada.");
      setDescriptionError("");
      setDescriptionDraft(description);
      setIsEditingDescription(false);
      await queryClient.invalidateQueries({ queryKey: ["event", eventToken] });
    },
  });

  function toggleOption(optionId: string) {
    setSubmitMessage("");
    setSelectedOptionIds((current) =>
      current.includes(optionId)
        ? current.filter((item) => item !== optionId)
        : [...current, optionId],
    );
  }

  async function handleConfirmName() {
    setNameError("");
    setSubmitMessage("");

    const trimmedName = attendeeName.trim();

    if (!trimmedName) {
      setNameError("Digite seu nome para continuar.");
      return;
    }

    try {
      const result = await userResponseMutation.mutateAsync(trimmedName);
      setAttendeeName(trimmedName);
      setSelectedOptionIds(result.selectedOptionIds);
      setResponseToken(result.responseToken);
      setIsNameConfirmed(true);

      if (result.exists && result.responseToken) {
        saveStoredResponse(eventToken, {
          responseToken: result.responseToken,
          attendeeName: trimmedName,
          selectedOptionIds: result.selectedOptionIds,
        });
        setSubmitMessage("Votos anteriores carregados. Ajuste o que precisar e salve novamente.");
      } else {
        clearStoredResponse(eventToken);
        setSubmitMessage("Nenhum voto anterior encontrado. Selecione as datas e envie sua resposta.");
      }
    } catch (error) {
      setNameError(error instanceof Error ? error.message : "Não foi possível buscar sua resposta.");
    }
  }

  async function handleSubmitAvailability() {
    setSubmitError("");
    setSubmitMessage("");

    if (sanitizedSelectedOptionIds.length === 0) {
      setSubmitError("Selecione pelo menos uma data.");
      return;
    }

    try {
      await responseMutation.mutateAsync();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Não foi possível salvar sua resposta.");
    }
  }

  async function refreshEventData() {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["event", eventToken] }),
      queryClient.invalidateQueries({ queryKey: ["event-results", eventToken] }),
    ]);
  }

  async function handleDeleteOption(optionId: string) {
    setSubmitError("");

    try {
      await deleteOptionMutation.mutateAsync(optionId);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Não foi possível excluir a opção.");
    }
  }

  function handleStartEditDescription(currentDescription: string | undefined) {
    setDescriptionDraft(currentDescription ?? "");
    setDescriptionError("");
    setDescriptionMessage("");
    setIsEditingDescription(true);
  }

  function handleCancelEditDescription() {
    setDescriptionError("");
    setDescriptionMessage("");
    setIsEditingDescription(false);
  }

  async function handleSaveDescription() {
    const nextDescription = descriptionDraft.trim();

    if (nextDescription.length > 500) {
      setDescriptionError("A descrição deve ter no máximo 500 caracteres.");
      return;
    }

    try {
      await updateDescriptionMutation.mutateAsync(nextDescription);
    } catch (error) {
      setDescriptionError(error instanceof Error ? error.message : "Não foi possível atualizar a descrição.");
    }
  }

  if (eventQuery.isLoading) {
    return (
      <main className="px-4 py-6 sm:px-6 sm:py-8">
        <div className="mx-auto max-w-3xl">
          <PageLoader />
        </div>
      </main>
    );
  }

  if (eventQuery.isError || !eventQuery.data) {
    return (
      <main className="px-4 py-6 sm:px-6 sm:py-8">
        <div className="fixed left-4 top-4 z-50 flex items-center gap-2">
          <InicioLink />
          <CreateLink />
        </div>
        <div className="mx-auto max-w-xl">
          <Card className="space-y-4 text-center">
            <p className="font-display text-2xl font-semibold text-stone-950">Evento indisponível</p>
            <p className="text-sm leading-6 text-stone-600">
              {eventQuery.error instanceof Error
                ? eventQuery.error.message
                : "Não foi possível carregar este evento."}
            </p>
          </Card>
        </div>
      </main>
    );
  }

  const event = eventQuery.data;

  return (
    <main className="px-4 py-6 sm:px-6 sm:py-8">
      <div className="left-4 top-4 mb-2 z-50 flex items-center gap-2 lg:fixed">
        <InicioLink />
        <CreateLink />
      </div>
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        <Card className="space-y-5">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="w-full space-y-2">
                <h1 className="inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">
                  Evento: {event.name}
                </h1>
                <div className="w-full">

                  {isEditingDescription ? (
                    <div className="mt-3 w-full space-y-3 rounded-2xl border border-orange-200 bg-orange-50/70 p-3">
                      <label className="flex w-full flex-col gap-2" htmlFor="event-description-edit">
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-700">
                          Descrição do evento
                        </span>
                        <textarea
                          id="event-description-edit"
                          value={descriptionDraft}
                          maxLength={500}
                          rows={4}
                          onChange={(event) => {
                            setDescriptionDraft(event.target.value);
                            setDescriptionError("");
                          }}
                          className="w-full rounded-[1.15rem] border border-white/75 bg-white/88 px-4 py-3 text-sm text-stone-950 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                          placeholder="Descreva detalhes importantes para o grupo."
                        />
                      </label>

                      <p className="text-right text-xs text-stone-500">{descriptionDraft.length}/500</p>

                      {descriptionError ? <p className="text-sm text-red-600">{descriptionError}</p> : null}

                      <div className="flex flex-col gap-2 sm:flex-row">
                        <Button
                          className="sm:flex-1"
                          onClick={handleSaveDescription}
                          disabled={updateDescriptionMutation.isPending}
                        >
                          {updateDescriptionMutation.isPending ? "Salvando descrição..." : "Salvar descrição"}
                        </Button>
                        <Button
                          variant="secondary"
                          className="sm:flex-1"
                          onClick={handleCancelEditDescription}
                          disabled={updateDescriptionMutation.isPending}
                        >
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 space-y-2">
                      <div className="flex items-start gap-2">
                        <p className="min-w-0 flex-1 text-sm leading-6 !text-stone-400">
                          {event.description?.trim() || "Sem descrição no momento."}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleStartEditDescription(event.description)}
                          className="cursor-pointer inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-orange-200 bg-orange-50 text-orange-800 shadow-sm transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-60"
                          aria-label="Editar descrição"
                          title="Editar descrição"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                            aria-hidden="true"
                          >
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
                          </svg>
                        </button>
                      </div>
                      {descriptionMessage ? <p className="text-sm text-emerald-700">{descriptionMessage}</p> : null}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <ShareActions eventName={event.name} />
          </div>

          {isNameConfirmed ? (
            <AvailabilityStep
              attendeeName={attendeeName}
              options={event.options}
              selectedOptionIds={sanitizedSelectedOptionIds}
              isSubmitting={responseMutation.isPending}
              submitError={submitError}
              submitMessage={submitMessage}
              hasExistingResponse={Boolean(responseToken)}
              onToggleOption={toggleOption}
              onSubmit={handleSubmitAvailability}
            />
          ) : (
            <NameStep
              name={attendeeName}
              error={nameError}
              isLoading={userResponseMutation.isPending}
              onChangeName={setAttendeeName}
              onContinue={handleConfirmName}
            />
          )}

          <SuggestOptionsPanel eventToken={eventToken} onSuggestedOptionsSaved={refreshEventData} />
        </Card>

        <ResultsPanel
          options={event.options}
          results={resultsQuery.data ?? []}
          isLoading={resultsQuery.isLoading}
          isError={resultsQuery.isError}
          deletingOptionId={deletingOptionId}
          onDeleteOption={handleDeleteOption}
        />
      </div>
    </main>
  );
}