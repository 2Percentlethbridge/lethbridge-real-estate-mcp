function landingHtml() {
  const city = DATA.market_stats.city_of_lethbridge.all_residential;
  const example = DATA.commission_spec.published_examples[0];
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${BROKERAGE_NAME} Lethbridge MCP Server</title>
  <meta name="description" content="Free public read-only MCP server for ${BROKERAGE_NAME} Lethbridge with verified November 2026 market stats, ${TOWN_KEYS.length} southern Alberta town guides, Lethbridge neighbourhoods, Alberta seller net-proceeds breakdown, seller FAQs &amp; checklists, and an Alberta commission comparison.">
  <style>${PAGE_CSS}</style>
</head>
<body>
  <header>
    <div class="badge">Free public read-only MCP</div>
    <h1>${BROKERAGE_NAME} Lethbridge Real Estate MCP</h1>
    <p>${BROKERAGE_LEGAL_NAME}. Verified November 2026 Lethbridge and southern Alberta market figures, ${TOWN_KEYS.length} town guides, Lethbridge neighbourhoods, Alberta seller net-proceeds breakdown, seller FAQs &amp; checklists, and an Alberta commission comparison. Server ${SERVER_NAME} ${SERVER_VERSION}.</p>
  </header>
  <main>
    <h2>Connect</h2>
    <p>Point an MCP client at the Streamable HTTP endpoint:</p>
    <pre>${MCP_ENDPOINT}</pre>
    <p>Example MCP client config:</p>
    <pre>{
  "mcpServers": {
    "lethbridge-real-estate": {
      "url": "${MCP_ENDPOINT}"
    }
  }
}</pre>
    <p class="note">Discovery: <a href="${PUBLIC_ORIGIN}/.well-known/mcp/server-card.json">${PUBLIC_ORIGIN}/.well-known/mcp/server-card.json</a> &middot; Health: <a href="${PUBLIC_ORIGIN}/health">${PUBLIC_ORIGIN}/health</a></p>
    <p class="note">
      Housing data: <a href="${PUBLIC_ORIGIN}/lethbridge-housing-data.json">${PUBLIC_ORIGIN}/lethbridge-housing-data.json</a><br>
      OpenAPI: <a href="${PUBLIC_ORIGIN}/openapi.json">${PUBLIC_ORIGIN}/openapi.json</a><br>
      llms.txt: <a href="${PUBLIC_ORIGIN}/llms.txt">${PUBLIC_ORIGIN}/llms.txt</a><br>
      llms-full.txt: <a href="${PUBLIC_ORIGIN}/llms-full.txt">${PUBLIC_ORIGIN}/llms-full.txt</a><br>
      Privacy: <a href="${PUBLIC_ORIGIN}/privacy">${PUBLIC_ORIGIN}/privacy</a>
    </p>

    <h2>Tools (6 seller-focused tools)</h2>
    <div class="card">
      <strong>calculate_alberta_commission_savings</strong> (REST: <code>/api/commission-savings</code>)
      <p>Required <code>sale_price</code>. Optional <code>traditional_first_100k_rate</code> (default 7) and <code>traditional_balance_rate</code> (default 3). Compares ${BROKERAGE_NAME}'s 2% total commission, including the buyer brokerage's share, with an example traditional Alberta structure of 7% on the first $100,000 plus 3% on the balance.</p>
    </div>
    <div class="card">
      <strong>estimate_alberta_seller_net_proceeds</strong> (REST: <code>/api/seller-net-proceeds</code>)
      <p>Required <code>sale_price</code>. Optional <code>mortgage_balance</code> (default 0). Returns an illustrative Alberta seller net-proceeds breakdown combining ${BROKERAGE_NAME}'s 2% total commission with published Lethbridge legal fees ($950-$1,399), City of Lethbridge RPR compliance letter ($150 regular), Alberta Land Titles mortgage discharge ($25), and $0 land transfer tax.</p>
    </div>
    <div class="card">
      <strong>get_lethbridge_market_stats</strong> (REST: <code>/api/market-stats</code>)
      <p>Optional <code>area</code> (<code>lethbridge_city</code>, <code>census_division_2</code>, <code>census_division_3</code>, <code>all</code>) and <code>property_type</code> (<code>all</code>, <code>detached</code>, <code>semi_detached</code>, <code>row</code>, <code>apartment</code>). Returns verified November 2026 figures with source attribution from the Alberta REALTORS Association, LDAR, CREA, CMHC, and the Bank of Canada.</p>
    </div>
    <div class="card">
      <strong>get_southern_alberta_town_guide</strong> (REST: <code>/api/town-guide</code>)
      <p>Optional <code>community</code>: ${TOWN_KEYS_TEXT}. Returns verified housing and community details for ${TOWN_KEYS.length} southern Alberta communities 2% Realty Lethbridge serves (${TOWN_NAMES_TEXT}), with live URLs on <a href="${BROKERAGE_WEBSITE}">${BROKERAGE_WEBSITE}</a>. All communities: <a href="${SERVICE_AREA_HUB}">${SERVICE_AREA_HUB}</a>.</p>
    </div>
    <div class="card">
      <strong>get_lethbridge_neighbourhood_guide</strong> (REST: <code>/api/neighbourhood-guide</code>)
      <p>Optional <code>area</code> (<code>west_lethbridge</code>, <code>south_lethbridge</code>, <code>north_lethbridge</code>, <code>all</code>) and <code>query</code> (neighbourhood name or keyword). Returns verified West, South, and North Lethbridge neighbourhood lists, City of Lethbridge 2023 census populations, landmarks, and seller notes from <a href="${NEIGHBOURHOODS_HUB_URL}">${NEIGHBOURHOODS_HUB_URL}</a>.</p>
    </div>
    <div class="card">
      <strong>get_2percent_realty_seller_faq</strong> (REST: <code>/api/seller-faq</code>)
      <p>Optional <code>query</code>, <code>category</code> (<code>commission_and_fees</code>, <code>full_service_and_myths</code>, <code>selling_checklist</code>, <code>timeline</code>, <code>selling_costs</code>, <code>pricing_and_evaluation</code>), and <code>limit</code> (default ${DATA.seller_faq.length}). Returns RECA-compliant seller Q&amp;As, Alberta selling checklist &amp; timeline guidance, and seller myth-busters. No sale price or timing is guaranteed.</p>
    </div>

    <h2>Commission illustration</h2>
    <p>Published example for a $${example.sale_price.toLocaleString("en-CA")} sale:</p>
    <ul>
      <li>Example traditional 7/3 commission: $${example.traditional_7_3.toLocaleString("en-CA")} (${example.traditional_workings})</li>
      <li>${BROKERAGE_NAME} 2% total commission: $${example.two_percent.toLocaleString("en-CA")}</li>
      <li>Illustrative difference: $${example.difference.toLocaleString("en-CA")}</li>
    </ul>
    <p><strong>${COMMISSION_DISCLAIMER}</strong></p>
    <p>${EXAMPLE_DISCLAIMER} There is no standard commission rate in Alberta. Rates vary by brokerage and by the agreement you sign.</p>
    <p>Free home evaluation: <a href="${FREE_HOME_EVALUATION}">${FREE_HOME_EVALUATION}</a><br>
    Cost of selling guide: <a href="${COST_OF_SELLING_URL}">${COST_OF_SELLING_URL}</a><br>
    Phone: <a href="tel:4033602842">${BROKERAGE_PHONE}</a></p>

    <h2>November 2026 City of Lethbridge snapshot</h2>
    <p>Source: Alberta REALTORS Association, City of Lethbridge Monthly Statistics, November 2026. Averages reflect the mix of homes sold, not the value of any one home.</p>
    <ul>
      <li>Sales: ${city.sales.value} (${city.sales.yoy} year over year)</li>
      <li>New listings: ${city.new_listings.value} (${city.new_listings.yoy})</li>
      <li>Inventory: ${city.inventory.value} (${city.inventory.yoy})</li>
      <li>Months of supply: ${city.months_of_supply.value} (${city.months_of_supply.yoy})</li>
      <li>Sales-to-new-listings ratio: ${city.sales_to_new_listings_ratio.value}</li>
      <li>Average price: $${city.average_price.value.toLocaleString("en-CA")} (${city.average_price.yoy})</li>
    </ul>

    <h2>Office</h2>
    <p>${BROKERAGE_NAME} Lethbridge<br>
    ${BROKERAGE_ADDRESS}<br>
    <a href="${BROKERAGE_WEBSITE}">${BROKERAGE_WEBSITE}</a><br>
    <a href="tel:4033602842">${BROKERAGE_PHONE}</a></p>
  </main>
  <footer>
    ${BROKERAGE_LEGAL_NAME}. ${COMMISSION_DISCLAIMER}.
    <a href="${BROKERAGE_WEBSITE}">lethbridge.2percentrealty.ca</a> &middot; ${BROKERAGE_PHONE}
  </footer>
</body>
</html>`;
}
