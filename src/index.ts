function logRequest(request, path) {
  console.log(
    JSON.stringify({
      message: "incoming request",
      server: SERVER_NAME,
      method: request.method,
      path
    })
  );
}
async function route(request, env, ctx) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (!(path === "/mcp" && request.method === "POST")) logRequest(request, path);
  if (request.method === "OPTIONS") {
    if (path === "/mcp") {
      return handleMcpOptions();
    }
    return optionsResponse();
  }
  if (path === "/mcp") {
    if (request.method === "POST") {
      return handleMcpPost(request, env, ctx);
    }
    if (request.method === "GET") {
      return handleMcpGet(request);
    }
    if (request.method === "DELETE") {
      return handleMcpDelete();
    }
    return jsonResponse({ error: "Method not allowed" }, 405, {
      Allow: "GET, POST, DELETE, OPTIONS"
    });
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonResponse({ error: "Method not allowed" }, 405, {
      Allow: "GET, HEAD, OPTIONS"
    });
  }
  if (path === "/") {
    return textResponse(landingHtml(), 200, "text/html; charset=utf-8", {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/health") {
    return jsonResponse(healthPayload());
  }
  if (path === "/.well-known/mcp/server-card.json") {
    return jsonResponse(serverCard());
  }
  if (path === "/lethbridge-housing-data.json") {
    return jsonResponse(housingDataFeed(), 200, {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/openapi.json") {
    return jsonResponse(openApiDocument(), 200, {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/privacy") {
    return textResponse(privacyHtml(), 200, "text/html; charset=utf-8", {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/office-info.json") {
    return jsonResponse(officeAndPricing, 200, { "Cache-Control": "public, max-age=300" });
  }
  if (path === "/llms.txt") {
    return textResponse(llmsTxt(), 200, "text/plain; charset=utf-8", {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/llms-full.txt") {
    return textResponse(llmsFullTxt(), 200, "text/plain; charset=utf-8", {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/api/commission-savings") {
    return await handleCommissionSavings(url);
  }
  if (path === "/api/seller-net-proceeds") {
    return handleSellerNetProceeds(url);
  }
  if (path === "/api/market-stats") {
    return handleMarketStats(url);
  }
  if (path === "/api/town-guide") {
    return handleTownGuide(url);
  }
  if (path === "/api/neighbourhood-guide") {
    return handleNeighbourhoodGuide(url);
  }
  if (path === "/api/seller-faq") {
    return handleSellerFaq(url);
  }
  return jsonResponse({ error: "Not found" }, 404);
}
var worker = {
  async scheduled(event, env, ctx) {
    if (!env || !env.FEEDBACK_DB) return;
    ctx.waitUntil(ExtraTools.deleteExpiredFeedback(env));
  },
  async fetch(request, env, ctx) {
    try {
      const response = await route(request, env || {}, ctx);
      if (env && env.PREVIEW_NOINDEX === "true") {
        const copy = new Response(response.body, response);
        copy.headers.set("X-Robots-Tag", "noindex, nofollow");
        return copy;
      }
      return response;
    } catch (error) {
      console.error(
        JSON.stringify({
          message: "request failed",
          server: SERVER_NAME,
          error: error instanceof Error ? error.message : String(error)
        })
      );
      return jsonResponse(
        {
          jsonrpc: "2.0",
          id: null,
          error: { code: -32603, message: "Internal error" }
        },
        500
      );
    }
  }
};
export {
  worker as default
};
