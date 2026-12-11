import { CheckIcon, ShieldCheckIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { formatarDinheiro } from "@/compartilhado/formatacao";
import {
  criarMetadadosPagina,
  DESCRICAO_HOME,
  NOME_SITE,
  TITULO_HOME,
  URL_BASE_PUBLICA,
} from "@/compartilhado/seo";
import { EMAIL_SUPORTE } from "@/compartilhado/suporte";
import { DemonstracaoJornada } from "@/componentes/landing/demonstracao-jornada";
import { FaqHome } from "@/componentes/landing/faq-home";
import s from "@/componentes/landing/home.module.css";
import { MolduraProduto } from "@/componentes/landing/moldura-produto";
import { MovimentoHome } from "@/componentes/landing/movimento-home";
import { PreviaAgendamento } from "@/componentes/landing/previa-agendamento";
import { PreviaPainelAmpliada } from "@/componentes/landing/previa-painel-ampliada";
import { PreviaPainelMobile } from "@/componentes/landing/previa-painel-mobile";
import { CabecalhoPublico } from "@/componentes/publico/cabecalho-publico";
import { obterEstadoCabecalhoPublico } from "@/componentes/publico/estado-cabecalho-publico";
import { RodapePublico } from "@/componentes/publico/rodape-publico";
import { Button } from "@/componentes/ui/button";
import { PLANO_ANUAL, PLANO_MENSAL } from "@/modulos/assinaturas/plano";

export const metadata: Metadata = criarMetadadosPagina({
  caminho: "/",
  titulo: TITULO_HOME,
  descricao: DESCRICAO_HOME,
  tituloAbsoluto: true,
});

const dadosEstruturados = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${URL_BASE_PUBLICA}/#organization`,
      name: NOME_SITE,
      alternateName: "agendaJá Hubb7",
      url: `${URL_BASE_PUBLICA}/`,
      description: DESCRICAO_HOME,
      logo: `${URL_BASE_PUBLICA}/icones/agendaja-pwa-v2-512.png`,
      sameAs: ["https://www.instagram.com/agendajahubb7/"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: EMAIL_SUPORTE,
        url: `${URL_BASE_PUBLICA}/contato`,
        availableLanguage: "pt-BR",
        areaServed: "BR",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${URL_BASE_PUBLICA}/#website`,
      name: NOME_SITE,
      alternateName: ["agendaJá Hubb7", "AgendaJá", "agendaja.hubb7.com"],
      url: `${URL_BASE_PUBLICA}/`,
      inLanguage: "pt-BR",
      publisher: { "@id": `${URL_BASE_PUBLICA}/#organization` },
    },
    {
      "@type": "WebApplication",
      "@id": `${URL_BASE_PUBLICA}/#app`,
      name: NOME_SITE,
      url: `${URL_BASE_PUBLICA}/`,
      description: DESCRICAO_HOME,
      applicationCategory: "BusinessApplication",
      operatingSystem: "All",
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${URL_BASE_PUBLICA}/#website` },
      publisher: { "@id": `${URL_BASE_PUBLICA}/#organization` },
    },
  ],
};

const etapas = [
  {
    titulo: "Cadastre seus serviços",
    descricao:
      "Defina o preço e a duração de cada serviço. Escolha se vai cobrar um sinal, receber o valor integral ou deixar o pagamento para o atendimento.",
  },
  {
    titulo: "O cliente escolhe um horário",
    descricao:
      "Pelo link, o cliente escolhe o profissional e um horário livre. Tudo pelo navegador, sem baixar aplicativo.",
  },
  {
    titulo: "Você confere e confirma",
    descricao:
      "Receba o pedido no painel. Se você cobrou um sinal, confira o Pix antes de confirmar.",
  },
] as const;

const recursosInclusos = [
  "Perfil público e link para Instagram e WhatsApp",
  "Equipe com múltiplos profissionais e grades próprias",
  "Catálogo de serviços, preços e regras de cobrança",
  "Agenda com bloqueios e aprovação de reservas",
  "Registro de Pix, sinal e pagamento presencial",
  "Lembretes por e-mail, histórico de clientes e resumo financeiro",
] as const;

const tituloPreviaPainel =
  "Prévia ilustrativa do painel, com pedido pendente e próximos atendimentos";

