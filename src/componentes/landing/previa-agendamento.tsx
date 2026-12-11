import { CalendarDaysIcon, LockKeyholeIcon, ScissorsIcon } from "lucide-react";

import { formatarDinheiro } from "@/compartilhado/formatacao";
import { Avatar, AvatarFallback } from "@/componentes/ui/avatar";

const horarios = ["14:00", "15:00", "16:30"];

export function PreviaAgendamento() {
  return (
    <section
      aria-label="Prévia de agendamento com horários fictícios"
      className="w-full max-w-xl min-w-0 overflow-hidden rounded-xl border bg-background shadow-lg shadow-foreground/5"
    >
      <div className="flex items-center gap-2.5 border-b bg-muted/55 px-4 py-3.5 text-sm text-muted-foreground sm:px-6">
        <LockKeyholeIcon aria-hidden="true" className="size-4 shrink-0" />
        <span className="truncate">agendaja.hubb7.com/p/studio-marina</span>
      </div>

      <div className="p-4 sm:p-6 xl:p-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <Avatar className="size-12 sm:size-14">
            <AvatarFallback className="bg-primary/10 font-display text-base font-semibold text-primary sm:text-lg">
              SM
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-display text-xl leading-tight font-semibold sm:text-2xl">
              Studio Marina Costa
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground sm:text-base">
              Agendamento online
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 rounded-lg border bg-card p-3 sm:mt-6 sm:p-4">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <ScissorsIcon aria-hidden="true" className="size-5 shrink-0 text-primary" />
            <div>
              <p className="text-base font-semibold sm:text-lg">Corte e barba</p>
              <p className="text-sm text-muted-foreground">50 min</p>
            </div>
          </div>
          <p className="shrink-0 text-base font-semibold sm:text-lg">
            {formatarDinheiro(6000)}
          </p>
        </div>

        <fieldset className="mt-6 min-w-0">
          <legend className="text-base font-semibold sm:text-lg">
            Horários disponíveis
          </legend>
          <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDaysIcon aria-hidden="true" className="size-4" />
            Terça-feira
          </p>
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
                <span className="flex h-12 items-center justify-center rounded-md border bg-card text-base font-semibold tabular-nums hover:border-primary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 sm:h-14 sm:text-lg">
                  {horario}
                </span>
              </label>
            ))}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            O horário depende da confirmação do profissional.
          </p>
        </fieldset>
      </div>
    </section>
  );
}
