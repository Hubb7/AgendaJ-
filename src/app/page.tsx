import {
  ArrowRightIcon,
  BellRingIcon,
  CheckIcon,
  LandmarkIcon,
  Link2Icon,
  ShieldCheckIcon,
  UsersRoundIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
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
    titulo: "Mostre o que você atende",
    descricao:
      "Cadastre cada serviço com preço, duração, local e forma de cobrança. O cliente já sabe o que está escolhendo.",
  },
  {
    titulo: "O cliente escolhe um horário",
    descricao:
      "Compartilhe seu perfil. A pessoa escolhe entre os horários livres da sua agenda e envia um pedido.",
  },
  {
    titulo: "Você confere e confirma",
    descricao:
      "Confira o pagamento no seu banco quando houver valor antecipado e decida se confirma a reserva. O pedido não vira confirmação sozinho.",
  },
] as const;

const diferenciais = [
  {
    titulo: "Link pronto para Instagram e WhatsApp",
    descricao:
      "Divulgue na bio ou envie no atendimento. Seu cliente escolhe serviço, profissional e horário direto no navegador, sem baixar app nem criar senha.",
    Icone: Link2Icon,
  },
  {
    titulo: "Equipe incluída no mesmo plano",
    descricao:
      "Cadastre quantos profissionais precisar em Painel → Equipe, sem cobrança por cadeira. Cada membro pode ter serviços próprios, grade e bloqueios separados.",
    Icone: UsersRoundIcon,
  },
  {
    titulo: "Pix direto na sua conta, 0% de comissão",
    descricao:
      "Defina sinal Pix, valor integral ou pagamento presencial por serviço. O valor vai direto para o seu banco e o horário só confirma após a sua conferência.",
    Icone: LandmarkIcon,
  },
  {
    titulo: "Lembretes e resumo da semana",
    descricao:
      "Lembretes automáticos por e-mail ajudam a reduzir faltas, com histórico de clientes, resumo financeiro e integração opcional com WhatsApp no painel.",
    Icone: BellRingIcon,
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
  const estadoCabecalho = await obterEstadoCabecalhoPublico();

  return (
    <MovimentoHome className="min-h-dvh bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(dadosEstruturados).replace(/</g, "\\u003c"),
        }}
      />
      <CabecalhoPublico {...estadoCabecalho} />
      <main id="conteudo-principal">
        <section className="border-b bg-[#faf8f3] dark:bg-card">
          <div className="mx-auto grid max-w-7xl items-center gap-9 px-5 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
            <div className="home-introducao">
              <h1 className="font-display text-[clamp(2.55rem,6vw,5rem)] leading-[1.01] font-semibold tracking-[-0.055em] text-primary">
                Agenda online<br /> para barbearias{" "}
                <em className="block font-serif font-normal tracking-[-0.045em] text-[#975326] dark:text-primary">
                  e salões.
                </em>
              </h1>
              <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
                Compartilhe seu link no Instagram ou WhatsApp. O cliente escolhe o serviço e o horário. Você recebe o pedido e confirma pelo painel.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 max-sm:justify-center">
                <Button asChild size="lg" className="home-cta-principal h-13 rounded-full px-7 text-base max-sm:w-full">
                  <Link href="/cadastro">
                    Criar meu perfil grátis
                    <ArrowRightIcon aria-hidden="true" />
                  </Link>
                </Button>
                <Link href="#jornada" className="font-semibold text-primary underline decoration-primary/35 underline-offset-6 hover:decoration-primary">
                  Ver como funciona
                </Link>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground max-sm:justify-center">
                <CheckIcon aria-hidden="true" className="size-4" />
                14 dias grátis, sem cartão e sem comissão
              </p>
            </div>
            <div className="home-produto-inicial relative mx-auto w-full max-w-xl pb-9">
              <Image
                src="/imagens/cenas-oficios-v2.webp"
                width={1254}
                height={1254}
                preload
                unoptimized
                alt="Barbeiro e cabeleireira atendendo clientes no salão"
                className="aspect-square w-full rounded-[2rem] object-cover"
              />
              <PreviaAgendamento />
            </div>
          </div>
        </section>

        <section
          id="jornada"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
        >
          <DemonstracaoJornada etapas={etapas} />
        </section>

        <section className="border-y bg-[#faf8f3] dark:bg-secondary/60">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div data-home-reveal className="lg:col-span-4">
              <h2 className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-primary sm:text-4xl xl:text-[2.65rem] xl:leading-[1.09]">
                Sua agenda do dia, em ordem.
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
                Confira os pedidos pendentes e veja quem você atende em seguida, com o horário e o serviço de cada cliente.
              </p>
              <Button asChild variant="outline" size="lg" className="mt-6 rounded-full">
                <Link href="/cadastro">
                  Criar meu perfil grátis
                  <ArrowRightIcon aria-hidden="true" />
                </Link>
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
                  imagemClara="/prints/dashboard-claro-v3.webp"
                  imagemEscura="/prints/dashboard-escuro-v3.webp"
                  sizes="(max-width: 1023px) 100vw, 66vw"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs leading-relaxed text-muted-foreground max-sm:px-4">
                <span>
                  Prévia ilustrativa com dados fictícios. O painel real mostra
                  as reservas do seu perfil.
                </span>
                <PreviaPainelAmpliada
                  imagemClara="/prints/dashboard-claro-v3.webp"
                  imagemEscura="/prints/dashboard-escuro-v3.webp"
                  alt={tituloPreviaPainel}
                />
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="border-b bg-card">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div data-home-reveal className="max-w-2xl">
              <h2 className="text-balance font-display text-3xl font-semibold leading-tight tracking-[-0.04em] text-primary sm:text-4xl xl:text-[2.65rem] xl:leading-[1.09]">
                Do primeiro pedido ao fechamento da semana.
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                Organize os horários da equipe, confira os pagamentos e acompanhe os atendimentos.
              </p>
            </div>

            <div className="home-sequencia mt-10 grid gap-x-12 md:grid-cols-2">
              {diferenciais.map(({ titulo, descricao, Icone }) => {
                return (
                  <div
                    key={titulo}
                    data-home-reveal="linha"
                    className="border-t py-8"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        aria-hidden="true"
                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                      >
                        <Icone className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-semibold tracking-tight">
                          {titulo}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {descricao}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="precos"
          className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-12 lg:px-8"
        >
          <div data-home-reveal>
            <h2 className="text-balance font-display text-3xl font-semibold tracking-[-0.04em] text-primary sm:text-4xl xl:text-[2.65rem] xl:leading-[1.09]">
              Um preço fixo para toda a equipe.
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
                  <Link href="/cadastro">
                    Criar meu perfil grátis
                    <ArrowRightIcon aria-hidden="true" />
                  </Link>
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
                  Acesso completo a todos os recursos, com renovação mensal.
                  Cancele quando quiser pelo painel.
                </p>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="mt-auto h-12 w-full rounded-full"
                >
                  <Link href="/cadastro">
                    Criar meu perfil grátis
                    <ArrowRightIcon aria-hidden="true" />
                  </Link>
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

        <section className="bg-primary text-primary-foreground">
          <div
            data-home-reveal
            className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:px-8"
          >
            <div className="max-w-2xl">
              <h2 className="text-balance font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Crie seu link de agendamento.
              </h2>
              <p className="mt-2.5 text-base text-primary-foreground/85">
                Teste grátis por 14 dias sem cadastrar cartão. Comece em minutos
                e cancele quando quiser.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="h-12 w-full shrink-0 rounded-full bg-background px-6 text-base text-foreground hover:bg-background/90 sm:w-auto"
            >
              <Link href="/cadastro">
                Criar meu perfil grátis
                <ArrowRightIcon aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <RodapePublico />
    </MovimentoHome>
  );
}
