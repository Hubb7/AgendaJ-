import { URL_BASE_PUBLICA } from "@/compartilhado/seo";

export const VERSAO_MCP = "2025-11-25";
export const VERSAO_MCP_ANTERIOR = "2025-06-18";
export const INFO_MCP = { name: "com.hubb7.agendaja/publico", title: "agendaJá", version: "1.0.0" };
export const CAPACIDADES_MCP = { resources: {} };

export const RECURSO_HOME = {
  uri: `${URL_BASE_PUBLICA}/`,
  name: "agendaJa",
  title: "Informações públicas do agendaJá",
  description: "Funcionamento, planos, contato e políticas do agendaJá.",
  mimeType: "text/markdown",
};

export const RECURSO_CARTAO = {
  uri: "mcp://server-card.json",
  name: "serverCard",
  title: "Cartão do servidor MCP do agendaJá",
  mimeType: "application/json",
};

export const CARTAO_MCP = {
  $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
  version: "1.0",
  protocolVersion: VERSAO_MCP,
  serverInfo: INFO_MCP,
  description: RECURSO_HOME.description,
  transport: { type: "streamable-http", endpoint: `${URL_BASE_PUBLICA}/mcp` },
  capabilities: CAPACIDADES_MCP,
  authentication: { required: false, schemes: [] },
  resources: [RECURSO_HOME, RECURSO_CARTAO],
};
