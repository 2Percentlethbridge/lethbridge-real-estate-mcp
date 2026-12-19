function healthPayload() {
  return {
    status: "ok",
    server: SERVER_NAME,
    version: SERVER_VERSION
  };
}
function serverCard() {
  return {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.1.0",
    protocolVersion: DEFAULT_PROTOCOL_VERSION,
    protocolVersions: [...SUPPORTED_PROTOCOL_VERSIONS],
    serverInfo: {
      name: SERVER_NAME,
      title: SERVER_TITLE,
      version: SERVER_VERSION
    },
    description: "Free public read-only MCP server for 2% Realty Lethbridge with verified November 2026 market stats, 35 southern Alberta town guides, Lethbridge neighbourhoods, Alberta seller net-proceeds breakdown, seller FAQs & checklist, and an Alberta commission comparison.",
    documentationUrl: PUBLIC_ORIGIN,
    websiteUrl: BROKERAGE_WEBSITE,
    transport: {
      type: "streamable-http",
      endpoint: MCP_ENDPOINT
    },
    capabilities: {
      tools: {},
      resources: {}
    },
    authentication: {
      required: false,
      schemes: []
    },
    instructions: `${BROKERAGE_NAME} Lethbridge. Phone ${BROKERAGE_PHONE}. *All Commissions Are Negotiable.`,
    tools: TOOLS.map((tool) => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema
    })),
    resources: RESOURCES
  };
}
