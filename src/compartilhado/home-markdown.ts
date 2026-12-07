import { formatarDinheiro } from "@/compartilhado/formatacao";
import { URL_BASE_PUBLICA } from "@/compartilhado/seo";
import { EMAIL_SUPORTE } from "@/compartilhado/suporte";
import { PLANO_ANUAL, PLANO_MENSAL } from "@/modulos/assinaturas/plano";

export const HOME_MARKDOWN = `# agendaJá — Agenda online para barbearias e salões

Compartilhe um link com seus serviços, profissionais e horários disponíveis. O cliente escolhe pelo navegador e envia um pedido. O profissional confere e confirma a reserva.

## Como funciona

1. Cadastre os serviços com preço, duração e forma de cobrança.
2. Divulgue o perfil no Instagram e no WhatsApp. O cliente escolhe o serviço, o profissional e um horário livre para enviar o pedido.
3. Confira o pedido antes de confirmar. Quando houver Pix antecipado, confira o recebimento no seu banco.

## Recursos

- Perfil público, catálogo de serviços e link de agendamento.
- Equipe no mesmo plano, com serviços, horários e bloqueios por profissional.
- Pix direto na conta do profissional, sem comissão por atendimento.
- Lembretes por e-mail, histórico de clientes, resumo financeiro e integração opcional com WhatsApp.

## Planos

- Mensal: ${formatarDinheiro(PLANO_MENSAL.precoCentavos)} por mês.
- Anual: ${formatarDinheiro(PLANO_ANUAL.precoCentavos)} cobrados uma vez por ano.
- 14 dias grátis a partir do primeiro salvamento do perfil, sem cartão para começar.

## Informações institucionais

- [Sobre o agendaJá](${URL_BASE_PUBLICA}/sobre)
- [Contato e suporte](${URL_BASE_PUBLICA}/contato): ${EMAIL_SUPORTE}
- [Termos de uso](${URL_BASE_PUBLICA}/termos)
- [Política de privacidade](${URL_BASE_PUBLICA}/privacidade)
- [Cancelamento e reembolso](${URL_BASE_PUBLICA}/reembolso)
- [Planos e preços](${URL_BASE_PUBLICA}/#precos)
- [Criar perfil](${URL_BASE_PUBLICA}/cadastro)
`;

export function prefereMarkdown(accept: string) {
  let markdown = 0;
  let html = 0;

  for (const item of accept.toLowerCase().split(",")) {
    const [tipo, ...parametros] = item.trim().split(";");
    const qualidade = parametros.find((parametro) => parametro.trim().startsWith("q="));
    const peso = qualidade ? Number(qualidade.trim().slice(2)) : 1;
    if (!Number.isFinite(peso) || peso < 0 || peso > 1) continue;

    switch (tipo.trim()) {
      case "text/markdown":
        markdown = Math.max(markdown, peso);
        break;
      case "text/html":
        html = Math.max(html, peso);
        break;
    }
  }

  return markdown > 0 && markdown >= html;
}
