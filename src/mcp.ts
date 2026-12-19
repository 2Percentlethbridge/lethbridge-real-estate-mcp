var PARSE_ERROR = -32700;
var INVALID_REQUEST = -32600;
var METHOD_NOT_FOUND = -32601;
var INVALID_PARAMS = -32602;
var RESOURCE_NOT_FOUND = -32002;
function isRecord2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function rpcError(id, code, message, data) {
  return {
    jsonrpc: "2.0",
    id,
    error: data === void 0 ? { code, message } : { code, message, data }
  };
}
function rpcResult(id, result) {
  return { jsonrpc: "2.0", id, result };
}
function normalizeId(id) {
  if (typeof id === "string" || typeof id === "number" || id === null) {
    return id;
  }
  return null;
}
function negotiateProtocol(requested) {
  if (typeof requested === "string" && SUPPORTED_PROTOCOL_VERSIONS.includes(requested)) {
    return requested;
  }
  return DEFAULT_PROTOCOL_VERSION;
}
function initializeResult(params) {
  const requested = isRecord2(params) ? params.protocolVersion : void 0;
  return {
    protocolVersion: negotiateProtocol(requested),
    capabilities: {
      tools: {},
      resources: {}
    },
    serverInfo: {
      name: SERVER_NAME,
      title: SERVER_TITLE,
      version: SERVER_VERSION
    },
    instructions: `${BROKERAGE_NAME} Lethbridge read-only MCP server. Use the six seller-focused tools for commission illustrations, Alberta seller net-proceeds breakdowns, verified November 2026 market stats, 35 southern Alberta town guides, Lethbridge neighbourhood guides, and RECA-compliant seller FAQs & checklists. Website: ${BROKERAGE_WEBSITE}. Phone: ${BROKERAGE_PHONE}. *All Commissions Are Negotiable. No sale price or timing is guaranteed.`
  };
}
function handleToolsCall(id, params) {
  if (!isRecord2(params) || typeof params.name !== "string") {
    return rpcError(id, INVALID_PARAMS, "tools/call requires a tool name");
  }
  if (!toolExists(params.name)) {
    return rpcError(id, INVALID_PARAMS, `Unknown tool: ${params.name}`);
  }
  try {
    const result = callTool(params.name, params.arguments);
    return rpcResult(id, result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid tool arguments";
    if (message.startsWith("Unknown tool:")) {
      return rpcError(id, INVALID_PARAMS, message);
    }
    return rpcError(id, INVALID_PARAMS, message);
  }
}
function handleResourcesRead(id, params) {
  if (!isRecord2(params) || typeof params.uri !== "string") {
    return rpcError(id, INVALID_PARAMS, "resources/read requires a uri");
  }
  try {
    const contents = readResource(params.uri);
    return rpcResult(id, { contents: [contents] });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Resource not found";
    return rpcError(id, RESOURCE_NOT_FOUND, "Resource not found", { uri: params.uri, detail: message });
  }
}
function dispatch(message) {
  if (message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return rpcError(normalizeId(message.id), INVALID_REQUEST, "Invalid JSON-RPC request");
  }
  const isNotification = message.id === void 0;
  const id = normalizeId(message.id ?? null);
  const method = message.method;
  if (isNotification) {
    return null;
  }
  switch (method) {
    case "initialize":
      return rpcResult(id, initializeResult(message.params));
    case "ping":
      return rpcResult(id, {});
    case "tools/list":
      return rpcResult(id, { tools: TOOLS });
    case "tools/call":
      return handleToolsCall(id, message.params);
    case "resources/list":
      return rpcResult(id, { resources: RESOURCES });
    case "resources/read":
      return handleResourcesRead(id, message.params);
    case "notifications/initialized":
      return rpcResult(id, {});
    default:
      return rpcError(id, METHOD_NOT_FOUND, `Method not found: ${method}`);
  }
}
function sessionHeaders(protocolVersion) {
  return {
    "Mcp-Session-Id": crypto.randomUUID(),
    "MCP-Protocol-Version": protocolVersion
  };
}
async function handleMcpPost(request) {
  let parsed;
  try {
    parsed = await request.json();
  } catch {
    return jsonResponse(rpcError(null, PARSE_ERROR, "Parse error"), 400);
  }
  const messages = Array.isArray(parsed) ? parsed : [parsed];
  if (messages.length === 0) {
    return jsonResponse(rpcError(null, INVALID_REQUEST, "Invalid JSON-RPC request"), 400);
  }
  if (!Array.isArray(parsed) && isRecord2(parsed) && parsed.method === "initialize" && Array.isArray(parsed)) {
    return jsonResponse(rpcError(normalizeId(parsed.id), INVALID_REQUEST, "initialize must not be batched"), 400);
  }
  if (Array.isArray(parsed) && parsed.some((item) => isRecord2(item) && item.method === "initialize")) {
    return jsonResponse(
      rpcError(null, INVALID_REQUEST, "initialize must not be batched"),
      400
    );
  }
  const responses = [];
  let sawRequest = false;
  let protocolVersion = DEFAULT_PROTOCOL_VERSION;
  let issuedSession = false;
  for (const item of messages) {
    if (!isRecord2(item)) {
      sawRequest = true;
      responses.push(rpcError(null, INVALID_REQUEST, "Invalid JSON-RPC request"));
      continue;
    }
    const result = dispatch(item);
    if (result === null) {
      continue;
    }
    sawRequest = true;
    responses.push(result);
    if (item.method === "initialize" && "result" in result) {
      const init = result.result;
      protocolVersion = init.protocolVersion;
      issuedSession = true;
    }
  }
  if (!sawRequest) {
    return emptyResponse(202);
  }
  const extra = issuedSession ? sessionHeaders(protocolVersion) : {
    "MCP-Protocol-Version": request.headers.get("MCP-Protocol-Version") ?? protocolVersion
  };
  const body = Array.isArray(parsed) ? responses : responses[0];
  return jsonResponse(body, 200, extra);
}
function handleMcpGet(_request) {
  const stream = [
    ": lethbridge-real-estate-mcp streamable-http",
    "retry: 15000",
    ""
  ].join("\n");
  return textResponse(stream, 200, "text/event-stream; charset=utf-8", {
    "Cache-Control": "no-cache",
    Connection: "keep-alive"
  });
}
function handleMcpDelete() {
  return emptyResponse(200);
}
function handleMcpOptions() {
  return emptyResponse(204);
}
