"use client";

import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, ScissorsIcon } from "lucide-react";
import { useState } from "react";
import s from "./home.module.css";

const dias = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
const vagas = [
  ["09:00", "11:30", "13:00"],
  ["10:00", "13:30", "17:00"],
  ["14:00", "15:00", "16:30"],
  ["08:30", "12:30", "14:30"],
  ["09:30", "14:30", "18:00"],
  ["10:30", "11:30", "14:00"],
  ["08:00", "10:00", "11:00"],
];

type PreviaProps = { ano?: number; mes?: number };

export function PreviaAgendamento({ ano = 2026, mes = 10 }: PreviaProps) {
  // Três semanas completas, sempre começando na segunda-feira.
  const primeiroDia = new Date(Date.UTC(ano, mes - 1, 1));
  const primeiraSegunda = 1 + (8 - primeiroDia.getUTCDay()) % 7;
  const nomeMes = primeiroDia.toLocaleDateString("pt-BR", {
    month: "long",
    timeZone: "UTC",
  });
  const [dia, definirDia] = useState(primeiraSegunda + 9);
  const [opcao, definirOpcao] = useState(1);
  const [pedido, definirPedido] = useState(false);
  const semana = Math.floor((dia - primeiraSegunda) / 7);
  const horarios = vagas[(dia - primeiraSegunda) % 7];

  function escolherDia(novo: number) {
    definirDia(novo);
    definirOpcao(1);
  }

  return (
    <section className={s.agenda} aria-label="Simulação de agendamento">
      <div className={s.aneis} aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => <i key={i} />)}
      </div>
      <div className={s.mes}>
        <strong>{nomeMes}</strong>
        <span>{ano}</span>
        {!pedido && (
          <div>
            <button type="button" aria-label="Semana anterior" disabled={semana === 0}
              onClick={() => escolherDia(dia - 7)}><ChevronLeftIcon /></button>
            <button type="button" aria-label="Próxima semana" disabled={semana === 2}
              onClick={() => escolherDia(dia + 7)}><ChevronRightIcon /></button>
          </div>
        )}
      </div>
      <div className={s.papel}>
        {pedido ? (
          <div className={s.pedido} role="status">
            <CheckIcon aria-hidden="true" />
            <strong>Pedido simulado</strong>
            <p>Corte e barba em {dia} de {nomeMes} às {horarios[opcao]}.</p>
            <p>Na sua agenda, o pedido ficaria aguardando sua confirmação.</p>
          </div>
        ) : (
          <>
            <div className={s.dias} role="group" aria-label="Escolha o dia">
              {dias.map((nome, i) => {
                const data = primeiraSegunda + semana * 7 + i;
                return (
                  <button key={nome} type="button" aria-pressed={data === dia}
                    onClick={() => escolherDia(data)}>
                    {nome}{" "}<b>{data}</b><span className="sr-only"> de {nomeMes}</span>
                  </button>
                );
              })}
            </div>
            <div className={s.servico}>
              <ScissorsIcon aria-hidden="true" /> Corte e barba <span>50 min</span>
            </div>
            <fieldset>
              <legend>Horários disponíveis</legend>
              <div className={s.opcoes}>
                {horarios.map((hora, i) => (
                  <label key={hora}>
                    <input type="radio" className="sr-only" name="horario-previa"
                      value={hora} checked={opcao === i} onChange={() => definirOpcao(i)} />
                    <span>{hora}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        )}
        <button type="button" className={s.simular} onClick={() => definirPedido(!pedido)}>
          {pedido ? "Simular outro horário" : "Simular agendamento"}
        </button>
      </div>
    </section>
  );
}
