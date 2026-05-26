import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type NameStepProps = {
  name: string;
  error: string;
  isLoading: boolean;
  onChangeName: (value: string) => void;
  onContinue: () => void;
};

export function NameStep({ name, error, isLoading, onChangeName, onContinue }: NameStepProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-stone-950">Seu nome</h2>
        <p className="text-sm text-stone-600">
          Se você já votou antes, vamos resgatar sua resposta.
        </p>
      </div>

      <Input
        label=""
        name="attendee-name"
        placeholder="Ex: Ana"
        value={name}
        error={error}
        onChange={(event) => onChangeName(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            onContinue();
          }
        }}
      />

      <Button className="w-full" size="lg" disabled={isLoading} onClick={onContinue}>
        {isLoading ? "Buscando resposta..." : "Continuar"}
      </Button>
    </div>
  );
}