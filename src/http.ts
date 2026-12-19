function withCors(headers = {}) {
  const merged = new Headers(headers);
  for (const [key, value] of Object.entries(CORS_HEADERS)) {
    merged.set(key, value);
  }
  return merged;
}
function jsonResponse(body, status = 200, extraHeaders = {}) {
  const headers = withCors({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...Object.fromEntries(new Headers(extraHeaders).entries())
  });
  return new Response(JSON.stringify(body), { status, headers });
}
function textResponse(body, status, contentType, extraHeaders = {}) {
  const headers = withCors({
    "Content-Type": contentType,
    ...Object.fromEntries(new Headers(extraHeaders).entries())
  });
  return new Response(body, { status, headers });
}
function emptyResponse(status, extraHeaders = {}) {
  return new Response(null, { status, headers: withCors(extraHeaders) });
}
function optionsResponse() {
  return emptyResponse(204);
}
