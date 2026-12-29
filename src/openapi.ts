function openApiDocument() {
  return {
    openapi: "3.1.0",
    info: {
      title: "2% Realty Lethbridge Real Estate API",
      version: SERVER_VERSION,
      description: "Read-only public seller-focused real estate data and calculator API from 2 Percent Realty Inc. o/a 2% Realty. Commission and net-proceeds examples are illustrations only, not a quote or legal/financial advice."
    },
    servers: [{ url: PUBLIC_ORIGIN }],
    paths: {
      "/api/commission-savings": {
        get: {
          operationId: "getCommissionSavings",
          summary: "Calculate 2% Realty commission",
          description: "Returns 2% Realty's 2% total commission, including the buyer brokerage's share, with an optional comparison. Example only.",
          parameters: [
            {
              name: "sale_price",
              in: "query",
              required: true,
              description: "Positive sale price in CAD, for example 425000.",
              schema: { type: "number", exclusiveMinimum: 0 }
            },
            {
              name: "comparison_rate_percent",
              in: "query",
              required: false,
              description: "Optional comparison rate as a percentage, for example 4 for 4%.",
              schema: { type: "number", minimum: 0, maximum: 20 }
            },
            {
              name: "first_rate_percent",
              in: "query",
              required: false,
              description: "Optional comparison rate on the first $100,000. Use with balance_rate_percent.",
              schema: { type: "number", minimum: 0, maximum: 20 }
            },
            {
              name: "balance_rate_percent",
              in: "query",
              required: false,
              description: "Optional comparison rate above $100,000. Use with first_rate_percent.",
              schema: { type: "number", minimum: 0, maximum: 20 }
            },
            {
              name: "property_type",
              in: "query",
              required: false,
              schema: { type: "string", enum: ["residential", "agricultural", "commercial"] }
            }
          ],
          responses: {
            "200": {
              description: "Commission comparison illustration",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/CommissionSavings" }
                }
              }
            },
            "400": {
              description: "Invalid sale_price or rate parameters",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            }
          }
        }
      },
      "/api/seller-net-proceeds": {
        get: {
          operationId: "estimateAlbertaSellerNetProceeds",
          summary: "Estimate illustrative Alberta home-seller net proceeds",
          description: "Returns an illustrative Alberta seller net-proceeds breakdown using 2% Realty's 2% total commission, including the buyer brokerage's share, plus published Lethbridge closing-cost ranges (legal fees $950-$1,399, City of Lethbridge regular RPR compliance letter $150, Alberta Land Titles mortgage discharge $25, $0 land transfer tax). Illustrative estimate only, not a quote or legal/financial advice.",
          parameters: [
            {
              name: "sale_price",
              in: "query",
              required: true,
              description: "Positive sale price in CAD, for example 425000.",
              schema: { type: "number", exclusiveMinimum: 0 }
            },
            {
              name: "mortgage_balance",
              in: "query",
              required: false,
              description: "Optional remaining mortgage payout balance in CAD. Default 0.",
              schema: { type: "number", minimum: 0, default: 0 }
            }
          ],
          responses: {
            "200": {
              description: "Illustrative Alberta seller net-proceeds breakdown",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/SellerNetProceeds" }
                }
              }
            },
            "400": {
              description: "Invalid sale_price or mortgage_balance parameter",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            }
          }
        }
      },
      "/api/market-stats": {
        get: {
          operationId: "getMarketStats",
          summary: "Get verified November 2026 Lethbridge and southern Alberta market statistics",
          description: "Returns verified November 2026 figures with source attribution from the Alberta REALTORS Association, LDAR, CREA, CMHC, and the Bank of Canada.",
          parameters: [
            {
              name: "area",
              in: "query",
              required: false,
              description: "Market area: lethbridge_city, ldar_region, context, or all. Default all.",
              schema: {
                type: "string",
                enum: ["lethbridge_city", "ldar_region", "context", "all"],
                default: "all"
              }
            }
          ],
          responses: {
            "200": {
              description: "Verified market statistics",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/MarketStats" }
                }
              }
            },
            "400": {
              description: "Invalid area parameter",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            }
          }
        }
      },
      "/api/town-guide": {
        get: {
          operationId: "getTownGuide",
          summary: "Get verified southern Alberta town and community guides",
          description: `Returns verified housing and community details for the ${TOWN_KEYS.length} southern Alberta communities 2% Realty Lethbridge serves: ${TOWN_NAMES_TEXT}.`,
          parameters: [
            {
              name: "community",
              in: "query",
              required: false,
              description: `Community key: ${TOWN_KEYS_TEXT}. Default all.`,
              schema: {
                type: "string",
                enum: [...TOWN_KEYS, "all"],
                default: "all"
              }
            }
          ],
          responses: {
            "200": {
              description: "Town or community guide",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/TownGuide" }
                }
              }
            },
            "400": {
              description: "Invalid community parameter",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            }
          }
        }
      },
      "/api/neighbourhood-guide": {
        get: {
          operationId: "getLethbridgeNeighbourhoodGuide",
          summary: "Get verified West, South, and North Lethbridge neighbourhood guides",
          description: "Returns City of Lethbridge 2023 census populations, neighbourhood lists, landmarks, and seller notes sourced from https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html and the West, South, and North Lethbridge seller pages.",
          parameters: [
            {
              name: "area",
              in: "query",
              required: false,
              description: "Area filter: west_lethbridge, south_lethbridge, north_lethbridge, or all. Default all.",
              schema: {
                type: "string",
                enum: [...NEIGHBOURHOOD_AREA_KEYS],
                default: "all"
              }
            },
            {
              name: "query",
              in: "query",
              required: false,
              description: "Optional neighbourhood name or keyword search, for example Copperwood, Fairmont, or Legacy Ridge.",
              schema: { type: "string" }
            }
          ],
          responses: {
            "200": {
              description: "Lethbridge neighbourhood guide",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/NeighbourhoodGuide" }
                }
              }
            },
            "400": {
              description: "Invalid area parameter",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            }
          }
        }
      },
      "/api/seller-faq": {
        get: {
          operationId: "getSellerFaq",
          summary: "Get RECA-compliant seller FAQs, Alberta selling checklist, and timeline Q&As",
          description: "Returns seller FAQs, Alberta home-selling checklist & timeline Q&As, and seller myth-busters for 2% Realty Lethbridge. No sale price or timing is guaranteed.",
          parameters: [
            {
              name: "query",
              in: "query",
              required: false,
              description: "Optional keyword filter matched against each question, answer, and category.",
              schema: { type: "string" }
            },
            {
              name: "category",
              in: "query",
              required: false,
              description: `Optional category filter (${FAQ_CATEGORIES.join(", ")}) or keyword.`,
              schema: { type: "string" }
            },
            {
              name: "limit",
              in: "query",
              required: false,
              description: `Maximum number of Q&As to return (1 to ${DATA.seller_faq.length}). Default ${DATA.seller_faq.length}.`,
              schema: { type: "integer", minimum: 1, maximum: DATA.seller_faq.length, default: DATA.seller_faq.length }
            }
          ],
          responses: {
            "200": {
              description: "Seller FAQ results",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/SellerFaq" }
                }
              }
            },
            "400": {
              description: "Invalid query parameters",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ErrorResponse" }
                }
              }
            }
          }
        }
      }
    },
    components: {
      schemas: {
        CommissionSavings: {
          type: "object",
          properties: {
            sale_price: { type: "number" },
            two_percent_realty: { type: "object" },
            comparison: { type: ["object", "null"] },
            illustrative_difference: { type: ["number", "null"] },
            note: { type: "string" },
            example_disclaimer: { type: "string" },
            free_home_evaluation: { type: "string" },
            phone: { type: "string" },
            summary: { type: "string" }
          }
        },
        SellerNetProceeds: {
          type: "object",
          properties: {
            sale_price: { type: "number" },
            mortgage_balance: { type: "number" },
            two_percent_realty_commission: { type: "object" },
            closing_costs: { type: "object" },
            illustrative_base_selling_costs: { type: "object" },
            illustrative_net_proceeds_before_variable_costs: { type: "object" },
            variable_costs_not_included: { type: "array", items: { type: "string" } },
            notice: { type: "string" },
            disclaimer: { type: "string" },
            source_url: { type: "string" },
            free_home_evaluation: { type: "string" },
            phone: { type: "string" },
            summary: { type: "string" }
          }
        },
        MarketStats: {
          type: "object",
          properties: {
            latest_period: { type: "string" },
            period: { type: "string" },
            requested_area: { type: "string" },
            averages_note: { type: "string" }
          }
        },
        TownGuide: {
          type: "object",
          properties: {
            community: { type: "string" },
            name: { type: "string" },
            community_count: { type: "integer" },
            communities_served: { type: "array", items: { type: "string" } },
            urls: { type: "array", items: { type: "string" } },
            facts: { type: "array", items: { type: "object" } }
          }
        },
        NeighbourhoodGuide: {
          type: "object",
          properties: {
            hub_url: { type: "string" },
            census_source: { type: "string" },
            city_total_population_2023: { type: "integer" },
            pricing_note: { type: "string" },
            requested_area: { type: "string" },
            query: { type: ["string", "null"] },
            matched_area_count: { type: "integer" },
            matched_neighbourhoods: { type: "array", items: { type: "object" } },
            areas: { type: "array", items: { type: "object" } }
          }
        },
        SellerFaq: {
          type: "object",
          properties: {
            brokerage: { type: "string" },
            phone: { type: "string" },
            categories: { type: "array", items: { type: "string" } },
            matched: { type: "integer" },
            returned: { type: "integer" },
            disclaimer: { type: "string" },
            items: { type: "array", items: { type: "object" } }
          }
        },
        ErrorResponse: {
          type: "object",
          properties: {
            error: { type: "string" }
          }
        }
      }
    }
  };
}
