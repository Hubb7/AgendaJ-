import { ScissorsIcon } from "lucide-react";

import { formatarDinheiro } from "@/compartilhado/formatacao";

const horarios = ["14:00", "15:00", "16:30"];

export function PreviaAgendamento() {
  return (
    <section
      aria-label="Prévia de agendamento com horários fictícios"
      className="absolute inset-x-3 bottom-0 mx-auto max-w-sm rounded-2xl border bg-card p-4 shadow-xl shadow-black/10 sm:p-5"
    >
      <div className="flex items-center gap-3">
        <ScissorsIcon aria-hidden="true" className="size-9 rounded-full bg-muted p-2 text-primary" />
        <h2 className="font-display font-semibold">Corte e barba</h2>
        <span className="ml-auto font-semibold">{formatarDinheiro(6000)}</span>
      </div>
      <fieldset className="mt-3 min-w-0">
        <legend className="text-sm text-muted-foreground">
          Horários disponíveis · Terça-feira
        </legend>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
          {horarios.map((horario) => (
            <label key={horario} className="cursor-pointer">
              <input
                className="peer sr-only"
                type="radio"
                name="horario-previa"
                value={horario}
                defaultChecked={horario === "15:00"}
              />
              <span className="flex h-11 items-center justify-center rounded-md border bg-card text-base font-semibold tabular-nums hover:border-primary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2">
                {horario}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </section>
  );
}
