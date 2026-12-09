// InburgeringHub — Cookieless First-Party Analytics Ingestion (Cloudflare Pages Function + D1)
// Privacy guarantees: no cookies, no IP addresses stored, no User-Agent stored, no user text/PII.

const MAX_BODY_BYTES = 2048;
const ALLOWED_ORIGINS = new Set(["https://inburgeringhub.com"]);
const ALLOWED_EVENTS = new Set([
  "page_view",
  "scroll_50",
  "exam_start",
  "exam_complete",
  "pdf_download",
  "ai_grade_submit",
  "outbound_click",
]);
const BOT_UA_RE = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|gtmetrix|pingdom|uptime|bingpreview|facebookexternalhit|whatsapp|telegrambot|discordbot|curl|wget|python|httpclient|bytespider|gptbot|claudebot|perplexity|semrush|ahrefs|mj12bot|dotbot|yandex|petalbot/i;

function cleanStr(val, maxLen) {
  if (val === undefined || val === null) return "";
  return String(val).replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, maxLen);
}

function cleanPath(val, maxLen) {
  const s = cleanStr(val, maxLen);
  if (!s) return "/";
  return s.startsWith("/") ? s : "/" + s;
}

function emptyResp(status) {
  return new Response(null, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

export async function handleEventRequest(request, env) {
  if (request.method === "OPTIONS") {
    return emptyResp(204);
  }
  if (request.method !== "POST") {
    return emptyResp(405);
  }

  const origin = request.headers.get("Origin") || "";
  const secFetchSite = request.headers.get("Sec-Fetch-Site") || "";
  const originOk = ALLOWED_ORIGINS.has(origin) || (env?.ALLOW_DEV_ORIGIN === "1" && /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin));
  if (!originOk && secFetchSite !== "same-origin") {
    return emptyResp(403);
  }

  const ua = request.headers.get("User-Agent") || "";
  if (!ua || BOT_UA_RE.test(ua)) {
    return emptyResp(204);
  }

  const clHeader = Number(request.headers.get("Content-Length") || 0);
  if (Number.isFinite(clHeader) && clHeader > MAX_BODY_BYTES) {
    return emptyResp(413);
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return emptyResp(400);
  }
  if (!raw || raw.length > MAX_BODY_BYTES) {
    return emptyResp(raw ? 413 : 400);
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return emptyResp(400);
  }
  if (!body || typeof body !== "object") {
    return emptyResp(400);
  }

  const event = cleanStr(body.event, 32);
  if (!ALLOWED_EVENTS.has(event)) {
    return emptyResp(400);
  }

  const path = cleanPath(body.path, 120);
  const lang = body.lang === "ru" ? "ru" : "en";
  const variant = cleanStr(body.variant, 64);
  const refHost = cleanStr(body.ref_host, 80).toLowerCase();
  const refPath = refHost === "inburgeringhub.com" ? cleanPath(body.ref_path, 120) : "";
  const utmSource = cleanStr(body.utm_source, 40).toLowerCase();
  const device = body.device === "mobile" ? "mobile" : "desktop";
  const pageId = cleanStr(body.page_id, 16);

  let meta = "";
  if (body.meta && typeof body.meta === "object") {
    const safeMeta = {};
    for (const k of ["exam_type", "mode", "task_id", "task_type", "has_photo", "status", "score_pct", "correct_count", "graded_count", "question_count", "duration_sec"]) {
      const v = body.meta[k];
      if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
        safeMeta[k] = typeof v === "string" ? cleanStr(v, 32) : v;
      }
    }
    const serialized = JSON.stringify(safeMeta);
    if (serialized !== "{}") meta = serialized.slice(0, 160);
  }

  const now = Date.now();
  const day = new Date(now).toISOString().slice(0, 10);
  const country = cleanStr(request.cf?.country || "", 4).toUpperCase();

  if (env?.ANALYTICS_DB) {
    try {
      await env.ANALYTICS_DB.prepare(
        "INSERT INTO events (ts, day, event, path, lang, variant, meta, ref_host, ref_path, utm_source, country, device, page_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      )
        .bind(now, day, event, path, lang, variant, meta, refHost, refPath, utmSource, country, device, pageId)
        .run();
    } catch {
      return emptyResp(500);
    }
  }

  return emptyResp(204);
}

export async function onRequestPost(context) {
  return handleEventRequest(context.request, context.env);
}

export async function onRequestOptions(context) {
  return handleEventRequest(context.request, context.env);
}
