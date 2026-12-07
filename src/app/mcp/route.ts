import { z } from "zod";

import { HOME_MARKDOWN } from "@/compartilhado/home-markdown";
import {
  CAPACIDADES_MCP,
  CARTAO_MCP,
  INFO_MCP,
  RECURSO_CARTAO,
  RECURSO_HOME,
  VERSAO_MCP,
  VERSAO_MCP_ANTERIOR,
} from "@/compartilhado/mcp-publico";
import { URL_BASE_PUBLICA } from "@/compartilhado/seo";

const versoes = [VERSAO_MCP, VERSAO_MCP_ANTERIOR] as readonly string[];
const limiteBytes = 16_384;
const origemPublica = new URL(URL_BASE_PUBLICA).origin;
const cabecalhos = { "Cache-Control": "no-store" };

const esquemaRpc = z.object({
  jsonrpc: z.literal("2.0"),
  id: z.union([z.string(), z.int()]).optional(),
  method: z.string(),
  params: z.record(z.string(), z.unknown()).optional(),
});

function erroRpc(id: string | number | null, code: number, message: string, status = 200) {
  return Response.json({ jsonrpc: "2.0", id, error: { code, message } }, { status, headers: cabecalhos });
}

export function GET() {
  return new Response(null, { status: 405, headers: { ...cabecalhos, Allow: "POST, OPTIONS" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin !== null && origin !== origemPublica) {
    return erroRpc(null, -32600, "Invalid Origin", 403);
  }

  const versaoCabecalho = request.headers.get("mcp-protocol-version");
  if (versaoCabecalho !== null && !versoes.includes(versaoCabecalho)) {
    return erroRpc(null, -32600, "Unsupported MCP protocol version", 400);
  }

  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return erroRpc(null, -32600, "Expected application/json", 415);
  }

  let mensagem: unknown;
  const reader = request.body?.getReader();
  if (!reader) return erroRpc(null, -32700, "Parse error", 400);

  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let texto = "";
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > limiteBytes) {
        await reader.cancel();
        return erroRpc(null, -32600, "Request body too large", 413);
      }
      texto += decoder.decode(value, { stream: true });
    }
    mensagem = JSON.parse(texto + decoder.decode());
  } catch {
    return erroRpc(null, -32700, "Parse error", 400);
  } finally {
    reader.releaseLock();
  }

  const rpc = esquemaRpc.safeParse(mensagem);
  if (!rpc.success) return erroRpc(null, -32600, "Invalid Request", 400);

  const { id, method, params } = rpc.data;
  if (id === undefined) return new Response(null, { status: 202, headers: cabecalhos });

  const responder = (result: unknown) =>
    Response.json({ jsonrpc: "2.0", id, result }, { headers: cabecalhos });

  switch (method) {
    case "initialize": {
      const versaoCliente = params?.protocolVersion;
      if (typeof versaoCliente !== "string") {
        return erroRpc(id, -32602, "Expected protocolVersion");
      }
      return responder({
        protocolVersion: versoes.includes(versaoCliente) ? versaoCliente : VERSAO_MCP,
        capabilities: CAPACIDADES_MCP,
        serverInfo: INFO_MCP,
      });
    }
    case "ping":
      return responder({});
    case "resources/list":
      return responder({ resources: [RECURSO_HOME, RECURSO_CARTAO] });
    case "resources/templates/list":
      return responder({ resourceTemplates: [] });
    case "resources/read": {
      const uri = params?.uri;
      if (uri === RECURSO_HOME.uri) {
        return responder({ contents: [{ uri, mimeType: RECURSO_HOME.mimeType, text: HOME_MARKDOWN }] });
      }
      if (uri === RECURSO_CARTAO.uri) {
        return responder({ contents: [{ uri, mimeType: RECURSO_CARTAO.mimeType, text: JSON.stringify(CARTAO_MCP) }] });
      }
      return erroRpc(id, -32602, "Unknown resource URI");
    }
    default:
      return erroRpc(id, -32601, "Method not found");
  }
}