export default async function PaginaInicial() {
  const mensal = PLANO_MENSAL;
  const hoje = new Date();
  const proximoMes = new Date(Date.UTC(hoje.getUTCFullYear(), hoje.getUTCMonth() + 1, 1));
  const estadoCabecalho = await obterEstadoCabecalhoPublico();

  return (
    <MovimentoHome className={`${s.home} min-h-dvh bg-background text-foreground`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dadosEstruturados).replace(/</g, "\\u003c"),
        }}
      />
      <CabecalhoPublico {...estadoCabecalho} />
      <main id="conteudo-principal">
        <section className={s.capa}>
          <div className={s.abertura}>
            <div className="home-introducao">
              <h1>
                Agenda online<br /> para barbearias{" "}<br />
                <em>
                  e salões.
                  <svg aria-hidden="true" viewBox="0 0 320 24" fill="currentColor">
                    <path d="M3 18Q143 -9 311 10Q322 13 312 15Q172 3 9 23Q0 23 3 18Z" />
                  </svg>
                </em>
              </h1>
              <p>
                Compartilhe seu link no Instagram ou WhatsApp.
                O cliente escolhe o serviço e o horário, e você confirma
                pelo painel.
              </p>
              <div className={s.acoes}>
                <Link href="/cadastro">Criar meu perfil grátis</Link>
                <Link href="#jornada">Ver como funciona</Link>
              </div>
              <small>14 dias grátis. Sem cartão. Sem comissão.</small>
            </div>
            <PreviaAgendamento
              ano={proximoMes.getUTCFullYear()}
              mes={proximoMes.getUTCMonth() + 1}
            />
          </div>
        </section>

        <section
          id="jornada"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <DemonstracaoJornada etapas={etapas} />
        </section>

        <section className={s.painel}>
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div data-home-reveal className="lg:col-span-4">
              <h2 className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-primary sm:text-4xl xl:text-[2.65rem] xl:leading-[1.09]">
                Seu dia em uma só tela.
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
                Os pedidos pendentes aparecem primeiro. Logo abaixo, veja quem você atende a seguir e quanto já recebeu.
              </p>
              <Button asChild variant="outline" size="lg" className="mt-6 rounded-full">
                <Link href="/cadastro">Criar meu perfil grátis</Link>
              </Button>
            </div>
            <figure
              data-home-reveal="visual"
              className="min-w-0 max-sm:-mx-4 lg:col-span-8"
            >
              <PreviaPainelMobile />
              <div className="hidden sm:block">
                <MolduraProduto
                  alt={tituloPreviaPainel}
                  imagemClara="/prints/dashboard-claro-v4.webp"
                  imagemEscura="/prints/dashboard-escuro-v4.webp"
                  sizes="(max-width: 1023px) 100vw, 66vw"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs leading-relaxed text-muted-foreground max-sm:px-4">
                <span>
                  Prévia ilustrativa com dados fictícios. O painel real mostra
                  as reservas do seu perfil.
                </span>
                <PreviaPainelAmpliada
                  imagemClara="/prints/dashboard-claro-v4.webp"
                  imagemEscura="/prints/dashboard-escuro-v4.webp"
                  alt={tituloPreviaPainel}
                />
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="precos"
          className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-12 lg:px-8"
        >
          <div data-home-reveal>
            <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.04em] text-primary sm:text-4xl xl:text-[2.65rem] xl:leading-[1.09]">
              Um plano para toda a equipe.
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Experimente todos os recursos por 14 dias, contados a partir do
              primeiro salvamento do seu perfil. Sem cartão para começar, sem
              comissão por atendimento e com equipe incluída no mesmo valor.
            </p>
            <div className="mt-7 flex gap-3 border-t pt-6">
              <ShieldCheckIcon
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                O teste gratuito vem antes da assinatura. A política de
                reembolso prevê 7 dias após a contratação inicial.{" "}
                <Link
                  href="/reembolso"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Entenda os prazos
                </Link>
                .
              </p>
            </div>
          </div>
          <div data-home-reveal="visual" className="min-w-0">
            <div className="grid gap-4 sm:grid-cols-2">
              <article
                aria-labelledby="plano-anual"
                data-home-palco
                className="home-plano home-plano-destaque relative flex min-w-0 flex-col overflow-hidden rounded-3xl border border-primary/30 bg-primary/5 p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    id="plano-anual"
                    className="font-display text-xl font-semibold text-primary"
                  >
                    Plano anual
                  </h3>
                  <p className="home-selo-economia rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Economize{" "}
                    {formatarDinheiro(PLANO_ANUAL.economiaAnualCentavos)}
                  </p>
                </div>
                <p className="mt-6 flex items-baseline gap-1.5">
                  <strong className="font-display text-4xl font-semibold leading-none tracking-tight tabular-nums xl:text-[2.6rem]">
                    {formatarDinheiro(
                      PLANO_ANUAL.precoMensalEquivalenteCentavos,
                    )}
                  </strong>
                  <span className="whitespace-nowrap text-sm text-muted-foreground">
                    /mês
                  </span>
                </p>
                <p className="mt-4 text-sm font-semibold">
                  {formatarDinheiro(PLANO_ANUAL.precoCentavos)} cobrados uma vez
                  por ano{" "}
                  <span className="font-normal text-muted-foreground">
                    (em média no plano anual).
                  </span>
                </p>
                <p className="mb-6 mt-2 text-sm leading-relaxed text-muted-foreground">
                  12 meses de acesso completo. Renovação anual até você
                  cancelar. Economia comparada a 12 mensalidades.
                </p>
                <Button
                  asChild
                  size="lg"
                  className="home-cta-principal mt-auto h-12 w-full rounded-full"
                >
                  <Link href="/cadastro">Criar meu perfil grátis</Link>
                </Button>
              </article>
              <article
                aria-labelledby="plano-mensal"
                data-home-palco
                className="home-plano relative flex min-w-0 flex-col overflow-hidden rounded-3xl border bg-card p-6"
              >
                <h3
                  id="plano-mensal"
                  className="font-display text-xl font-semibold"
                >
                  Plano mensal
                </h3>
                <p className="mt-6 flex items-baseline gap-1.5">
                  <strong className="font-display text-4xl font-semibold leading-none tracking-tight tabular-nums xl:text-[2.6rem]">
                    {formatarDinheiro(mensal.precoCentavos)}
                  </strong>
                  <span className="whitespace-nowrap text-sm text-muted-foreground">
                    /mês
                  </span>
                </p>
                <p className="mt-4 text-sm font-semibold">Cobrado todo mês.</p>
                <p className="mb-6 mt-2 text-sm leading-relaxed text-muted-foreground">
                  Todos os recursos, com renovação mensal.
                  Cancele quando quiser pelo painel.
                </p>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="mt-auto h-12 w-full rounded-full"
                >
                  <Link href="/cadastro">Criar meu perfil grátis</Link>
                </Button>
              </article>
            </div>
            <h3 className="mt-7 font-display text-base font-semibold">
              Todos os recursos nos dois planos
            </h3>
            <ul className="home-sequencia grid gap-3 border-b py-5 text-sm sm:grid-cols-2 sm:gap-x-6">
              {recursosInclusos.map((texto) => (
                <li
                  key={texto}
                  data-home-reveal="linha"
                  className="flex items-start gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                  >
                    <CheckIcon className="size-3.5" />
                  </span>
                  <span className="leading-snug">{texto}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs leading-relaxed text-muted-foreground">
              <span>14 dias de teste grátis. Sem cartão para começar.</span>
              <span>
                Assinatura processada pelo Mercado Pago.{" "}
                <Link
                  href="/termos"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Termos de uso
                </Link>
              </span>
            </div>
          </div>
        </section>

        <FaqHome />

        <section className={s.final}>
          <div
            data-home-reveal
            className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:px-8"
          >
            <div className="max-w-2xl">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Crie seu link de agendamento.
              </h2>
              <p className="mt-2.5 text-base text-current">
                Cadastre seus serviços e escolha os horários que quer oferecer.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="h-12 w-full shrink-0 rounded-full bg-background px-6 text-base text-foreground hover:bg-background/90 sm:w-auto"
            >
              <Link href="/cadastro">Criar meu perfil grátis</Link>
            </Button>
          </div>
        </section>
      </main>
      <RodapePublico />
    </MovimentoHome>
  );
}
