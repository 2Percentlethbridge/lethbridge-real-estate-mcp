// Local smoke test: builds nothing itself; run `npm test`. Loads dist/worker.js and checks MCP + read-only endpoints.
import assert from "node:assert/strict";

const worker = (await import("../dist/worker.js")).default;
const base = "https://lethbridge-real-estate-mcp.lethbridge.workers.dev";
const headers = { "content-type": "application/json", accept: "application/json, text/event-stream" };
const rpc = (body) => worker.fetch(new Request(`${base}/mcp`, { method: "POST", headers, body: JSON.stringify(body) }));

const init = await rpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "smoke", version: "1.1" } } });
assert.equal(init.status, 200);
const initJson = await init.json();
assert.equal(initJson.result.protocolVersion, "2025-03-26");
assert.equal(initJson.result.serverInfo.version, "1.1.0");

const list = await (await rpc({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} })).json();
const names = list.result.tools.map((t) => t.name).sort();
assert.deepEqual(names, [
  "calculate_alberta_commission_savings",
  "estimate_alberta_seller_net_proceeds",
  "get_2percent_realty_seller_faq",
  "get_lethbridge_market_stats",
  "get_lethbridge_neighbourhood_guide",
  "get_southern_alberta_town_guide"
]);

const call = async (name, args) => (await rpc({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name, arguments: args } })).json();

// 1. Commission savings
const savings = await call("calculate_alberta_commission_savings", { sale_price: 500000 });
const text = savings.result.content[0].text;
assert.match(text, /2% total commission, including the buyer brokerage's share/);
const lines = text.split("\n");
const diff = lines.findIndex((l) => l.startsWith("Illustrative difference:"));
assert.equal(lines[diff + 1], "*All Commissions Are Negotiable");

// 2. Alberta seller net proceeds
const net = await call("estimate_alberta_seller_net_proceeds", { sale_price: 425000, mortgage_balance: 200000 });
assert.ok(!net.error && !net.result.isError);
const netLines = net.result.content[0].text.split("\n");
const commLine = netLines.findIndex((l) => l.includes("2% total commission, including the buyer brokerage's share"));
assert.equal(netLines[commLine + 1], "*All Commissions Are Negotiable");
assert.equal(net.result.structuredContent.two_percent_realty_commission.amount, 8500);
assert.equal(net.result.structuredContent.closing_costs.legal_fees_range.low, 950);
assert.equal(net.result.structuredContent.closing_costs.legal_fees_range.high, 1399);
assert.equal(net.result.structuredContent.closing_costs.rpr_compliance_letter.regular, 150);
assert.equal(net.result.structuredContent.closing_costs.land_titles_mortgage_discharge.amount, 25);
assert.equal(net.result.structuredContent.illustrative_base_selling_costs.low, 9625);
assert.equal(net.result.structuredContent.illustrative_base_selling_costs.high, 10074);

// 3. Market stats
const stats = await call("get_lethbridge_market_stats", {});
assert.ok(!stats.error && !stats.result.isError);

// 4. Town guide (strictly 35 communities, zero Bow Island)
const townTool = list.result.tools.find((t) => t.name === "get_southern_alberta_town_guide");
const townEnum = townTool.inputSchema.properties.community.enum;
assert.equal(townEnum.length, 36, "35 serviced communities + all");
assert.ok(!townEnum.includes("bow_island"), "bow_island must be removed");
for (const key of ["lethbridge", "nobleford", "fort_macleod", "cardston", "pincher_creek", "magrath", "grassy_lake", "all"]) {
  assert.ok(townEnum.includes(key), "town enum missing " + key);
}
for (const key of ["fort_macleod", "cardston", "pincher_creek", "magrath", "grassy_lake", "all"]) {
  const r = await call("get_southern_alberta_town_guide", { community: key });
  assert.ok(!r.error && !r.result.isError, "town guide " + key + " failed");
  if (key === "all") assert.equal(r.result.structuredContent.community_count, 35);
  else assert.equal(r.result.structuredContent.community, key);
}

// 5. Lethbridge neighbourhood guide
const neighAll = await call("get_lethbridge_neighbourhood_guide", {});
assert.ok(!neighAll.error && !neighAll.result.isError);
assert.equal(neighAll.result.structuredContent.matched_area_count, 3);
const neighWest = await call("get_lethbridge_neighbourhood_guide", { area: "west_lethbridge" });
assert.equal(neighWest.result.structuredContent.areas[0].population_2023, 43793);
const neighQuery = await call("get_lethbridge_neighbourhood_guide", { query: "Fairmont" });
assert.equal(neighQuery.result.structuredContent.areas[0].area, "south_lethbridge");

// 6. Seller FAQ (22 items including checklist, timeline, myth-busters)
const faqAll = await call("get_2percent_realty_seller_faq", {});
assert.ok(!faqAll.error && !faqAll.result.isError);
assert.equal(faqAll.result.structuredContent.returned, 22);
const faqChecklist = await call("get_2percent_realty_seller_faq", { category: "selling_checklist" });
assert.ok(faqChecklist.result.structuredContent.returned >= 3);
const faqTimeline = await call("get_2percent_realty_seller_faq", { category: "timeline" });
assert.ok(faqTimeline.result.structuredContent.returned >= 2);

// REST & public endpoints
for (const p of [
  "/",
  "/health",
  "/.well-known/mcp/server-card.json",
  "/lethbridge-housing-data.json",
  "/openapi.json",
  "/llms.txt",
  "/llms-full.txt",
  "/privacy",
  "/api/commission-savings?sale_price=425000",
  "/api/seller-net-proceeds?sale_price=425000&mortgage_balance=200000",
  "/api/market-stats",
  "/api/town-guide?community=fort_macleod",
  "/api/neighbourhood-guide?area=west_lethbridge",
  "/api/seller-faq?category=selling_checklist"
]) {
  const r = await worker.fetch(new Request(base + p));
  assert.equal(r.status, 200, p);
  const body = await r.text();
  assert.doesNotMatch(body, /Bow Island/i, p + " mentions Bow Island");
  assert.doesNotMatch(body, /Medicine Hat/i, p + " mentions Medicine Hat");
  assert.doesNotMatch(body, /\b(GST|HST)\b/i, p + " mentions GST/HST");
  assert.doesNotMatch(body, /406[-.\s]?\d{3}[-.\s]?\d{4}/, p + " has 406 phone");
}
const openapi = await (await worker.fetch(new Request(base + "/openapi.json"))).json();
assert.equal(openapi.info.version, "1.1.0");
assert.ok(openapi.paths["/api/seller-net-proceeds"]);
assert.ok(openapi.paths["/api/neighbourhood-guide"]);

console.log("smoke test passed (v1.1.0, 6 tools, 35 communities, 22 FAQs, 0 Bow Island, 0 Medicine Hat, 0 GST/HST)");
