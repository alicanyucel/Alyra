export interface RenderResult {
  html: string;
  statusCode: number;
  headers: Record<string, string>;
}

export function renderServerPage(html: string, metadata: Record<string, string> = {}): RenderResult {
  const tags = Object.entries(metadata)
    .map(([name, content]) => `<meta name="${escapeHtml(name)}" content="${escapeHtml(content)}">`)
    .join("");
  return {
    html: `<!doctype html><html><head>${tags}</head><body>${html}</body></html>`,
    statusCode: 200,
    headers: { "content-type": "text/html; charset=utf-8" }
  };
}

export interface HydrationPayload {
  state: unknown;
  route: string;
  timestamp: number;
}

export function createHydrationPayload(state: unknown, route: string): HydrationPayload {
  return { state, route, timestamp: Date.now() };
}

export function serializeHydrationPayload(payload: HydrationPayload): string {
  const json = JSON.stringify(payload).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
  return `<script type="application/json" id="alyra-hydration-state">${json}</script>`;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]!);
}
