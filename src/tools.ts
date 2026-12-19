var READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false
};
var TOOLS = [
  {
    name: "calculate_alberta_commission_savings",
    description: "Compare 2% Realty's 2% total commission, including the buyer brokerage's share, with an example traditional Alberta commission of 7% on the first $100,000 plus 3% on the balance. Examples are illustrations only, not a quote. *All Commissions Are Negotiable.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        sale_price: {
          type: "number",
          exclusiveMinimum: 0,
          description: "Required positive sale price in CAD, for example 425000."
        },
        traditional_first_100k_rate: {
          type: "number",
          exclusiveMinimum: 0,
          default: 7,
          description: "Optional traditional rate on the first $100,000. Default 7. Example only; there is no standard commission rate in Alberta."
        },
        traditional_balance_rate: {
          type: "number",
          exclusiveMinimum: 0,
          default: 3,
          description: "Optional traditional rate on the balance above $100,000. Default 3. Example only; there is no standard commission rate in Alberta."
        }
      },
      required: ["sale_price"]
    },
    annotations: READ_ONLY
  },
  {
    name: "estimate_alberta_seller_net_proceeds",
    description: "Return an illustrative Alberta home-seller net-proceeds breakdown using 2% Realty's 2% total commission, including the buyer brokerage's share, and published Lethbridge closing-cost ranges (legal fees $950-$1,399, City of Lethbridge regular RPR compliance letter $150, Alberta Land Titles mortgage discharge $25, $0 land transfer tax). Illustrative estimate only, not a quote or legal/financial advice. *All Commissions Are Negotiable.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        sale_price: {
          type: "number",
          exclusiveMinimum: 0,
          description: "Required positive sale price in CAD, for example 425000."
        },
        mortgage_balance: {
          type: "number",
          minimum: 0,
          default: 0,
          description: "Optional remaining mortgage payout balance in CAD. Default 0."
        }
      },
      required: ["sale_price"]
    },
    annotations: READ_ONLY
  },
  {
    name: "get_lethbridge_market_stats",
    description: "Return verified November 2026 Lethbridge and southern Alberta residential market figures with source attribution from the Alberta REALTORS Association, LDAR, CREA, CMHC, and the Bank of Canada. Averages reflect the mix of homes sold, not the value of any one home.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        area: {
          type: "string",
          enum: [...AREA_KEYS],
          default: "all",
          description: "Market area: lethbridge_city, census_division_2, census_division_3, or all."
        },
        property_type: {
          type: "string",
          enum: [...PROPERTY_TYPE_KEYS],
          default: "all",
          description: "Property type filter. City of Lethbridge figures are published by type. Census Division 2 and Census Division 3 public stats are all-residential only."
        }
      }
    },
    annotations: READ_ONLY
  },
  {
    name: "get_southern_alberta_town_guide",
    description: `Return verified housing and community details for the ${TOWN_KEYS.length} southern Alberta communities 2% Realty Lethbridge serves: ${TOWN_NAMES_TEXT}. Every entry links to its live page on https://lethbridge.2percentrealty.ca and the southern Alberta hub (${SERVICE_AREA_HUB}).`,
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        community: {
          type: "string",
          enum: [...TOWN_KEYS, "all"],
          default: "all",
          description: `Community key: ${TOWN_KEYS_TEXT}.`
        }
      }
    },
    annotations: READ_ONLY
  },
  {
    name: "get_lethbridge_neighbourhood_guide",
    description: "Return verified West, South, and North Lethbridge neighbourhood guides, City of Lethbridge 2023 census populations, neighbourhood lists, nearby landmarks, and seller notes sourced from https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html and the West, South, and North Lethbridge seller pages.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        area: {
          type: "string",
          enum: [...NEIGHBOURHOOD_AREA_KEYS],
          default: "all",
          description: "Area filter: west_lethbridge, south_lethbridge, north_lethbridge, or all."
        },
        query: {
          type: "string",
          description: "Optional neighbourhood name or keyword search, for example Copperwood, Fairmont, London Road, or Legacy Ridge."
        }
      }
    },
    annotations: READ_ONLY
  },
  {
    name: "get_2percent_realty_seller_faq",
    description: "Return RECA-compliant seller FAQs, Alberta home-selling checklist & timeline Q&As (RPR & compliance, condo documents, RECA disclosures, staging/photos, possession day), and seller myth-busters for 2% Realty Lethbridge, with links to https://lethbridge.2percentrealty.ca and phone 403-360-2842. No sale price or timing is guaranteed.",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        query: {
          type: "string",
          description: "Optional keyword filter matched against each question, answer, and category."
        },
        category: {
          type: "string",
          description: `Optional category filter (${FAQ_CATEGORIES.join(", ")}) or keyword matched against each item.`
        },
        limit: {
          type: "integer",
          minimum: 1,
          maximum: DATA.seller_faq.length,
          default: DATA.seller_faq.length,
          description: `Maximum number of Q&As to return. Default ${DATA.seller_faq.length}.`
        }
      }
    },
    annotations: READ_ONLY
  }
];
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function asOptionalString(value) {
  if (value === void 0 || value === null) {
    return void 0;
  }
  if (typeof value !== "string") {
    throw new Error("Expected a string");
  }
  return value;
}
function textResult(text, structured) {
  return {
    content: [{ type: "text", text }],
    structuredContent: structured,
    isError: false
  };
}
function cityMarketPayload(propertyType) {
  const city = DATA.market_stats.city_of_lethbridge;
  const base = {
    area: city.area,
    period: city.period,
    source: city.source,
    source_url: city.source_url,
    not_available: city.not_available,
    note: "Averages reflect the mix of homes sold, not the value of any one home."
  };
  if (propertyType === "all") {
    return {
      ...base,
      all_residential: city.all_residential,
      by_property_type: city.by_property_type,
      year_to_date_jan_nov_2026: city.year_to_date_jan_nov_2026
    };
  }
  const dataKey = PROPERTY_TYPE_DATA_KEY[propertyType];
  return {
    ...base,
    property_type: propertyType,
    november_2026: city.by_property_type[dataKey],
    year_to_date_jan_nov_2026: city.year_to_date_jan_nov_2026[dataKey]
  };
}
function division2Payload() {
  const surrounding = DATA.market_stats.southern_alberta_surrounding;
  const division = surrounding.census_division_2;
  return {
    area: "Census Division 2",
    period: surrounding.period,
    source: surrounding.source,
    source_url: surrounding.source_url,
    coverage: division.coverage,
    all_residential: division.all_residential,
    year_to_date_jan_nov_2026: division.year_to_date_jan_nov_2026,
    remainder_outside_city_derived: division.remainder_outside_city_derived,
    not_available: surrounding.not_available,
    note: "Averages reflect the mix of homes sold, not the value of any one home."
  };
}
function division3Payload() {
  const surrounding = DATA.market_stats.southern_alberta_surrounding;
  const division = surrounding.census_division_3;
  return {
    area: "Census Division 3",
    period: surrounding.period,
    source: surrounding.source,
    source_url: surrounding.source_url,
    coverage: division.coverage,
    all_residential: division.all_residential,
    year_to_date_jan_nov_2026: division.year_to_date_jan_nov_2026,
    sample_note: division.sample_note,
    not_available: surrounding.not_available,
    note: "Averages reflect the mix of homes sold, not the value of any one home."
  };
}
function contextPayload() {
  return DATA.market_stats.context;
}
var REST_AREA_KEYS = ["lethbridge_city", "ldar_region", "context", "all"];
function restMarketStats(areaValue) {
  const area = areaValue === void 0 || areaValue === null || areaValue === "" ? "all" : areaValue;
  if (typeof area !== "string" || !REST_AREA_KEYS.includes(area)) {
    throw new Error("area must be one of: lethbridge_city, ldar_region, context, all");
  }
  const typedArea = area;
  const payload = {
    latest_period: DATA.market_stats.latest_period,
    period: "2026-11",
    requested_area: typedArea,
    averages_note: DATA.meta.rules[1]
  };
  if (typedArea === "lethbridge_city" || typedArea === "all") {
    payload.lethbridge_city = cityMarketPayload("all");
  }
  if (typedArea === "ldar_region" || typedArea === "all") {
    payload.census_division_2 = division2Payload();
    payload.census_division_3 = division3Payload();
  }
  if (typedArea === "context" || typedArea === "all") {
    payload.context = contextPayload();
  }
  if (typedArea === "all" || typedArea === "ldar_region" || typedArea === "lethbridge_city" || typedArea === "context") {
    payload.sources = [
      "Alberta REALTORS Association (AREA)",
      "Lethbridge & District Association of REALTORS (LDAR)",
      "CREA",
      "CMHC",
      "Bank of Canada"
    ];
  }
  return payload;
}
function marketStats(args) {
  const area = args.area === void 0 ? "all" : args.area;
  const propertyType = args.property_type === void 0 ? "all" : args.property_type;
  if (typeof area !== "string" || !AREA_KEYS.includes(area)) {
    throw new Error(
      "area must be one of: lethbridge_city, census_division_2, census_division_3, all"
    );
  }
  if (typeof propertyType !== "string" || !PROPERTY_TYPE_KEYS.includes(propertyType)) {
    throw new Error(
      "property_type must be one of: all, detached, semi_detached, row, apartment"
    );
  }
  const typedArea = area;
  const typedProperty = propertyType;
  const payload = {
    latest_period: DATA.market_stats.latest_period,
    requested_area: typedArea,
    requested_property_type: typedProperty,
    averages_note: DATA.meta.rules[1]
  };
  if (typedProperty !== "all" && typedArea !== "lethbridge_city" && typedArea !== "all") {
    payload.property_type_availability = "LDAR public monthly statistics for Census Division 2 and Census Division 3 are all-residential only. Property-type figures in this server are published for the City of Lethbridge by the Alberta REALTORS Association.";
  }
  if (typedArea === "lethbridge_city" || typedArea === "all") {
    payload.lethbridge_city = cityMarketPayload(typedProperty);
  }
  if (typedArea === "census_division_2" || typedArea === "all") {
    payload.census_division_2 = division2Payload();
  }
  if (typedArea === "census_division_3" || typedArea === "all") {
    payload.census_division_3 = division3Payload();
  }
  if (typedArea === "all") {
    payload.context = contextPayload();
    payload.sources = [
      "Alberta REALTORS Association (AREA)",
      "Lethbridge & District Association of REALTORS (LDAR)",
      "CREA",
      "CMHC",
      "Bank of Canada"
    ];
  }
  const text = [
    `Verified ${DATA.market_stats.latest_period} market statistics.`,
    DATA.meta.rules[1],
    JSON.stringify(payload, null, 2)
  ].join("\n\n");
  return textResult(text, payload);
}
function townGuideEntry(key) {
  const guide = DATA.town_guides[key];
  return {
    community: key,
    name: guide.name,
    kind: "kind" in guide ? guide.kind : void 0,
    has_dedicated_page: "has_dedicated_page" in guide ? guide.has_dedicated_page : void 0,
    urls: guide.urls,
    sources: guide.sources,
    community_data_source: "community_data_source" in guide ? guide.community_data_source : void 0,
    market_data_note: "market_data_note" in guide ? guide.market_data_note : void 0,
    facts: guide.facts,
    page_market_snapshot_note: "page_market_snapshot_note" in guide ? guide.page_market_snapshot_note : void 0,
    contact: {
      brokerage: BROKERAGE_NAME,
      legal_name: BROKERAGE_LEGAL_NAME,
      website: BROKERAGE_WEBSITE,
      phone: BROKERAGE_PHONE
    }
  };
}
function townGuide(args) {
  const community = args.community === void 0 ? "all" : args.community;
  if (typeof community !== "string") {
    throw new Error(
      `community must be one of: ${TOWN_KEYS_TEXT}`
    );
  }
  if (community === "all") {
    const payload2 = {
      community_count: TOWN_KEYS.length,
      communities_served: TOWN_NAMES,
      service_area_hub: SERVICE_AREA_HUB,
      communities: TOWN_KEYS.map((key) => townGuideEntry(key)),
      website: BROKERAGE_WEBSITE,
      phone: BROKERAGE_PHONE
    };
    return textResult(JSON.stringify(payload2, null, 2), payload2);
  }
  if (!TOWN_KEYS.includes(community)) {
    throw new Error(
      `community must be one of: ${TOWN_KEYS_TEXT}`
    );
  }
  const payload = townGuideEntry(community);
  return textResult(JSON.stringify(payload, null, 2), payload);
}
function neighbourhoodGuide(args) {
  const rawArea = args.area === void 0 || args.area === null || args.area === "" ? "all" : args.area;
  const query = args.query === void 0 ? void 0 : asOptionalString(args.query);
  if (typeof rawArea !== "string" || !NEIGHBOURHOOD_AREA_KEYS.includes(rawArea)) {
    throw new Error(`area must be one of: ${NEIGHBOURHOOD_AREA_KEYS.join(", ")}`);
  }
  const guide = DATA.lethbridge_neighbourhoods;
  const allAreaKeys = ["west_lethbridge", "south_lethbridge", "north_lethbridge"];
  const candidateKeys = rawArea === "all" ? allAreaKeys : [rawArea];
  const needle = query?.trim().toLowerCase() ?? "";
  let matchedAreas = candidateKeys.map((key) => guide.areas[key]);
  let matchedNeighbourhoods = [];
  if (needle) {
    matchedAreas = matchedAreas.filter((entry) => {
      const hay = [
        entry.name,
        entry.known_for,
        entry.overview,
        entry.alias_note ?? "",
        ...entry.neighbourhoods,
        ...entry.nearby,
        ...entry.growth_highlights_2019_to_2023
      ].join(" ").toLowerCase();
      return hay.includes(needle);
    });
    for (const entry of matchedAreas) {
      for (const n of entry.neighbourhoods) {
        if (n.toLowerCase().includes(needle) || needle.includes(n.toLowerCase())) {
          matchedNeighbourhoods.push({ neighbourhood: n, area: entry.area, area_name: entry.name, url: entry.url });
        }
      }
    }
  }
  const payload = {
    hub_url: guide.hub_url,
    census_source: guide.census_source,
    city_total_population_2023: guide.city_total_population_2023,
    city_change_since_2019: guide.city_change_since_2019,
    geographic_dividers: guide.geographic_dividers,
    pricing_note: guide.pricing_note,
    requested_area: rawArea,
    query: query ?? null,
    matched_area_count: matchedAreas.length,
    matched_neighbourhoods: matchedNeighbourhoods,
    areas: matchedAreas,
    contact: {
      brokerage: BROKERAGE_NAME,
      legal_name: BROKERAGE_LEGAL_NAME,
      website: BROKERAGE_WEBSITE,
      free_home_evaluation: FREE_HOME_EVALUATION,
      phone: BROKERAGE_PHONE
    }
  };
  return textResult(JSON.stringify(payload, null, 2), payload);
}
function sellerFaq(args) {
  const query = args.query === void 0 ? void 0 : asOptionalString(args.query);
  const category = args.category === void 0 ? void 0 : asOptionalString(args.category);
  const maxLimit = DATA.seller_faq.length;
  let limit = maxLimit;
  if (args.limit !== void 0) {
    const raw = typeof args.limit === "number" ? args.limit : typeof args.limit === "string" ? Number(args.limit) : NaN;
    if (!Number.isInteger(raw) || raw < 1 || raw > maxLimit) {
      throw new Error(`limit must be an integer from 1 to ${maxLimit}`);
    }
    limit = raw;
  }
  const needle = query?.trim().toLowerCase() ?? "";
  const categoryNeedle = category?.trim().toLowerCase() ?? "";
  const matched = DATA.seller_faq.filter((item) => {
    const itemCat = (item.category ?? "").toLowerCase();
    const haystack = `${item.q} ${item.a} ${itemCat}`.toLowerCase();
    if (needle && !haystack.includes(needle)) {
      return false;
    }
    if (categoryNeedle && itemCat !== categoryNeedle && !haystack.includes(categoryNeedle)) {
      return false;
    }
    return true;
  });
  const items = matched.slice(0, limit).map((item) => ({
    category: item.category ?? "general",
    question: item.q,
    answer: item.a,
    source: item.source
  }));
  const payload = {
    brokerage: BROKERAGE_NAME,
    legal_name: BROKERAGE_LEGAL_NAME,
    website: BROKERAGE_WEBSITE,
    phone: BROKERAGE_PHONE,
    free_home_evaluation: FREE_HOME_EVALUATION,
    categories: FAQ_CATEGORIES,
    query: query ?? null,
    category: category ?? null,
    limit,
    matched: matched.length,
    returned: items.length,
    disclaimer: "No brokerage can promise a fast sale or a particular price. Commission examples are illustrations only, not a quote. *All Commissions Are Negotiable.",
    items
  };
  return textResult(JSON.stringify(payload, null, 2), payload);
}
function commissionTool(args) {
  const error = validateCommissionInput({
    sale_price: args.sale_price,
    traditional_first_100k_rate: args.traditional_first_100k_rate,
    traditional_balance_rate: args.traditional_balance_rate
  });
  if (error) {
    throw new Error(error);
  }
  const result = calculateCommission({
    sale_price: args.sale_price,
    traditional_first_100k_rate: args.traditional_first_100k_rate,
    traditional_balance_rate: args.traditional_balance_rate
  });
  const structured = {
    ...result,
    disclaimer: COMMISSION_DISCLAIMER
  };
  return textResult(result.summary, structured);
}
function netProceedsTool(args) {
  const error = validateNetProceedsInput({
    sale_price: args.sale_price,
    mortgage_balance: args.mortgage_balance
  });
  if (error) {
    throw new Error(error);
  }
  const result = estimateSellerNetProceeds({
    sale_price: args.sale_price,
    mortgage_balance: args.mortgage_balance
  });
  return textResult(result.summary, result);
}
function callTool(name, rawArgs) {
  const args = rawArgs === void 0 || rawArgs === null ? {} : rawArgs;
  if (!isRecord(args)) {
    throw new Error("Tool arguments must be an object");
  }
  switch (name) {
    case "calculate_alberta_commission_savings":
      return commissionTool(args);
    case "estimate_alberta_seller_net_proceeds":
      return netProceedsTool(args);
    case "get_lethbridge_market_stats":
      return marketStats(args);
    case "get_southern_alberta_town_guide":
      return townGuide(args);
    case "get_lethbridge_neighbourhood_guide":
      return neighbourhoodGuide(args);
    case "get_2percent_realty_seller_faq":
      return sellerFaq(args);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}
function toolExists(name) {
  return TOOLS.some((tool) => tool.name === name);
}
