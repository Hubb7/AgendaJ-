import { CARTAO_MCP } from "@/compartilhado/mcp-publico";

export const dynamic = "force-static";

export function GET() {
  return Response.json(CARTAO_MCP, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
