import type { Metadata } from "next";
import Link from "next/link";

import { criarMetadadosPagina } from "@/compartilhado/seo";
import { CabecalhoPublico } from "@/componentes/publico/cabecalho-publico";
import { obterEstadoCabecalhoPublico } from "@/componentes/publico/estado-cabecalho-publico";
import { RodapePublico } from "@/componentes/publico/rodape-publico";

export const metadata: Metadata = criarMetadadosPagina({
  caminho: "/sobre",
  titulo: "Sobre o agendaJá",
  descricao: "Conheça o agendaJá, plataforma brasileira de agendamento online para barbearias e salões de beleza.",
});

export default async function PaginaSobre() {
  const estadoCabecalho = await obterEstadoCabecalhoPublico();

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <CabecalhoPublico {...estadoCabecalho} />
      <main id="conteudo-principal" className="mx-auto w-full max-w-4xl flex-1 space-y-6 px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="font-display text-3xl font-semibold tracking-[-0.045em] sm:text-4xl lg:text-5xl">
          Sobre o agendaJá
        </h1>
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
          <p>
            O agendaJá é uma plataforma brasileira de agendamento online para
            barbearias e salões de beleza. O estabelecimento compartilha um link
            com seus serviços, profissionais e horários disponíveis.
          </p>
          <p>
            Pelo navegador, o cliente escolhe um horário e envia o pedido.
            O profissional confere e confirma a reserva. Quando há sinal ou
            pagamento antecipado do atendimento, o Pix vai direto para a conta
            do profissional.
          </p>
          <p>
            A assinatura é por estabelecimento e inclui a equipe no mesmo plano.
            O estabelecimento administra os horários, os serviços e os pedidos
            pelo painel.
          </p>
        </div>
        <nav aria-label="Informações institucionais">
          <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            <li><Link className="underline underline-offset-4" href="/#precos">Planos e preços</Link></li>
            <li><Link className="underline underline-offset-4" href="/contato">Contato e suporte</Link></li>
            <li><Link className="underline underline-offset-4" href="/termos">Termos de uso</Link></li>
            <li><Link className="underline underline-offset-4" href="/privacidade">Política de privacidade</Link></li>
          </ul>
        </nav>
      </main>
      <RodapePublico />
    </div>
  );
}
