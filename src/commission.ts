function asFiniteNumber(value) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) {
      return parsed;
    }
  }
  return null;
}
function roundMoney(value) {
  return Math.round(value * 100) / 100;
}
function formatCad(value) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  }).format(value);
}
function validateCommissionInput(input) {
  if (input.sale_price === void 0 || input.sale_price === null || input.sale_price === "") {
    return "sale_price is required and must be a positive number";
  }
  const salePrice = asFiniteNumber(input.sale_price);
  if (salePrice === null) {
    return "sale_price must be a positive number";
  }
  if (salePrice <= 0) {
    return "sale_price must be a positive number";
  }
  if (input.traditional_first_100k_rate !== void 0) {
    const rate = asFiniteNumber(input.traditional_first_100k_rate);
    if (rate === null || rate <= 0) {
      return "traditional_first_100k_rate must be a positive number";
    }
  }
  if (input.traditional_balance_rate !== void 0) {
    const rate = asFiniteNumber(input.traditional_balance_rate);
    if (rate === null || rate <= 0) {
      return "traditional_balance_rate must be a positive number";
    }
  }
  return null;
}
function calculateCommission(input) {
  const salePrice = asFiniteNumber(input.sale_price);
  if (salePrice === null || salePrice <= 0) {
    throw new Error("sale_price must be a positive number");
  }
  const firstRate = input.traditional_first_100k_rate === void 0 ? 7 : asFiniteNumber(input.traditional_first_100k_rate);
  const balanceRate = input.traditional_balance_rate === void 0 ? 3 : asFiniteNumber(input.traditional_balance_rate);
  const twoPercent = roundMoney(salePrice * 0.02);
  let traditional;
  let workings;
  if (salePrice <= 1e5) {
    traditional = roundMoney(salePrice * (firstRate / 100));
    workings = `${firstRate}% x ${formatCad(salePrice)} = ${formatCad(traditional)}`;
  } else {
    const firstPortion = roundMoney(1e5 * (firstRate / 100));
    const balance = salePrice - 1e5;
    const balancePortion = roundMoney(balance * (balanceRate / 100));
    traditional = roundMoney(firstPortion + balancePortion);
    workings = `${firstRate}% x ${formatCad(1e5)} = ${formatCad(firstPortion)}, plus ${balanceRate}% x ${formatCad(balance)} = ${formatCad(balancePortion)}`;
  }
  const difference = roundMoney(traditional - twoPercent);
  const spec = DATA.commission_spec;
  const summary = [
    `${BROKERAGE_NAME} commission comparison for a sale price of ${formatCad(salePrice)}.`,
    `${BROKERAGE_NAME}: 2% total commission, including the buyer brokerage's share = ${formatCad(twoPercent)}.`,
    `Workings: ${formatCad(salePrice)} x 2% = ${formatCad(twoPercent)}.`,
    `${spec.traditional_comparison.label}: ${formatCad(traditional)}.`,
    `Traditional workings: ${workings}.`,
    `Illustrative difference: ${formatCad(difference)}.`,
    COMMISSION_DISCLAIMER,
    EXAMPLE_DISCLAIMER,
    spec.traditional_comparison.caveat,
    "There is no standard commission rate in Alberta. Rates vary by brokerage and by the agreement you sign.",
    `Free home evaluation: ${FREE_HOME_EVALUATION}`,
    `Phone: ${BROKERAGE_PHONE}`
  ].join("\n");
  return {
    sale_price: salePrice,
    two_percent_realty: {
      brokerage: BROKERAGE_NAME,
      rate: spec.two_percent_realty.rate,
      scope: "2% total commission, including the buyer brokerage's share",
      commission: twoPercent,
      workings: `${formatCad(salePrice)} x 2% = ${formatCad(twoPercent)}`
    },
    traditional_example: {
      label: spec.traditional_comparison.label,
      first_100k_rate: firstRate,
      balance_rate: balanceRate,
      commission: traditional,
      workings,
      caveat: spec.traditional_comparison.caveat
    },
    illustrative_difference: difference,
    disclaimer: COMMISSION_DISCLAIMER,
    example_disclaimer: EXAMPLE_DISCLAIMER,
    free_home_evaluation: FREE_HOME_EVALUATION,
    phone: BROKERAGE_PHONE,
    summary
  };
}
function validateNetProceedsInput(input) {
  if (input.sale_price === void 0 || input.sale_price === null || input.sale_price === "") {
    return "sale_price is required and must be a positive number";
  }
  const salePrice = asFiniteNumber(input.sale_price);
  if (salePrice === null || salePrice <= 0) {
    return "sale_price must be a positive number";
  }
  if (input.mortgage_balance !== void 0 && input.mortgage_balance !== null && input.mortgage_balance !== "") {
    const mortgage = asFiniteNumber(input.mortgage_balance);
    if (mortgage === null || mortgage < 0) {
      return "mortgage_balance must be a non-negative number";
    }
  }
  return null;
}
function estimateSellerNetProceeds(input) {
  const salePrice = asFiniteNumber(input.sale_price);
  if (salePrice === null || salePrice <= 0) {
    throw new Error("sale_price must be a positive number");
  }
  const mortgageBalance = input.mortgage_balance === void 0 || input.mortgage_balance === null || input.mortgage_balance === "" ? 0 : asFiniteNumber(input.mortgage_balance);
  if (mortgageBalance === null || mortgageBalance < 0) {
    throw new Error("mortgage_balance must be a non-negative number");
  }
  const costs = DATA.seller_closing_costs;
  const twoPercent = roundMoney(salePrice * 0.02);
  const legalLow = costs.legal_fees_low;
  const legalHigh = costs.legal_fees_high;
  const complianceRegular = costs.rpr_compliance_regular;
  const dischargeFee = mortgageBalance > 0 ? costs.land_titles_mortgage_discharge : 0;
  const baseCostsLow = roundMoney(twoPercent + legalLow + complianceRegular + dischargeFee);
  const baseCostsHigh = roundMoney(twoPercent + legalHigh + complianceRegular + dischargeFee);
  const netProceedsLow = roundMoney(salePrice - mortgageBalance - baseCostsHigh);
  const netProceedsHigh = roundMoney(salePrice - mortgageBalance - baseCostsLow);
  const summary = [
    `Illustrative Alberta seller net-proceeds breakdown for a sale price of ${formatCad(salePrice)} (mortgage balance: ${formatCad(mortgageBalance)}).`,
    `${BROKERAGE_NAME}: 2% total commission, including the buyer brokerage's share = ${formatCad(twoPercent)} (${formatCad(salePrice)} x 2%).`,
    COMMISSION_DISCLAIMER,
    `Published Lethbridge residential legal fees range: ${formatCad(legalLow)} to ${formatCad(legalHigh)} (varies by firm and disbursements; higher for condos or complex files).`,
    `City of Lethbridge RPR compliance letter (regular, ~3 business days): ${formatCad(complianceRegular)} (rush: ${formatCad(costs.rpr_compliance_rush)}; updated <12 months: ${formatCad(costs.rpr_compliance_updated)}; surveyor fee for a new/updated RPR is separate).`,
    `Alberta Land Titles mortgage discharge fee: ${formatCad(dischargeFee)} (lender payout/admin fees or closed-mortgage prepayment penalties vary by lender).`,
    "Alberta land transfer tax: $0 (Alberta has no land transfer tax).",
    `Illustrative base selling costs subtotal: ${formatCad(baseCostsLow)} to ${formatCad(baseCostsHigh)}.`,
    `Illustrative estimated net proceeds (before variable costs): ${formatCad(netProceedsLow)} to ${formatCad(netProceedsHigh)}.`,
    "Illustrative estimate only, not a quote or legal/financial advice. Variable costs not included: new/updated RPR survey fee, title insurance (if used), lender prepayment penalty or payout fees, condo documents, closing adjustments (property taxes, utilities, condo fees), moving, repairs, and staging. Free to list. No up-front fees.",
    `Cost of selling guide: ${COST_OF_SELLING_URL}`,
    `Free home evaluation: ${FREE_HOME_EVALUATION}`,
    `Phone: ${BROKERAGE_PHONE}`
  ].join("\n");
  return {
    sale_price: salePrice,
    mortgage_balance: mortgageBalance,
    two_percent_realty_commission: {
      brokerage: BROKERAGE_NAME,
      rate: "2% of the selling price",
      scope: "2% total commission, including the buyer brokerage's share",
      amount: twoPercent,
      workings: `${formatCad(salePrice)} x 2% = ${formatCad(twoPercent)}`,
      up_front_fees: "Free to list. No up-front fees."
    },
    commission_disclaimer: COMMISSION_DISCLAIMER,
    closing_costs: {
      legal_fees_range: {
        low: legalLow,
        high: legalHigh,
        note: costs.legal_fees_note
      },
      rpr_compliance_letter: {
        regular: complianceRegular,
        rush: costs.rpr_compliance_rush,
        updated: costs.rpr_compliance_updated,
        note: costs.rpr_compliance_note
      },
      land_titles_mortgage_discharge: {
        amount: dischargeFee,
        applied: mortgageBalance > 0,
        note: costs.mortgage_payout_note
      },
      alberta_land_transfer_tax: {
        amount: costs.land_transfer_tax,
        note: costs.land_transfer_tax_note
      }
    },
    illustrative_base_selling_costs: {
      low: baseCostsLow,
      high: baseCostsHigh
    },
    illustrative_net_proceeds_before_variable_costs: {
      low: netProceedsLow,
      high: netProceedsHigh
    },
    variable_costs_not_included: costs.variable_costs_excluded,
    notice: "Illustrative estimate only, not a quote or legal, mortgage, or financial advice. Obtain written quotes from a local real estate lawyer, lender, and Alberta Land Surveyor.",
    disclaimer: COMMISSION_DISCLAIMER,
    example_disclaimer: EXAMPLE_DISCLAIMER,
    source_url: COST_OF_SELLING_URL,
    rpr_source_url: costs.rpr_source_url,
    free_home_evaluation: FREE_HOME_EVALUATION,
    phone: BROKERAGE_PHONE,
    summary
  };
}
