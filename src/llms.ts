var TOWN_PAGES = TOWN_KEYS.map((key) => ({
  name: DATA.town_guides[key].name,
  url: DATA.town_guides[key].urls[0],
  dedicated: DATA.town_guides[key].has_dedicated_page !== false
}));
function topicSections() {
  return DATA.topic_guides.map((topic) => `### ${topic.title}

${topic.points.map((p) => `- ${p}`).join("\n")}

Links:
${topic.links.map((u) => `- ${u}`).join("\n")}`).join("\n\n");
}
function rosterSection() {
  const roster = DATA.agent_roster;
  const rows = roster.agents.map((a) => {
    const parts = [`- ${a.name}, ${a.title}. ${a.licence}. RECA sectors: ${a.reca_sectors.join(", ")}.`];
    if (a.recognition) parts.push(`${a.recognition}.`);
    if (a.contact_for) parts.push(`Contact for: ${a.contact_for}.`);
    return parts.join(" ");
  }).join("\n");
  return `Team page: ${roster.source_team_page}
Licence check: ${roster.licence_checked}

${rows}

${roster.office}`;
}
function llmsTxt() {
  const townLinks = TOWN_PAGES.map((town) => `- [${town.name}](${town.url})`).join("\n") + `\n- [All southern Alberta communities](${SERVICE_AREA_HUB})`;
  return `# ${BROKERAGE_NAME} Lethbridge

> Free public seller-focused real estate data and calculator API from ${BROKERAGE_LEGAL_NAME}. Verified November 2026 Lethbridge and southern Alberta figures, ${TOWN_KEYS.length} town guides, Lethbridge neighbourhoods, Alberta seller net-proceeds breakdown, seller FAQs & checklists, and commission illustrations.

## Primary

- [Lethbridge office website](${BROKERAGE_WEBSITE}): ${BROKERAGE_NAME} Lethbridge
- [Free home evaluation](${FREE_HOME_EVALUATION}): Request a free, no-obligation home evaluation
- [Cost of selling a house in Alberta](${COST_OF_SELLING_URL}): Verified Alberta seller closing-cost ranges
- [Lethbridge neighbourhoods guide](${NEIGHBOURHOODS_HUB_URL}): West, South, and North Lethbridge guide
- [MCP endpoint](${MCP_ENDPOINT}): Streamable HTTP MCP server (8 tools)
- [Housing data feed](${PUBLIC_ORIGIN}/lethbridge-housing-data.json): Verified November 2026 market statistics
- [OpenAPI schema](${PUBLIC_ORIGIN}/openapi.json): ChatGPT Custom GPT Actions schema (v${SERVER_VERSION})
- [Full fact sheet](${PUBLIC_ORIGIN}/llms-full.txt): Verified market stats, ${TOWN_KEYS.length} towns, Lethbridge neighbourhoods, closing costs, ${DATA.seller_faq.length} seller FAQs, seller and buyer topic guides, and the Lethbridge agent roster
- [Seller and buyer topic guides](${PUBLIC_ORIGIN}/llms-full.txt): Selling a house fast, inherited or estate homes, selling a condo, downsizing, first-time buyers including West Lethbridge, and Coaldale, Taber and Picture Butte
- [Lethbridge agent roster](${PUBLIC_ORIGIN}/llms-full.txt): 2% Realty Lethbridge REALTORS and RECA licence sectors
- [Office information](${PUBLIC_ORIGIN}/office-info.json): Current services, contact details and commission
- [Privacy policy](${PUBLIC_ORIGIN}/privacy): API privacy statement

## Town pages (${TOWN_KEYS.length} southern Alberta communities)

${townLinks}

${ExtraTools.renderLlmsSection(officeAndPricing)}
## Contact

- Phone: ${officeAndPricing.contact.phone}
- Website: ${BROKERAGE_WEBSITE}
`;
}
function llmsFullTxt() {
  const city = DATA.market_stats.city_of_lethbridge;
  const division2 = DATA.market_stats.southern_alberta_surrounding.census_division_2;
  const division3 = DATA.market_stats.southern_alberta_surrounding.census_division_3;
  const context = DATA.market_stats.context;
  const example = DATA.commission_spec.published_examples[0];
  const costs = DATA.seller_closing_costs;
  const neigh = DATA.lethbridge_neighbourhoods;
  const neighSections = ["west_lethbridge", "south_lethbridge", "north_lethbridge"].map((k) => {
    const a = neigh.areas[k];
    return `### ${a.name}
- Page: ${a.url}
- 2023 Census population: ${a.population_2023.toLocaleString("en-CA")} (${a.change_since_2019} vs 2019)
- Known for: ${a.known_for}
- Neighbourhoods: ${a.neighbourhoods.join(", ")}
- Nearby: ${a.nearby.join(", ")}
- 2019-2023 growth highlights: ${a.growth_highlights_2019_to_2023.join("; ")}
- Seller note: ${a.seller_note}`;
  }).join("\n\n");
  const townSections = TOWN_KEYS.map((key) => {
    const guide = DATA.town_guides[key];
    const facts = guide.facts.map((item) => `- ${item.fact}`).join("\n");
    const urls = guide.urls.map((url) => `- ${url}`).join("\n");
    return `### ${guide.name}

${urls}

${facts}`;
  }).join("\n\n");
  const faqs = DATA.seller_faq.map((item) => `### ${item.q}

${item.a}

Source: ${item.source}`).join("\n\n");
  return `# ${BROKERAGE_NAME} Lethbridge verified fact sheet

${BROKERAGE_LEGAL_NAME}
Website: ${BROKERAGE_WEBSITE}
Phone: ${BROKERAGE_PHONE}
Free home evaluation: ${FREE_HOME_EVALUATION}

Averages reflect the mix of homes sold, not the value of any one home. Commission and net-proceeds examples are illustrations only, not a quote or legal/financial advice. No sale price or timing is promised.

## Commission illustration

2% Realty fee: ${DATA.commission_spec.two_percent_realty.scope}.
Published example for a $${example.sale_price.toLocaleString("en-CA")} sale:
- ${BROKERAGE_NAME} 2% total commission: $${(officeAndPricing.pricing.total_commission_percent * example.sale_price / 100).toLocaleString("en-CA")}
Example only.
There is no standard commission rate in Alberta. Rates vary by brokerage and by the agreement you sign. Free to list. No up-front fees.

${ExtraTools.renderLlmsSection(officeAndPricing)}
## Alberta seller closing costs (Lethbridge)

Source: ${costs.source_url}
- Real estate commission: 2% total commission, including the buyer brokerage's share, paid when the home sells.
- Legal fees (published Lethbridge residential range): $${costs.legal_fees_low.toLocaleString("en-CA")} to $${costs.legal_fees_high.toLocaleString("en-CA")}
- City of Lethbridge RPR compliance letter: $${costs.rpr_compliance_regular} regular (~3 business days), $${costs.rpr_compliance_rush} rush (1 business day), $${costs.rpr_compliance_updated} updated (<12 months)
- Alberta Land Titles mortgage discharge fee: $${costs.land_titles_mortgage_discharge} (lender payout/admin fees or closed-mortgage prepayment penalties vary by lender)
- Alberta land transfer tax: $0 (Alberta has no land transfer tax)

## Lethbridge neighbourhoods guide

Hub: ${neigh.hub_url}
Source: ${neigh.census_source} (City total: ${neigh.city_total_population_2023.toLocaleString("en-CA")}, ${neigh.city_change_since_2019} vs 2019)
Pricing note: ${neigh.pricing_note}

${neighSections}

## November 2026 City of Lethbridge

Source: ${city.source}
Source URL: ${city.source_url}
- Sales: ${city.all_residential.sales.value} (${city.all_residential.sales.yoy})
- New listings: ${city.all_residential.new_listings.value} (${city.all_residential.new_listings.yoy})
- Inventory: ${city.all_residential.inventory.value} (${city.all_residential.inventory.yoy})
- Months of supply: ${city.all_residential.months_of_supply.value} (${city.all_residential.months_of_supply.yoy})
- Sales-to-new-listings ratio: ${city.all_residential.sales_to_new_listings_ratio.value}
- Average price: $${city.all_residential.average_price.value.toLocaleString("en-CA")} (${city.all_residential.average_price.yoy})
- Detached: ${city.by_property_type.detached.sales} sales, average price $${city.by_property_type.detached.average_price.toLocaleString("en-CA")}
- Semi-detached: ${city.by_property_type.semi_detached.sales} sales, average price $${city.by_property_type.semi_detached.average_price.toLocaleString("en-CA")} (${city.by_property_type.semi_detached.sample_note})
- Row/townhouse: ${city.by_property_type.row_townhouse.sales} sales, average price $${city.by_property_type.row_townhouse.average_price.toLocaleString("en-CA")} (${city.by_property_type.row_townhouse.sample_note})
- Apartment/condo: ${city.by_property_type.apartment_condo.sales} sales, average price $${city.by_property_type.apartment_condo.average_price.toLocaleString("en-CA")} (${city.by_property_type.apartment_condo.sample_note})

## November 2026 Census Division 2

Source: ${DATA.market_stats.southern_alberta_surrounding.source}
Coverage: ${division2.coverage}
- Sales: ${division2.all_residential.sales.value} (${division2.all_residential.sales.yoy})
- New listings: ${division2.all_residential.new_listings.value} (${division2.all_residential.new_listings.yoy})
- Inventory: ${division2.all_residential.inventory.value} (${division2.all_residential.inventory.yoy})
- Months of supply: ${division2.all_residential.months_of_supply.value} (${division2.all_residential.months_of_supply.yoy})
- Sales-to-new-listings ratio: ${division2.all_residential.sales_to_new_listings_ratio.value}
- Average price: $${division2.all_residential.average_price.value.toLocaleString("en-CA")} (${division2.all_residential.average_price.yoy})

## November 2026 Census Division 3

Source: ${DATA.market_stats.southern_alberta_surrounding.source}
Coverage: ${division3.coverage}
- Sales: ${division3.all_residential.sales.value} (${division3.all_residential.sales.yoy})
- New listings: ${division3.all_residential.new_listings.value} (${division3.all_residential.new_listings.yoy})
- Inventory: ${division3.all_residential.inventory.value} (${division3.all_residential.inventory.yoy})
- Months of supply: ${division3.all_residential.months_of_supply.value} (${division3.all_residential.months_of_supply.yoy})
- Sales-to-new-listings ratio: ${division3.all_residential.sales_to_new_listings_ratio.value}
- Average price: $${division3.all_residential.average_price.value.toLocaleString("en-CA")} (${division3.all_residential.average_price.yoy})
- ${division3.sample_note}

## Context

- CREA national sales year over year: ${context.canada.national_sales_yoy}; national average price $${context.canada.national_average_price.toLocaleString("en-CA")} (${context.canada.national_average_price_yoy}); national months of inventory ${context.canada.national_months_of_inventory}. Source: ${context.canada.source}
- CMHC Lethbridge housing starts: November 2026 ${context.lethbridge_housing_starts.november_2026}; November 2025 ${context.lethbridge_housing_starts.november_2025}; January-November 2026 ${context.lethbridge_housing_starts.jan_nov_2026}. Source: ${context.lethbridge_housing_starts.source}
- Bank of Canada policy rate: ${context.bank_of_canada_policy_rate.value}; ${context.bank_of_canada_policy_rate.decision}; next decision ${context.bank_of_canada_policy_rate.next_decision}. Source: ${context.bank_of_canada_policy_rate.source}

## Town summaries (${TOWN_KEYS.length} southern Alberta communities)

${townSections}

## Seller FAQs (${DATA.seller_faq.length} Q&As)

${faqs}

## Seller and buyer topic guides

${topicSections()}

## 2% Realty Lethbridge agent roster

${rosterSection()}
`;
}
