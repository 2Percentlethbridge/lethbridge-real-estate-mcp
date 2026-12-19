var SERVER_NAME = "lethbridge-real-estate-mcp";
var SERVER_VERSION = "1.1.0";
var SERVER_TITLE = "2% Realty Lethbridge Real Estate MCP";
var PUBLIC_ORIGIN = "https://lethbridge-real-estate-mcp.lethbridge.workers.dev";
var MCP_ENDPOINT = `${PUBLIC_ORIGIN}/mcp`;
var BROKERAGE_NAME = "2% Realty";
var BROKERAGE_LEGAL_NAME = "2 Percent Realty Inc. o/a 2% Realty";
var BROKERAGE_OFFICE = "2% Realty Lethbridge";
var BROKERAGE_ADDRESS = "469 40 St S, Lethbridge, AB T1J 4M1";
var BROKERAGE_PHONE = "403-360-2842";
var BROKERAGE_EMAIL = "lethbridge@2percentrealty.ca";
var BROKERAGE_WEBSITE = "https://lethbridge.2percentrealty.ca";
var FREE_HOME_EVALUATION = "https://lethbridge.2percentrealty.ca/free-home-evaluation.html";
var COST_OF_SELLING_URL = "https://lethbridge.2percentrealty.ca/blog-cost-of-selling-a-house-alberta.html";
var NEIGHBOURHOODS_HUB_URL = "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html";
var COMMISSION_DISCLAIMER = "*All Commissions Are Negotiable";
var EXAMPLE_DISCLAIMER = "Examples are illustrations only, not a quote.";
var SUPPORTED_PROTOCOL_VERSIONS = ["2025-03-26", "2024-11-05"];
var DEFAULT_PROTOCOL_VERSION = "2025-03-26";
var CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, MCP-Protocol-Version",
  "Access-Control-Max-Age": "86400"
};
