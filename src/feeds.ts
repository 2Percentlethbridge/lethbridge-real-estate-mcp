function housingDataFeed() {
  const city = DATA.market_stats.city_of_lethbridge;
  const surrounding = DATA.market_stats.southern_alberta_surrounding;
  const context = DATA.market_stats.context;
  return {
    schema_version: "1.0.0",
    updated_at: "2026-12-19",
    period: "2026-11",
    latest_period: DATA.market_stats.latest_period,
    publisher: {
      name: BROKERAGE_LEGAL_NAME,
      website: BROKERAGE_WEBSITE,
      phone: BROKERAGE_PHONE
    },
    notes: DATA.meta.rules,
    sources: [
      {
        name: "Alberta REALTORS Association (AREA)",
        coverage: "City of Lethbridge",
        period: city.period,
        citation: city.source,
        url: city.source_url
      },
      {
        name: "Lethbridge & District Association of REALTORS (LDAR)",
        coverage: "Census Division 2 and Census Division 3",
        period: surrounding.period,
        citation: surrounding.source,
        url: surrounding.source_url
      },
      {
        name: "CREA",
        coverage: "Canada",
        period: context.period,
        citation: context.canada.source
      },
      {
        name: "CMHC",
        coverage: "Lethbridge housing starts",
        period: context.period,
        citation: context.lethbridge_housing_starts.source
      },
      {
        name: "Bank of Canada",
        coverage: "Policy interest rate",
        period: context.period,
        citation: context.bank_of_canada_policy_rate.source
      }
    ],
    lethbridge_city: cityMarketPayload("all"),
    census_division_2: division2Payload(),
    census_division_3: division3Payload(),
    context: contextPayload(),
    not_available: {
      lethbridge_city: city.not_available,
      southern_alberta_surrounding: surrounding.not_available
    }
  };
}
