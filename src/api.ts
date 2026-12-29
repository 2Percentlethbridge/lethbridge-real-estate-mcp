function queryObject(url) {
  const params = {};
  for (const [key, value] of url.searchParams.entries()) {
    params[key] = value;
  }
  return params;
}
function apiError(message, status = 400) {
  return jsonResponse({ error: message }, status);
}
function structuredOrThrow(name, args) {
  const result = callTool(name, args);
  return result.structuredContent ?? {};
}
async function handleCommissionSavings(url) {
  const params = queryObject(url);
  if (!params.sale_price) {
    return apiError("sale_price is required and must be a positive number");
  }
  try {
    const args = {};
    for (const [key, value] of Object.entries(params)) {
      if (["sale_price", "comparison_rate_percent", "first_rate_percent", "balance_rate_percent"].includes(key)) {
        args[key] = value.trim() === "" ? null : Number(value);
      } else {
        args[key] = value;
      }
    }
    if ("first_rate_percent" in args || "balance_rate_percent" in args) {
      args.comparison_tiers = {
        first_rate_percent: args.first_rate_percent,
        balance_rate_percent: args.balance_rate_percent
      };
      delete args.first_rate_percent;
      delete args.balance_rate_percent;
    }
    const result = await callTool("calculate_alberta_commission_savings", args);
    if (result.isError) return apiError(result.content[0].text);
    return jsonResponse(result.structuredContent);
  } catch {
    return apiError("Invalid commission parameters");
  }
}
function handleSellerNetProceeds(url) {
  const params = queryObject(url);
  if (!params.sale_price) {
    return apiError("sale_price is required and must be a positive number");
  }
  try {
    const payload = structuredOrThrow("estimate_alberta_seller_net_proceeds", {
      sale_price: params.sale_price,
      mortgage_balance: params.mortgage_balance
    });
    return jsonResponse(payload);
  } catch (error) {
    return apiError(error instanceof Error ? error.message : "Invalid net proceeds parameters");
  }
}
function handleMarketStats(url) {
  try {
    return jsonResponse(restMarketStats(url.searchParams.get("area") ?? "all"));
  } catch (error) {
    return apiError(error instanceof Error ? error.message : "Invalid market stats parameters");
  }
}
function handleTownGuide(url) {
  try {
    const payload = structuredOrThrow("get_southern_alberta_town_guide", {
      community: url.searchParams.get("community") ?? "all"
    });
    return jsonResponse(payload);
  } catch (error) {
    return apiError(error instanceof Error ? error.message : "Invalid town guide parameters");
  }
}
function handleNeighbourhoodGuide(url) {
  const params = queryObject(url);
  try {
    const args = {};
    if (params.area) {
      args.area = params.area;
    }
    if (params.query) {
      args.query = params.query;
    }
    const payload = structuredOrThrow("get_lethbridge_neighbourhood_guide", args);
    return jsonResponse(payload);
  } catch (error) {
    return apiError(error instanceof Error ? error.message : "Invalid neighbourhood guide parameters");
  }
}
function handleSellerFaq(url) {
  const params = queryObject(url);
  try {
    const args = {};
    if (params.query) {
      args.query = params.query;
    }
    if (params.category) {
      args.category = params.category;
    }
    if (params.limit) {
      args.limit = params.limit;
    }
    const payload = structuredOrThrow("get_2percent_realty_seller_faq", args);
    return jsonResponse(payload);
  } catch (error) {
    return apiError(error instanceof Error ? error.message : "Invalid seller FAQ parameters");
  }
}
