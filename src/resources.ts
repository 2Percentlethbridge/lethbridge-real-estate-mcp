var RESOURCES = [
  {
    uri: "lethbridge://brokerage",
    name: "brokerage",
    description: "2% Realty Lethbridge office contact details.",
    mimeType: "application/json"
  },
  {
    uri: "lethbridge://market-stats",
    name: "market-stats",
    description: "Verified November 2026 Lethbridge and southern Alberta market statistics.",
    mimeType: "application/json"
  },
  {
    uri: "lethbridge://town-guides",
    name: "town-guides",
    description: "Verified southern Alberta town and community guides with live URLs.",
    mimeType: "application/json"
  },
  {
    uri: "lethbridge://seller-faq",
    name: "seller-faq",
    description: "RECA-compliant seller questions and answers for 2% Realty Lethbridge.",
    mimeType: "application/json"
  },
  {
    uri: "lethbridge://commission-comparison",
    name: "commission-comparison",
    description: "2% Realty commission details.",
    mimeType: "application/json"
  }
];
function readResource(uri) {
  switch (uri) {
    case "lethbridge://brokerage":
      return {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(
          {
            name: BROKERAGE_NAME,
            legal_name: BROKERAGE_LEGAL_NAME,
            office: BROKERAGE_OFFICE,
            address: BROKERAGE_ADDRESS,
            phone: BROKERAGE_PHONE,
            email: BROKERAGE_EMAIL,
            website: BROKERAGE_WEBSITE,
            free_home_evaluation: FREE_HOME_EVALUATION
          },
          null,
          2
        )
      };
    case "lethbridge://market-stats":
      return {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(callTool("get_lethbridge_market_stats", { area: "all" }).structuredContent, null, 2)
      };
    case "lethbridge://town-guides":
      return {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(callTool("get_southern_alberta_town_guide", { community: "all" }).structuredContent, null, 2)
      };
    case "lethbridge://seller-faq":
      return {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(callTool("get_2percent_realty_seller_faq", { limit: 14 }).structuredContent, null, 2)
      };
    case "lethbridge://commission-comparison":
      return {
        uri,
        mimeType: "application/json",
        text: JSON.stringify(
          {
            currency: officeAndPricing.pricing.currency,
            total_commission_percent: officeAndPricing.pricing.total_commission_percent,
            scope: officeAndPricing.pricing.scope,
            up_front_fees: officeAndPricing.pricing.up_front,
            payment: officeAndPricing.pricing.payment,
            sources: officeAndPricing.pricing.sources,
            example_disclaimer: EXAMPLE_DISCLAIMER,
            free_home_evaluation: FREE_HOME_EVALUATION,
            phone: BROKERAGE_PHONE
          },
          null,
          2
        )
      };
    default:
      throw new Error(`Resource not found: ${uri}`);
  }
}
