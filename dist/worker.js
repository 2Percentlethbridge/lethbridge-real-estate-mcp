/* lethbridge-real-estate-mcp v1.3.0 - self-contained Cloudflare Worker ES module */

// src/constants.ts
var SERVER_NAME = "lethbridge-real-estate-mcp";
var SERVER_VERSION = "1.3.0";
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

// src/http.ts
function withCors(headers = {}) {
  const merged = new Headers(headers);
  for (const [key, value] of Object.entries(CORS_HEADERS)) {
    merged.set(key, value);
  }
  return merged;
}
function jsonResponse(body, status = 200, extraHeaders = {}) {
  const headers = withCors({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...Object.fromEntries(new Headers(extraHeaders).entries())
  });
  return new Response(JSON.stringify(body), { status, headers });
}
function textResponse(body, status, contentType, extraHeaders = {}) {
  const headers = withCors({
    "Content-Type": contentType,
    ...Object.fromEntries(new Headers(extraHeaders).entries())
  });
  return new Response(body, { status, headers });
}
function emptyResponse(status, extraHeaders = {}) {
  return new Response(null, { status, headers: withCors(extraHeaders) });
}
function optionsResponse() {
  return emptyResponse(204);
}

// data/verified-data.json
var verifiedData = {
    "meta": {
      "title": "Lethbridge Real Estate Market Data & Commission Calculator MCP - verified data pack",
      "prepared": "2026-12-19 (America/Denver)",
      "brokerage": {
        "name": "2% Realty",
        "legal_name": "2 Percent Realty Inc. o/a 2% Realty",
        "office": "2% Realty Lethbridge",
        "address": "469 40 St S, Lethbridge, AB T1J 4M1",
        "phone": "403-360-2842",
        "email": "lethbridge@2percentrealty.ca",
        "website": "https://lethbridge.2percentrealty.ca",
        "free_home_evaluation": "https://lethbridge.2percentrealty.ca/free-home-evaluation.html"
      },
      "rules": [
        "Every figure below is copied from the cited verified source; none are estimated.",
        "Averages reflect the mix of homes sold, not the value of any one home.",
        "Commission examples are illustrations only, not a quote."
      ]
    },
    "market_stats": {
      "latest_period": "November 2026",
      "city_of_lethbridge": {
        "area": "City of Lethbridge only",
        "period": "November 2026",
        "source": "Alberta REALTORS Association (AREA), City of Lethbridge Monthly Statistics, November 2026 (Pillar 9 MLS data), last modified Dec 11, 2026, retrieved Dec 16, 2026",
        "source_url": "https://albertarealtor.ca/hubfs/City%20of%20Lethbridge%20-%200203%20-%20Public%5B28%5D.pdf?hsLang=en",
        "all_residential": {
          "sales": {
            "value": 125,
            "yoy": "-5.3%"
          },
          "new_listings": {
            "value": 160,
            "yoy": "+21.2%"
          },
          "inventory": {
            "value": 399,
            "yoy": "+49.4%"
          },
          "months_of_supply": {
            "value": 3.19,
            "yoy": "+57.8%"
          },
          "sales_to_new_listings_ratio": {
            "value": "78%"
          },
          "average_price": {
            "value": 425666,
            "yoy": "-3.0%"
          }
        },
        "by_property_type": {
          "detached": {
            "sales": 90,
            "average_price": 478834,
            "average_price_yoy": "-0.8%",
            "months_of_supply": 3.08
          },
          "semi_detached": {
            "sales": 5,
            "average_price": 353800,
            "average_price_yoy": "-4.6%",
            "months_of_supply": 5.2,
            "sample_note": "very small sample"
          },
          "row_townhouse": {
            "sales": 15,
            "average_price": 349847,
            "average_price_yoy": "+11.0%",
            "months_of_supply": 3.73,
            "sample_note": "small sample"
          },
          "apartment_condo": {
            "sales": 15,
            "average_price": 206433,
            "average_price_yoy": "-22.4%",
            "months_of_supply": 2.67,
            "sample_note": "small sample"
          }
        },
        "year_to_date_jan_nov_2026": {
          "total_residential": {
            "sales": 1674,
            "sales_yoy": "-9%",
            "average_price": 445992,
            "average_price_yoy": "+6%"
          },
          "new_listings": {
            "value": 2243,
            "yoy": "+3%"
          },
          "months_of_supply": {
            "value": 2.35,
            "yoy": "+34%"
          },
          "detached": {
            "sales": 1218,
            "sales_yoy": "-8%",
            "average_price": 495703,
            "average_price_yoy": "+6%"
          },
          "semi_detached": {
            "sales": 120,
            "sales_yoy": "0%",
            "average_price": 366667,
            "average_price_yoy": "+3%"
          },
          "row_townhouse": {
            "sales": 187,
            "sales_yoy": "-12%",
            "average_price": 327814,
            "average_price_yoy": "+3%"
          },
          "apartment_condo": {
            "sales": 149,
            "sales_yoy": "-19%",
            "average_price": 251830,
            "average_price_yoy": "+1%"
          }
        },
        "not_available": [
          "median price",
          "days on market"
        ]
      },
      "southern_alberta_surrounding": {
        "period": "November 2026",
        "source": "Lethbridge & District Association of REALTORS (LDAR), Public-Stats-November-2026.pdf (Pillar 9 MLS data), posted Dec 13, 2026, retrieved Dec 16, 2026",
        "source_url": "https://ldar.ca/wp-content/uploads/Public-Stats-November-2026.pdf",
        "census_division_2": {
          "coverage": "Includes the City of Lethbridge plus Lethbridge County (Coaldale, Coalhurst, Nobleford, Picture Butte), MD of Taber (Taber, Vauxhall), Newell County and Warner County (Raymond, Stirling). Not 'surrounding towns only'.",
          "all_residential": {
            "sales": {
              "value": 190,
              "yoy": "-10.4%"
            },
            "new_listings": {
              "value": 238,
              "yoy": "+29.3%"
            },
            "inventory": {
              "value": 664,
              "yoy": "+38.0%"
            },
            "months_of_supply": {
              "value": 3.49,
              "yoy": "+54.0%"
            },
            "sales_to_new_listings_ratio": {
              "value": "80%"
            },
            "average_price": {
              "value": 425110,
              "yoy": "-1.3%"
            }
          },
          "year_to_date_jan_nov_2026": {
            "sales": 2480,
            "sales_yoy": "-8%",
            "average_price": 440879,
            "average_price_yoy": "+5%",
            "new_listings": 3416,
            "new_listings_yoy": "+4%",
            "months_of_supply": 2.63,
            "months_of_supply_yoy": "+24%"
          },
          "remainder_outside_city_derived": {
            "sales": 68,
            "new_listings": 85,
            "inventory": 264,
            "note": "Derived in the Market Report Guy package by subtracting the published city table from the Division 2 table; counts only, no counties-only average price is published."
          }
        },
        "census_division_3": {
          "coverage": "Does not include the City of Lethbridge. Cardston County (Cardston, Magrath), Pincher Creek (Pincher Creek) and Willow Creek (Claresholm, Fort Macleod, Nanton).",
          "all_residential": {
            "sales": {
              "value": 29,
              "yoy": "-6.5%"
            },
            "new_listings": {
              "value": 26,
              "yoy": "-16.1%"
            },
            "inventory": {
              "value": 122,
              "yoy": "+5.2%"
            },
            "months_of_supply": {
              "value": 4.21,
              "yoy": "+12.4%"
            },
            "sales_to_new_listings_ratio": {
              "value": "112%"
            },
            "average_price": {
              "value": 419393,
              "yoy": "-10.3%"
            }
          },
          "year_to_date_jan_nov_2026": {
            "sales": 366,
            "sales_yoy": "-9%",
            "average_price": 416684,
            "average_price_yoy": "+1%"
          },
          "sample_note": "29 sales is a small sample; the single-month average can swing with the mix of homes sold."
        },
        "not_available": [
          "median price",
          "days on market",
          "town-only figures for Coaldale, Coalhurst, Taber, Raymond, Picture Butte, Nobleford (LDAR does not publish them separately)"
        ]
      },
      "context": {
        "period": "November 2026 releases",
        "canada": {
          "national_sales_yoy": "-8.3%",
          "national_average_price": 662124,
          "national_average_price_yoy": "-2.8%",
          "national_months_of_inventory": 5.3,
          "source": "CREA, Dec 15, 2026"
        },
        "lethbridge_housing_starts": {
          "november_2026": 10,
          "november_2025": 23,
          "jan_nov_2026": 670,
          "source": "CMHC monthly housing-starts tables, published Dec 15, 2026"
        },
        "bank_of_canada_policy_rate": {
          "value": "2.75%",
          "decision": "raised 0.25 percentage points on Dec 9, 2026",
          "next_decision": "January 27, 2027",
          "source": "Bank of Canada key interest rate page, retrieved Dec 16, 2026"
        }
      },
      "data_discrepancy_note": "The live /sell-your-home-lethbridge.html market snapshot cites LDAR November 2026 city figures (122 sales, $425,892 average, 400 inventory, 3.28 months of supply). Market Report Guy uses AREA for the city (125 sales, $425,666, 399, 3.19), as in October. This pack uses the Market Report Guy figures; the MCP should not mix the two."
    },
    "town_guides": {
      "lethbridge": {
        "name": "Lethbridge",
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge.html",
          "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge.html",
            "label": "Sell Your Home in Lethbridge",
            "fetched": "2026-12-19",
            "http_status": 200
          },
          {
            "url": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html",
            "label": "Lethbridge Neighbourhoods Guide",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "facts": [
          {
            "fact": "Population about 98,400 (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge.html"
          },
          {
            "fact": "City of Lethbridge 2023 municipal census total: 106,550, up 4.99% since 2019.",
            "source": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html"
          },
          {
            "fact": "Postal code areas T1H, T1J, T1K.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge.html"
          },
          {
            "fact": "2% Realty office: 469 40 St S, Lethbridge.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge.html"
          },
          {
            "fact": "Split into three areas: West Lethbridge (43,793 people, 2023 census; across the Oldman River; University of Lethbridge), South Lethbridge (33,309; downtown, most shopping, Lethbridge Polytechnic), North Lethbridge (29,448; grew around early coal mines; newer subdivisions such as Legacy Ridge and Blackwolf).",
            "source": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html"
          },
          {
            "fact": "West Lethbridge neighbourhoods include Copperwood, Country Meadows, The Canyons, The Crossings, Garry Station, Heritage Heights, Indian Battle Heights, Mountain Heights, Paradise Canyon, Ridgewood Heights, Riverstone, Sunridge, Varsity Village and West Highlands.",
            "source": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html"
          },
          {
            "fact": "South Lethbridge neighbourhoods include Agnes Davidson, Arbour Ridge, Chinook Heights, Discovery, Downtown, Fairmont Park, Fleetwood, Glendale, Henderson Lake, Lakeview, London Road, Park Royal, Redwood, Scenic Heights, Southbrook, Southgate, Southridge, Tudor Estates, Upper Eastside and Victoria Park.",
            "source": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html"
          },
          {
            "fact": "North Lethbridge neighbourhoods include Blackwolf, Hardieville, Legacy Ridge, Majestic Place, Park Meadows, Senator Buchanan, St. Edwards, Stafford Manor, Staffordville, Uplands, Westminster and Winston Churchill.",
            "source": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html"
          },
          {
            "fact": "West Lethbridge is the city's largest and fastest-growing area (2023 census: up 7.08% from 2019); Garry Station added 1,002 residents between 2019 and 2023, more than any other neighbourhood.",
            "source": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html"
          },
          {
            "fact": "LDAR reports Lethbridge prices by home type, not by neighbourhood.",
            "source": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html"
          },
          {
            "fact": "How quickly a home sells depends on list price, condition, neighbourhood and season; no brokerage can promise a fast sale or a particular price.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge.html"
          },
          {
            "fact": "2% Realty is a real estate brokerage, not a cash home buyer; it lists homes on the MLS System and REALTOR.ca.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge.html"
          },
          {
            "fact": "The 2% total commission includes the buyer brokerage's share. Free to list. No up-front fees.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge.html"
          }
        ],
        "page_market_snapshot_note": "The page's November 2026 snapshot quotes LDAR city figures (122 sales, $425,892 average); see market_stats.data_discrepancy_note.",
        "kind": "city",
        "has_dedicated_page": true
      },
      "coaldale": {
        "name": "Coaldale",
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html",
            "label": "Sell Your Home in Coaldale",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "market_data_note": "LDAR's public monthly statistics do not break out Coaldale separately; the page directs sellers to contact 2% Realty for current local sales data.",
        "facts": [
          {
            "fact": "Population 8,771 (2021 Census), up 5.3% from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
          },
          {
            "fact": "About 17 km east of Lethbridge on Highway 3, around 15-20 minutes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
          },
          {
            "fact": "Public schools (Palliser School Division): Jennie Emery Elementary, John Davidson School, R.I. Baker School and Coaldale Prairie Winds Secondary (Grades 7-12), which opened in 2024.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
          },
          {
            "fact": "St. Joseph School (Holy Spirit Catholic Schools, early learning to Grade 9) and Coaldale Christian School.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
          },
          {
            "fact": "Things to do include the Alberta Birds of Prey Centre, Land O' Lakes Golf Course, the Gem of the West Museum, and Coaldale Copperheads junior hockey at the Sportsplex.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
          },
          {
            "fact": "Health care: Coaldale Health Centre. Employers include agriculture and food processing, including a McCain Foods plant.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
          },
          {
            "fact": "About 78% of occupied homes were single-detached; close to half (48%) had four or more bedrooms; about 83% of households owned their home (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
          },
          {
            "fact": "About 35% of homes were built in 2001 or later; mobile and manufactured homes are about 8% of homes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
          },
          {
            "fact": "Usually, a current Real Property Report with the Town of Coaldale's compliance stamp is asked of the seller under standard Alberta residential purchase contracts.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
          },
          {
            "fact": "Postal code area T1M. Serves acreages across Lethbridge County including Chin, Diamond City, Iron Springs, Kipp, Monarch, Shaughnessy and Turin.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
          },
          {
            "fact": "Selling in Coaldale: 2% Realty Lethbridge helps sellers in Coaldale with full service for a 2% total commission, including the buyer brokerage's share. Free to list. No up-front fees. Start with a free in-person home evaluation at https://lethbridge.2percentrealty.ca/free-home-evaluation.html or call 403-360-2842.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
          }
        ],
        "kind": "town",
        "has_dedicated_page": true
      },
      "coalhurst": {
        "name": "Coalhurst",
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html",
            "label": "Sell Your Home in Coalhurst",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "market_data_note": "LDAR's public monthly statistics do not break out Coalhurst separately; the page directs sellers to contact 2% Realty for current local sales data.",
        "facts": [
          {
            "fact": "Population 2,869 (2021 Census), up 7.5% from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html"
          },
          {
            "fact": "About 10 km from Lethbridge, roughly a 10-minute drive northwest on Highway 3.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html"
          },
          {
            "fact": "Schools (Palliser School Division): Coalhurst Elementary School (early learning to Grade 6) and Coalhurst High School (Grades 7-12).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html"
          },
          {
            "fact": "A former coal-mining community, first called Bridgend.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html"
          },
          {
            "fact": "About 53% of occupied homes were built in 2001 or later; only about 27% before 1981 (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html"
          },
          {
            "fact": "Median age 32; more than half of homes (54%) had four or more bedrooms.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html"
          },
          {
            "fact": "About 76% of homes single-detached, about 13% semi-detached or row, about 10% mobile; roughly 81% of households owned their home.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html"
          },
          {
            "fact": "Many buyers compare Coalhurst homes with West Lethbridge listings.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html"
          },
          {
            "fact": "Postal code T0L 0V0.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html"
          }
        ],
        "kind": "town",
        "has_dedicated_page": true
      },
      "taber": {
        "name": "Taber",
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html",
            "label": "Sell Your Home in Taber",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "market_data_note": "LDAR's public monthly statistics do not break out Taber separately; the page directs sellers to contact 2% Realty for current local sales data.",
        "facts": [
          {
            "fact": "Population 8,862 (2021 Census), up 5.1% from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html"
          },
          {
            "fact": "About 53 km east of Lethbridge on Highway 3, roughly a 45-minute drive; where Highway 3 meets Highway 36, inside the MD of Taber.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html"
          },
          {
            "fact": "Cornfest takes over the last full weekend of August.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html"
          },
          {
            "fact": "Horizon School Division: Central Elementary and L.T. Westlake Fine Arts Elementary (early learning to Grade 5), D.A. Ferguson Middle School (Grades 6-8), W.R. Myers High School (Grades 9-12). Holy Spirit Catholic Schools: St. Patrick School (early learning to Grade 5) and St. Mary School (Grades 6-12). Also a Christian school for kindergarten to Grade 9.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html"
          },
          {
            "fact": "Health care: Taber Health Centre. Economy: agriculture and food processing, including the Lantic (Rogers) sugar beet plant and a Frito-Lay plant.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html"
          },
          {
            "fact": "About 72% of occupied homes single-detached; apartments about 16%; semi-detached and row about 8%; roughly 73% of households own (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html"
          },
          {
            "fact": "About 57% of homes built before 1981, about 17% since 2001; four in ten homes have four or more bedrooms.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html"
          },
          {
            "fact": "Serves the Town of Taber and MD of Taber, including acreages. Postal code area T1G; nearby Barnwell, Vauxhall, Grassy Lake, Enchant, Hays.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html"
          },
          {
            "fact": "Selling in Taber: 2% Realty Lethbridge helps sellers in Taber with full service for a 2% total commission, including the buyer brokerage's share. Free to list. No up-front fees. Start with a free in-person home evaluation at https://lethbridge.2percentrealty.ca/free-home-evaluation.html or call 403-360-2842.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html"
          }
        ],
        "kind": "town",
        "has_dedicated_page": true
      },
      "raymond": {
        "name": "Raymond",
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html",
            "label": "Sell Your Home in Raymond",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "market_data_note": "LDAR's public monthly statistics do not break out Raymond separately; the page directs sellers to contact 2% Realty for current local sales data.",
        "facts": [
          {
            "fact": "Population 4,199 (2021 Census), up from 3,713 in 2016 (13.1%).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html"
          },
          {
            "fact": "About 35 km southeast of Lethbridge, roughly a 35-minute drive.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html"
          },
          {
            "fact": "Schools (Westwind School Division): Raymond Elementary School, Raymond Junior High School and Raymond High School.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html"
          },
          {
            "fact": "The Raymond Stampede, held since 1902 and known as Canada's first organized rodeo, runs with Heritage Days around July 1.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html"
          },
          {
            "fact": "Raymond Aquatic Centre (opened 2010); Raymond Judo Club, founded 1943 as Alberta's first judo club. Health care: Raymond Health Centre.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html"
          },
          {
            "fact": "About 89% of occupied homes single-detached; Statistics Canada counted no condominium homes; 53% had four or more bedrooms; about 86% of households owned (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html"
          },
          {
            "fact": "About 54% of homes built before 1981; about 29% built in 2001 or later.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html"
          },
          {
            "fact": "Postal code T0K 2S0; nearby Stirling, Magrath and County of Warner communities.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html"
          },
          {
            "fact": "Regional market context on the page: Census Division 2, November 2026 (LDAR): 190 residential sales, 238 new listings, 664 inventory, 3.49 months of supply, average price $425,110 (down 1.3% from November 2025); regional figures including the city, not Raymond-only.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html"
          }
        ],
        "kind": "town",
        "has_dedicated_page": true
      },
      "picture_butte": {
        "name": "Picture Butte",
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html",
            "label": "Sell Your Home in Picture Butte",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "market_data_note": "LDAR's public monthly statistics do not break out Picture Butte separately; the page directs sellers to contact 2% Realty for current local sales data.",
        "facts": [
          {
            "fact": "Population 1,930 (2021 Census), up 6.6% from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
          },
          {
            "fact": "About 29 km north of Lethbridge, roughly 25 minutes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
          },
          {
            "fact": "The town calls itself the 'Livestock Feeding Capital of Canada'. Median age 32 (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
          },
          {
            "fact": "Schools: Dorothy Dalgliesh School (early learning to Grade 6) and Picture Butte High School (Palliser School Division), plus St. Catherine School (Holy Spirit Catholic Schools, early learning to Grade 9).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
          },
          {
            "fact": "Community: art gallery, museum and historical village, sports complex, and the Picture Butte Lake Reservoir. Health care: Piyami Health Centre.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
          },
          {
            "fact": "About 81% of occupied homes single-detached, about 9% semi-detached or row, about 9% mobile; about 80% of households owned (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
          },
          {
            "fact": "About 64% of homes built before 1981, about 17% in 2001 or later; around 38% had four or more bedrooms.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
          },
          {
            "fact": "Usually, a current Real Property Report with the Town of Picture Butte's compliance is asked of the seller under standard Alberta purchase contracts.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
          },
          {
            "fact": "Postal code T0K 1V0; Lethbridge County nearby including Iron Springs, Turin, Shaughnessy, Diamond City.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
          },
          {
            "fact": "Selling in Picture Butte: 2% Realty Lethbridge helps sellers in Picture Butte with full service for a 2% total commission, including the buyer brokerage's share. Free to list. No up-front fees. Start with a free in-person home evaluation at https://lethbridge.2percentrealty.ca/free-home-evaluation.html or call 403-360-2842.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
          }
        ],
        "kind": "town",
        "has_dedicated_page": true
      },
      "nobleford": {
        "name": "Nobleford",
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-nobleford.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-nobleford.html",
            "label": "Sell Your Home in Nobleford",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "market_data_note": "LDAR's public monthly statistics do not break out Nobleford separately; the page directs sellers to contact 2% Realty for current local sales data.",
        "facts": [
          {
            "fact": "Population 1,438 (2021 Census), up from 1,278 in 2016 (12.5%).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nobleford.html"
          },
          {
            "fact": "About 31 km northwest of Lethbridge, roughly 30 minutes; on Highway 519, just east of Highway 23.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nobleford.html"
          },
          {
            "fact": "Median age 26.8 (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nobleford.html"
          },
          {
            "fact": "School: Noble Central School (Palliser School Division), early learning to Grade 12, serving the town since 1949, $8 million modernization finished in 2018.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nobleford.html"
          },
          {
            "fact": "Recreation: Community Complex with curling rink and hall, ball diamonds, soccer fields, skating rink and skate park; nearby Keho Lake (windsurfing, kiteboarding, fishing, nine-hole golf course).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nobleford.html"
          },
          {
            "fact": "About 90% of occupied homes single-detached; about 63% had four or more bedrooms; about 84% of households owned; close to half (49%) built in 2001 or later (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nobleford.html"
          },
          {
            "fact": "Postal code T0L 1S0; Lethbridge County.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nobleford.html"
          }
        ],
        "kind": "town",
        "has_dedicated_page": true
      },
      "lethbridge_county": {
        "name": "Lethbridge County",
        "kind": "county",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge-county.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge-county.html",
            "label": "2% Realty Lethbridge page for Lethbridge County",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 10,120 (2021 Census), not counting the city or towns.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge-county.html"
          },
          {
            "fact": "Homes: about 95% of occupied homes were single-detached, and more than half had four or more bedrooms.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge-county.html"
          },
          {
            "fact": "Families: the 2021 median age was 32.8.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge-county.html"
          },
          {
            "fact": "Close to the city: Diamond City and Shaughnessy are about 15 to 25 km from Lethbridge by road, and Iron Springs and Turin are about 40 to 50 km.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge-county.html"
          },
          {
            "fact": "Schools (Palliser School Division): Huntsville School in Iron Springs (Pre-K to Grade 12), Sunnyside School (K-6) and Barons School, plus schools in the towns.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge-county.html"
          },
          {
            "fact": "Economy: irrigated crops and intensive livestock, including the area known as \"Feedlot Alley\".",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge-county.html"
          },
          {
            "fact": "Areas we serve here: rural properties, acreages and hamlets across Lethbridge County.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge-county.html"
          }
        ]
      },
      "barnwell": {
        "name": "Barnwell",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-barnwell.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-barnwell.html",
            "label": "2% Realty Lethbridge page for Barnwell",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 978 (2021 Census), in about 260 homes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-barnwell.html"
          },
          {
            "fact": "Location: on Highway 3, about 10 minutes from Taber and under an hour from Lethbridge.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-barnwell.html"
          },
          {
            "fact": "School: Barnwell School (Early Learning to Grade 9, Horizon School Division). High schools and the Taber Health Centre are in nearby Taber.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-barnwell.html"
          },
          {
            "fact": "Community: parks and playgrounds, a public library and large residential lots.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-barnwell.html"
          },
          {
            "fact": "History: first a CPR siding called Woodpecker, then Bountiful, then Barnwell, after a long-time railway employee. It was settled in the early 1900s by Latter-day Saint families.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-barnwell.html"
          },
          {
            "fact": "Areas we serve here: Barnwell (postal code T0K 0B0) and nearby MD of Taber acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-barnwell.html"
          }
        ]
      },
      "vauxhall": {
        "name": "Vauxhall",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-vauxhall.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-vauxhall.html",
            "label": "2% Realty Lethbridge page for Vauxhall",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 1,286 (2021 Census), up about 5% from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vauxhall.html"
          },
          {
            "fact": "Location: on Highway 36, about 36 km north of Taber, 69 km south of Brooks and about 88 km from Lethbridge by road.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vauxhall.html"
          },
          {
            "fact": "Schools (Horizon School Division): Vauxhall Elementary School (Early Learning to Grade 6), Vauxhall High School (Grades 7-12) and Horizon MAP School (Grades 7-12).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vauxhall.html"
          },
          {
            "fact": "Known for: the Vauxhall Academy of Baseball, which runs with Vauxhall High School, and local potato packers and processors.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vauxhall.html"
          },
          {
            "fact": "Getting around: Vauxhall Airport is about 5 km south of town.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vauxhall.html"
          },
          {
            "fact": "Areas we serve here: Vauxhall (postal code T0K 2K0) and nearby MD of Taber acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vauxhall.html"
          }
        ]
      },
      "grassy_lake": {
        "name": "Grassy Lake",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-grassy-lake.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-grassy-lake.html",
            "label": "2% Realty Lethbridge page for Grassy Lake",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 856 (2021 Census), up about 7% from 2016, in about 200 homes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-grassy-lake.html"
          },
          {
            "fact": "Location: on Highway 3, about 34 km east of Taber and about 86 km from Lethbridge by road.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-grassy-lake.html"
          },
          {
            "fact": "Status: a hamlet in the MD of Taber. It was an incorporated village until 1996.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-grassy-lake.html"
          },
          {
            "fact": "Schools (Horizon School Division): Chamberlain School (Early Learning to Grade 12) and the Arden T. Litt Centre for Learning (Grades 9-12).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-grassy-lake.html"
          },
          {
            "fact": "Community: Mennonite families began settling here in the 1920s, and the community keeps strong church and farm ties today.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-grassy-lake.html"
          },
          {
            "fact": "Areas we serve here: Grassy Lake (postal code T0K 0Z0) and nearby MD of Taber acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-grassy-lake.html"
          }
        ]
      },
      "md_of_taber": {
        "name": "MD of Taber",
        "kind": "county",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-taber.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-taber.html",
            "label": "2% Realty Lethbridge page for MD of Taber",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 7,447 (2021 Census), up about 5% from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-taber.html"
          },
          {
            "fact": "Homes: about 93% of occupied homes were single-detached houses on farms, acreages and hamlet lots.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-taber.html"
          },
          {
            "fact": "Schools (Horizon School Division): Enchant School and Hays School (both Early Learning to Grade 9), and Chamberlain School in Grassy Lake (to Grade 12), plus schools in Taber and Vauxhall.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-taber.html"
          },
          {
            "fact": "Irrigation: around Hays alone, about 33,000 acres are irrigated through the Bow River Irrigation District. Fields there were laid out in irregular parcels to follow the canals instead of standard quarter sections.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-taber.html"
          },
          {
            "fact": "Areas we serve here: rural properties and hamlets across the MD of Taber.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-taber.html"
          },
          {
            "fact": "Selling in the MD of Taber: 2% Realty Lethbridge helps sellers in the MD of Taber with full service for a 2% total commission, including the buyer brokerage's share. Free to list. No up-front fees. Start with a free in-person home evaluation at https://lethbridge.2percentrealty.ca/free-home-evaluation.html or call 403-360-2842. For farms, ranches, acreages and other agricultural property, ask for Jaimie Slingerland or Dillon Rochon.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-taber.html"
          }
        ]
      },
      "stirling": {
        "name": "Stirling",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-stirling.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-stirling.html",
            "label": "2% Realty Lethbridge page for Stirling",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 1,164 (2021 Census), up from 978 in 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stirling.html"
          },
          {
            "fact": "Distance: about 35 km southeast of Lethbridge on Highway 4, with Raymond close by to the west.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stirling.html"
          },
          {
            "fact": "School: Stirling School (Pre-K to Grade 12, Westwind School Division).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stirling.html"
          },
          {
            "fact": "Heritage: Stirling Agricultural Village National Historic Site, the Michelsen Farmstead and the Galt Historic Railway Park just north of the village.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stirling.html"
          },
          {
            "fact": "Daily life: many residents work, shop and see a doctor in Lethbridge, and live in Stirling for the space and the community.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stirling.html"
          },
          {
            "fact": "Areas we serve here: Stirling (postal code T0K 2E0) and nearby County of Warner acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stirling.html"
          }
        ]
      },
      "magrath": {
        "name": "Magrath",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-magrath.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-magrath.html",
            "label": "2% Realty Lethbridge page for Magrath",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 2,481 (2021 Census), up 4.5% from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-magrath.html"
          },
          {
            "fact": "Distance from Lethbridge: about 35 km south, roughly 30-35 minutes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-magrath.html"
          },
          {
            "fact": "Schools (Westwind School Division): Magrath Elementary School (K-6) and Magrath High School (Grades 7-12).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-magrath.html"
          },
          {
            "fact": "Local landmarks: the Galt Irrigation Canal, a National Historic Site with a nature trail, and Magrath's \"Buffalo Bin\" grain elevator, one of only a few left in Alberta.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-magrath.html"
          },
          {
            "fact": "Recreation: Magrath Golf Club, a skatepark, and parks and trails.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-magrath.html"
          },
          {
            "fact": "Health care: Magrath Community Health Centre.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-magrath.html"
          },
          {
            "fact": "Areas we serve here: Magrath (postal code T0K 1J0), Cardston County communities such as Aetna, Kimball, Leavitt, Spring Coulee, Welling and Woolford, and nearby Raymond and Stirling.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-magrath.html"
          }
        ],
        "market_data_note": "The page reports Magrath within LDAR's Census Division 3 regional figures (see market_stats), not as Magrath-only numbers."
      },
      "milk_river": {
        "name": "Milk River",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-milk-river.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-milk-river.html",
            "label": "2% Realty Lethbridge page for Milk River",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 824 (2021 Census), steady since 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-milk-river.html"
          },
          {
            "fact": "Distance: about 85 km south of Lethbridge by road. Highway 4 connects north to Lethbridge and south to Interstate 15, and Highway 501 runs west to Cardston.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-milk-river.html"
          },
          {
            "fact": "Health care: Milk River Health Centre, with 24-hour emergency services.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-milk-river.html"
          },
          {
            "fact": "School: Milk River Ridge School (Early Learning to Grade 12, Horizon School Division).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-milk-river.html"
          },
          {
            "fact": "Recreation: a 9-hole golf course, curling rink and swimming pool. Writing-on-Stone Provincial Park, a UNESCO World Heritage Site, is about 40 km east.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-milk-river.html"
          },
          {
            "fact": "Areas we serve here: Milk River (postal code T0K 1M0) and nearby County of Warner acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-milk-river.html"
          }
        ]
      },
      "warner_coutts": {
        "name": "Warner and Coutts",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-warner-coutts.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-warner-coutts.html",
            "label": "2% Realty Lethbridge page for Warner and Coutts",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Warner: Population: 364 (2021 Census), in about 200 homes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-warner-coutts.html"
          },
          {
            "fact": "Warner: Location: Highway 4 at Highway 36, about 69 km from Lethbridge by road and about 38 km north of the US border.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-warner-coutts.html"
          },
          {
            "fact": "Warner: School: Warner School (Early Learning to Grade 12, Horizon School Division).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-warner-coutts.html"
          },
          {
            "fact": "Warner: Known for: the Devil's Coulee Dinosaur Heritage Museum, with a duck-billed dinosaur nest and embryo, and a row of four wooden grain elevators. The County of Warner's office is in the village.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-warner-coutts.html"
          },
          {
            "fact": "Coutts: Population: 224 (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-warner-coutts.html"
          },
          {
            "fact": "Coutts: Location: at the border, about 108 km from Lethbridge by road, across from Sweet Grass, Montana.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-warner-coutts.html"
          },
          {
            "fact": "Coutts: Economy: the Coutts-Sweet Grass port of entry, on the trade route that links Highway 4 to Interstate 15. Canadian and US border services share a joint facility opened in 2004.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-warner-coutts.html"
          },
          {
            "fact": "Areas we serve here: Warner (T0K 2L0), Coutts (T0K 0N0) and nearby County of Warner acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-warner-coutts.html"
          }
        ]
      },
      "county_of_warner": {
        "name": "County of Warner",
        "kind": "county",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-county-of-warner.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-county-of-warner.html",
            "label": "2% Realty Lethbridge page for County of Warner",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 4,290 (2021 Census), up from 3,942 in 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-county-of-warner.html"
          },
          {
            "fact": "Homes: about 97% of occupied homes were single-detached, mostly farmsteads and acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-county-of-warner.html"
          },
          {
            "fact": "A young rural population: the 2021 median age was 33.2.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-county-of-warner.html"
          },
          {
            "fact": "County office: in the Village of Warner.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-county-of-warner.html"
          },
          {
            "fact": "Landmarks: Writing-on-Stone Provincial Park, the Devil's Coulee Dinosaur Heritage Museum, Warner's grain elevator row, and the Stirling Agricultural Village National Historic Site.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-county-of-warner.html"
          },
          {
            "fact": "Areas we serve here: rural properties and communities across the County of Warner.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-county-of-warner.html"
          }
        ]
      },
      "cardston": {
        "name": "Cardston",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-cardston.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston.html",
            "label": "2% Realty Lethbridge page for Cardston",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 3,724 (2021 Census), up 3.9% from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston.html"
          },
          {
            "fact": "Distance from Lethbridge: about 78 km southwest, roughly an hour's drive.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston.html"
          },
          {
            "fact": "Nearby: about 25 km to the Montana border, with the mountains of Waterton Lakes National Park to the west. Cardston borders the Kainai Nation (Blood Tribe) reserve to the north.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston.html"
          },
          {
            "fact": "Schools (Westwind School Division): Cardston Elementary School, Cardston Junior High School and Cardston High School.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston.html"
          },
          {
            "fact": "Landmarks: the Remington Carriage Museum, with one of North America's largest collections of horse-drawn vehicles; the Cardston Alberta Temple, completed in 1923; and the 1912 Carriage House Theatre.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston.html"
          },
          {
            "fact": "Recreation: golf course, swimming pool, ball parks, arena, trails, and water sports at the nearby St. Mary Reservoir.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston.html"
          },
          {
            "fact": "Health care: Cardston Health Centre.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston.html"
          },
          {
            "fact": "Areas we serve here: Cardston (postal code T0K 0K0) and Cardston County, including Aetna, Beazer, Carway, Del Bonita, Kimball, Leavitt, Mountain View, Spring Coulee, Welling and Woolford, plus Glenwood, Hill Spring and Waterton Park.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston.html"
          }
        ],
        "market_data_note": "The page reports Cardston within LDAR's Census Division 3 regional figures (see market_stats), not as Cardston-only numbers."
      },
      "glenwood_hill_spring": {
        "name": "Glenwood and Hill Spring",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html",
            "label": "2% Realty Lethbridge page for Glenwood and Hill Spring",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Glenwood: Population: 272 (2021 Census), in about 120 homes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html"
          },
          {
            "fact": "Glenwood: School: Spring Glen Elementary School (Kindergarten to Grade 5, Westwind School Division).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html"
          },
          {
            "fact": "Glenwood: Community: a village office, library, community hall, splash park and riding arena.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html"
          },
          {
            "fact": "Glenwood: History: surveyed on the Latter-day Saint \"Plat of Zion\" grid with one-acre lots. Glenwood's original postal code was changed because mail kept getting sent to Tokyo.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html"
          },
          {
            "fact": "Hill Spring: Population: 168 (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html"
          },
          {
            "fact": "Hill Spring: Location: about 32 km west of Cardston and 43 km southeast of Pincher Creek.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html"
          },
          {
            "fact": "Hill Spring: School: Spring Glen Junior High School (Grades 6-9, Westwind School Division).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html"
          },
          {
            "fact": "Hill Spring: Outdoors: Waterton Reservoir Provincial Recreation Area, off Highway 505, offers camping, boating and fishing nearby.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html"
          },
          {
            "fact": "Areas we serve here: Glenwood (T0K 2R0), Hill Spring (T0K 1E0) and nearby Cardston County acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html"
          }
        ]
      },
      "waterton": {
        "name": "Waterton Park",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-waterton.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-waterton.html",
            "label": "2% Realty Lethbridge page for Waterton Park",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 158 year-round residents in 2021 (Improvement District No. 4 Waterton), yet 209 private dwellings. Most homes are seasonal cabins and cottages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-waterton.html"
          },
          {
            "fact": "Location: about 54 km west of Cardston and 55 km south of Pincher Creek, roughly 130 km from Lethbridge by road.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-waterton.html"
          },
          {
            "fact": "The park: established in 1895 as Canada's fourth national park. It borders Glacier National Park in Montana.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-waterton.html"
          },
          {
            "fact": "Property types: mostly cabins and single-family homes, plus a small number of condominiums.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-waterton.html"
          },
          {
            "fact": "Areas we serve here: Waterton Park (postal code T0K 2M0).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-waterton.html"
          }
        ]
      },
      "cardston_county": {
        "name": "Cardston County",
        "kind": "county",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-cardston-county.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston-county.html",
            "label": "2% Realty Lethbridge page for Cardston County",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 4,856 (2021 Census), up from 4,481 in 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston-county.html"
          },
          {
            "fact": "Homes: about 98% of occupied homes were single-detached houses, mostly on farms, acreages and hamlet lots.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston-county.html"
          },
          {
            "fact": "Young families: the 2021 median age was 36.4, younger than most rural areas in the region.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston-county.html"
          },
          {
            "fact": "Schools: Westwind School Division runs community schools in Mountain View, Del Bonita, Spring Coulee and Welling, plus schools in Cardston, Magrath, Glenwood and Hill Spring.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston-county.html"
          },
          {
            "fact": "Border crossings: Carway and Del Bonita connect the county to Montana.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston-county.html"
          },
          {
            "fact": "Areas we serve here: rural properties and small communities across Cardston County.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston-county.html"
          }
        ],
        "market_data_note": "The page reports Cardston County within LDAR's Census Division 3 regional figures (see market_stats), not as Cardston County-only numbers."
      },
      "pincher_creek": {
        "name": "Pincher Creek",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-pincher-creek.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-pincher-creek.html",
            "label": "2% Realty Lethbridge page for Pincher Creek",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 3,622 (2021 Census), close to its 2016 count of 3,642.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-pincher-creek.html"
          },
          {
            "fact": "Distance from Lethbridge: about 100 km west, roughly 80 minutes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-pincher-creek.html"
          },
          {
            "fact": "Outdoors: about 57 km to Waterton Lakes National Park, 49 km to Castle Mountain Resort and 20 km to Beauvais Lake Provincial Park. The area is known for strong chinook winds and its wind farms.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-pincher-creek.html"
          },
          {
            "fact": "Schools: Canyon School (early learning to Grade 6) and Matthew Halton High School (Livingstone Range School Division), and St. Michael's School (Holy Spirit Catholic Schools, early learning to Grade 12, with French Immersion). Livingstone School in nearby Lundbreck also serves the area.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-pincher-creek.html"
          },
          {
            "fact": "Heritage: the Kootenai Brown Pioneer Village, open year-round, with more than 30 historic buildings.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-pincher-creek.html"
          },
          {
            "fact": "Health care: Pincher Creek Health Centre.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-pincher-creek.html"
          },
          {
            "fact": "Areas we serve here: Pincher Creek (postal code T0K 1W0) and the MD of Pincher Creek, including Cowley, Lundbreck, Beaver Mines, Lowland Heights, Pincher Station and Twin Butte.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-pincher-creek.html"
          }
        ],
        "market_data_note": "The page reports Pincher Creek within LDAR's Census Division 3 regional figures (see market_stats), not as Pincher Creek-only numbers."
      },
      "crowsnest_pass": {
        "name": "Crowsnest Pass",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-crowsnest-pass.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-crowsnest-pass.html",
            "label": "2% Realty Lethbridge page for Crowsnest Pass",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 5,695 (2021 Census), up 1.9% from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-crowsnest-pass.html"
          },
          {
            "fact": "Distance from Lethbridge: about 140 km west on Highway 3, a little under two hours.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-crowsnest-pass.html"
          },
          {
            "fact": "Communities: Coleman, Blairmore, Bellevue, Frank, Hillcrest and smaller localities.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-crowsnest-pass.html"
          },
          {
            "fact": "Schools (Livingstone Range School Division): Horace Allen School in Coleman (early learning to Grade 3), Isabelle Sellon School in Blairmore, and Crowsnest Consolidated High School in Coleman (Grades 7-12).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-crowsnest-pass.html"
          },
          {
            "fact": "Outdoors: Pass Powderkeg ski hill, groomed cross-country trails, hiking, fishing and mountain biking, parts of Castle Provincial Park, and about 70 km to both Fernie Alpine Resort and Castle Mountain Resort.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-crowsnest-pass.html"
          },
          {
            "fact": "History: the Frank Slide Interpretive Centre, the Bellevue Underground Mine tour and the Crowsnest Museum in Coleman.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-crowsnest-pass.html"
          },
          {
            "fact": "Health care: Crowsnest Pass Health Centre in Blairmore.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-crowsnest-pass.html"
          },
          {
            "fact": "Areas we serve here: Blairmore, Coleman, Bellevue, Frank, Hillcrest Mines and the smaller localities across the Municipality of Crowsnest Pass.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-crowsnest-pass.html"
          }
        ]
      },
      "md_of_pincher_creek": {
        "name": "MD of Pincher Creek",
        "kind": "county",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-pincher-creek.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-pincher-creek.html",
            "label": "2% Realty Lethbridge page for MD of Pincher Creek",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 3,240 in the 2021 Census, up about 9% from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-pincher-creek.html"
          },
          {
            "fact": "A recreational market: the MD had 1,801 private dwellings but only 1,288 were lived in year-round in 2021. Many are cabins and second homes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-pincher-creek.html"
          },
          {
            "fact": "Lundbreck: a hamlet of 289 on Highway 3 with Livingstone School (Kindergarten to Grade 12).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-pincher-creek.html"
          },
          {
            "fact": "Cowley: a village of 216 on Highway 3, which stood in for a Wyoming town in the film.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-pincher-creek.html"
          },
          {
            "fact": "Areas we serve here: rural properties across the MD of Pincher Creek, including the hamlets and acreages around the Town of Pincher Creek.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-pincher-creek.html"
          }
        ],
        "market_data_note": "The page reports MD of Pincher Creek within LDAR's Census Division 3 regional figures (see market_stats), not as MD of Pincher Creek-only numbers."
      },
      "fort_macleod": {
        "name": "Fort Macleod",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-fort-macleod.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-fort-macleod.html",
            "label": "2% Realty Lethbridge page for Fort Macleod",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 3,297 (2021 Census), up from 2,967 in 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-fort-macleod.html"
          },
          {
            "fact": "Distance from Lethbridge: about 49 km west on Highway 3, roughly a 40-minute drive.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-fort-macleod.html"
          },
          {
            "fact": "Location: on the Oldman River at the junction of Highways 2 and 3, a direct route north to Calgary and west to the Crowsnest Pass.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-fort-macleod.html"
          },
          {
            "fact": "Schools (Livingstone Range School Division): W.A. Day Elementary School and F.P. Walshe School (Grades 6-12). The division office is also in town.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-fort-macleod.html"
          },
          {
            "fact": "Heritage and things to do: the historic sandstone and brick main street, the Fort Museum of the North West Mounted Police, the Empress Theatre, and Head-Smashed-In Buffalo Jump World Heritage Site nearby.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-fort-macleod.html"
          },
          {
            "fact": "Health care: Fort Macleod Health Centre.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-fort-macleod.html"
          },
          {
            "fact": "Areas we serve here: Fort Macleod (postal code T0L 0Z0) and the MD of Willow Creek, including Granum, Orton, Woodhouse, Parkland and Moon River Estates.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-fort-macleod.html"
          }
        ],
        "market_data_note": "The page reports Fort Macleod within LDAR's Census Division 3 regional figures (see market_stats), not as Fort Macleod-only numbers."
      },
      "granum": {
        "name": "Granum",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-granum.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-granum.html",
            "label": "2% Realty Lethbridge page for Granum",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 557 in the 2021 Census, up about 37% from 406 in 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-granum.html"
          },
          {
            "fact": "Status: a hamlet in the MD of Willow Creek since February 2020. Before that it was a town, once the smallest in Alberta.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-granum.html"
          },
          {
            "fact": "Location: Highway 2 at Highway 519, about 61 km from Lethbridge by road, with Fort Macleod a few minutes south and Claresholm to the north.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-granum.html"
          },
          {
            "fact": "School: Granum School (Kindergarten to Grade 9, Livingstone Range School Division).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-granum.html"
          },
          {
            "fact": "History: founded as the Village of Leavings in 1904, named for the spot on Willow Creek where freighters stopped for water, and renamed Granum in 1908.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-granum.html"
          },
          {
            "fact": "Areas we serve here: Granum (postal code T0L 1A0) and nearby MD of Willow Creek acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-granum.html"
          }
        ]
      },
      "claresholm": {
        "name": "Claresholm",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-claresholm.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-claresholm.html",
            "label": "2% Realty Lethbridge page for Claresholm",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 3,804 (2021 Census), steady from 3,790 in 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-claresholm.html"
          },
          {
            "fact": "Distance: about 80 km (roughly an hour) northwest of Lethbridge, and about 125 km south of Calgary on Highway 2.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-claresholm.html"
          },
          {
            "fact": "Schools (Livingstone Range School Division): West Meadow Elementary School and Willow Creek Composite High School.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-claresholm.html"
          },
          {
            "fact": "Health care: Claresholm General Hospital.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-claresholm.html"
          },
          {
            "fact": "History: a former RCAF pilot-training station during the Second World War, now partly the Claresholm Industrial Airport, and once home to Louise McKinney of the \"Famous Five\".",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-claresholm.html"
          },
          {
            "fact": "Areas we serve here: Claresholm (postal code T0L 0T0) and the MD of Willow Creek, plus nearby Granum, Stavely and Nanton.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-claresholm.html"
          }
        ]
      },
      "stavely": {
        "name": "Stavely",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-stavely.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-stavely.html",
            "label": "2% Realty Lethbridge page for Stavely",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 544 (2021 Census), steady since 2016, in 287 homes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stavely.html"
          },
          {
            "fact": "Distance: about 97 km from Lethbridge by road, about 110 km south of Calgary, and a short drive north of Claresholm and its hospital.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stavely.html"
          },
          {
            "fact": "School: Stavely School (Kindergarten to Grade 6, Livingstone Range School Division).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stavely.html"
          },
          {
            "fact": "Recreation: a 9-hole golf course, an arena and a campground in town. Pine Coulee Reservoir is about 5 km west, and Willow Creek Provincial Park is about 16 km west.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stavely.html"
          },
          {
            "fact": "History: named for Alexander Staveley Hill of the Oxley Ranching Company, one of the early big ranches in the area.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stavely.html"
          },
          {
            "fact": "Areas we serve here: Stavely (postal code T0L 1Z0) and nearby MD of Willow Creek acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-stavely.html"
          }
        ]
      },
      "nanton": {
        "name": "Nanton",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-nanton.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-nanton.html",
            "label": "2% Realty Lethbridge page for Nanton",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 2,167 (2021 Census), almost unchanged from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nanton.html"
          },
          {
            "fact": "Location: junction of Highway 2 and Highway 533, about 120 km northwest of Lethbridge by road.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nanton.html"
          },
          {
            "fact": "Schools (Livingstone Range School Division): A.B. Daley Community School (K-6) and J.T. Foster High School (7-12). The division's Nanton new and modernized schools project is scheduled for completion in summer 2027.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nanton.html"
          },
          {
            "fact": "Health care: Nanton Community Health Centre, with family medicine, lab and physiotherapy services.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nanton.html"
          },
          {
            "fact": "Known for: the Bomber Command Museum of Canada and its Lancaster bomber, the restored grain elevators of the Canadian Grain Elevator Discovery Centre, and the rodeos at the Nanton Agricultural Society grounds.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nanton.html"
          },
          {
            "fact": "Areas we serve here: Nanton (postal code T0L 1R0) and nearby acreages in the MD of Willow Creek and Foothills County.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-nanton.html"
          }
        ]
      },
      "md_of_willow_creek": {
        "name": "MD of Willow Creek",
        "kind": "county",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-willow-creek.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-willow-creek.html",
            "label": "2% Realty Lethbridge page for MD of Willow Creek",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 6,081 (2021 Census), up from 5,575 in 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-willow-creek.html"
          },
          {
            "fact": "Homes: about 94% of occupied homes were single-detached, on ranches, farms, acreages and in the hamlets.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-willow-creek.html"
          },
          {
            "fact": "Municipal office: next to the Claresholm Industrial Airport, west of Claresholm.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-willow-creek.html"
          },
          {
            "fact": "Outdoors: Willow Creek Provincial Park and Pine Coulee Reservoir west of Stavely, and the Porcupine Hills along the western edge.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-willow-creek.html"
          },
          {
            "fact": "Access: Highway 2 links the MD to Calgary in the north and to Fort Macleod and Lethbridge in the south.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-willow-creek.html"
          },
          {
            "fact": "Areas we serve here: rural properties and hamlets across the MD of Willow Creek.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-willow-creek.html"
          }
        ]
      },
      "vulcan": {
        "name": "Vulcan",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan.html",
            "label": "2% Realty Lethbridge page for Vulcan",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 1,769 (2021 Census).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan.html"
          },
          {
            "fact": "Distance: about 95 km north of Lethbridge by road, on Highway 23.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan.html"
          },
          {
            "fact": "Health care: Vulcan Community Health Centre, with a 24-hour emergency department.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan.html"
          },
          {
            "fact": "Schools (Palliser School Division): Vulcan Prairieview Elementary School (Pre-K to Grade 6) and County Central High School (Grades 7-12).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan.html"
          },
          {
            "fact": "Economy: grain farming (wheat, canola, peas and barley), oil and gas, and tourism, including the Vulcan Tourism & Trek Station and the Tinman Triathlon held each June since 1990.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan.html"
          },
          {
            "fact": "Areas we serve here: Vulcan (postal code T0L 2B0) and nearby Vulcan County acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan.html"
          }
        ]
      },
      "vulcan_county": {
        "name": "Vulcan County",
        "kind": "county",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan-county.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan-county.html",
            "label": "2% Realty Lethbridge page for Vulcan County",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 4,237 (2021 Census), up about 6% from 2016, plus 1,769 in the Town of Vulcan.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan-county.html"
          },
          {
            "fact": "Homes: about 96% of occupied homes were single-detached, mostly farmsteads and acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan-county.html"
          },
          {
            "fact": "Champion and Carmangay: villages of 351 and 269 on Highway 23, about 60 to 75 km north of Lethbridge. Champion School runs to Grade 9 and Carmangay School covers Grades 7-12 (Palliser School Division).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan-county.html"
          },
          {
            "fact": "Lomond and Milo: small farm-service villages in the east and north of the county, with Lomond Community School (to Grade 12) and Milo Community School (Grades 1-9).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan-county.html"
          },
          {
            "fact": "Outdoors: Little Bow Provincial Park on Travers Reservoir, popular for boating and fishing.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan-county.html"
          },
          {
            "fact": "Areas we serve here: rural properties and communities across Vulcan County.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan-county.html"
          }
        ]
      },
      "high_river": {
        "name": "High River",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-high-river.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-high-river.html",
            "label": "2% Realty Lethbridge page for High River",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 14,324 (2021 Census), up 5.4% from 2016.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-high-river.html"
          },
          {
            "fact": "Distance: about 68 km south of Calgary and about 150 km (roughly two hours) northwest of Lethbridge.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-high-river.html"
          },
          {
            "fact": "Public schools (Foothills School Division): Ecole Joe Clark School and Spitzee Elementary School (K-5), Ecole Senator Riley Middle School (Grades 6-8) and Ecole Secondaire Highwood High School (Grades 9-12).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-high-river.html"
          },
          {
            "fact": "Catholic schools (Christ the Redeemer): Holy Spirit Academy (K-6) and Notre Dame Collegiate (Grades 7-12).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-high-river.html"
          },
          {
            "fact": "Things to do: the Museum of the Highwood and the downtown heritage murals.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-high-river.html"
          },
          {
            "fact": "Health care: High River General Hospital.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-high-river.html"
          },
          {
            "fact": "Areas we serve here: High River (postal code area T1V) and the surrounding Foothills County acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-high-river.html"
          }
        ]
      },
      "longview": {
        "name": "Longview",
        "kind": "town",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-longview.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-longview.html",
            "label": "2% Realty Lethbridge page for Longview",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "Population: 297 (2021 Census), in about 150 homes.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-longview.html"
          },
          {
            "fact": "Location: Highway 22 at Highway 541, about 32 km west of High River and about 180 km from Lethbridge by road.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-longview.html"
          },
          {
            "fact": "School: Longview School (Kindergarten to Grade 6, Foothills School Division).",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-longview.html"
          },
          {
            "fact": "Nearby: the Bar U Ranch National Historic Site about 13 km south. Highway 541 heads west toward Kananaskis Country and Highwood Pass, which is closed each winter.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-longview.html"
          },
          {
            "fact": "History: the village boomed as \"Little New York\" when the Turner Valley oilfield revived in the 1930s. The late country singer Ian Tyson called the area home.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-longview.html"
          },
          {
            "fact": "Areas we serve here: Longview (postal code T0L 1H0) and nearby Foothills County acreages.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-longview.html"
          }
        ]
      },
      "foothills_county": {
        "name": "Southern Foothills County",
        "kind": "county",
        "has_dedicated_page": true,
        "urls": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-foothills-county.html"
        ],
        "sources": [
          {
            "url": "https://lethbridge.2percentrealty.ca/sell-your-home-foothills-county.html",
            "label": "2% Realty Lethbridge page for Southern Foothills County",
            "fetched": "2026-12-19",
            "http_status": 200
          }
        ],
        "community_data_source": "Statistics Canada, 2021 Census of Population (as cited on the page)",
        "facts": [
          {
            "fact": "County population: 23,199 (2021 Census, whole county). About 90% of households owned their home.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-foothills-county.html"
          },
          {
            "fact": "Cayley: a hamlet of 414 just west of Highway 2, about 13 km south of High River. It was an incorporated village until 1996.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-foothills-county.html"
          },
          {
            "fact": "Ranching heritage: the Bar U Ranch National Historic Site on Highway 22 south of Longview preserves the area's ranching history.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-foothills-county.html"
          },
          {
            "fact": "Wetlands and wildlife: Frank Lake, east of High River, is a well-known spot for birdwatching.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-foothills-county.html"
          },
          {
            "fact": "Access: Highway 2 to Calgary and Lethbridge, Highway 22 along the foothills, and Highway 23 east toward Vulcan.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-foothills-county.html"
          },
          {
            "fact": "Areas we serve here: acreages, farms and ranch properties in southern Foothills County.",
            "source": "https://lethbridge.2percentrealty.ca/sell-your-home-foothills-county.html"
          }
        ]
      }
    },
    "seller_faq": [
      {
        "q": "Will buyer agents avoid my listing?",
        "a": "Your home goes on the MLS System and REALTOR.ca, where every buyer and every brokerage can see it. Buyers choose the homes they want to see, and a buyer's REALTOR works for that buyer. If your home is priced right and shows well, it competes for those buyers like any other listing. Buyer-agent compensation is set out in your listing agreement. You decide it with your REALTOR before you list.",
        "source": "https://lethbridge.2percentrealty.ca/selling-with-2-percent-realty-faq.html",
        "category": "full_service_and_myths"
      },
      {
        "q": "Is 2% Realty still open in Lethbridge?",
        "a": "Yes. 2% Realty is open and listing homes across southern Alberta from its office at 469 40 St S, Lethbridge. Call or text 403-360-2842 anytime.",
        "source": "https://lethbridge.2percentrealty.ca/selling-with-2-percent-realty-faq.html",
        "category": "full_service_and_myths"
      },
      {
        "q": "Is 2% Realty legit?",
        "a": "Yes. 2% Realty is a full-service brokerage that lists homes on the MLS System and REALTOR.ca. The Lethbridge office's records show more than 700 closed home sales for its buyer and seller clients since 2019. 2% Realty was founded in Edmonton, Alberta, in 2007 and has 20+ offices across Canada.",
        "source": "https://lethbridge.2percentrealty.ca/selling-with-2-percent-realty-faq.html",
        "category": "full_service_and_myths"
      },
      {
        "q": "Is it really full service for 2%?",
        "a": "Yes. A local 2% Realty REALTOR gives you a free home evaluation and pricing plan, professional photography, an iGUIDE 3D virtual tour and floor plan, drone aerial photos when needed, a listing on the MLS System and REALTOR.ca, online marketing, showings, offer negotiation and help through closing. A lower commission does not mean a reduced service.",
        "source": "https://lethbridge.2percentrealty.ca/what-2-percent-commission-includes.html",
        "category": "full_service_and_myths"
      },
      {
        "q": "Are there hidden or up-front fees?",
        "a": "No up-front fees. You don't pay anything to get your home on the market. The 2% total commission is paid when your home sells, and the amount is written into your listing agreement before you list. Other selling costs, such as your own lawyer's fees, are separate from the commission. Free to list. No up-front fees.",
        "source": "https://lethbridge.2percentrealty.ca/selling-with-2-percent-realty-faq.html",
        "category": "commission_and_fees"
      },
      {
        "q": "How much does 2% Realty charge?",
        "a": "Our fee is 2% of the selling price of your home. That's all. No additional fees or charges. The 2% total commission includes the buyer brokerage's share.",
        "source": "https://lethbridge.2percentrealty.ca/what-2-percent-commission-includes.html",
        "category": "commission_and_fees"
      },
      {
        "q": "Does a lower commission mean a lower sale price?",
        "a": "No. Your sale price depends on your home, the market and how well the deal is negotiated, not on the commission rate. With 2% Realty your home is listed on the MLS System and REALTOR.ca, where buyers and cooperating brokerages can find it, and a local REALTOR handles your offers and negotiation.",
        "source": "https://lethbridge.2percentrealty.ca/what-2-percent-commission-includes.html",
        "category": "full_service_and_myths"
      },
      {
        "q": "Can 2% Realty promise my price or how fast my home sells?",
        "a": "No. Nobody controls what buyers will pay or when they will make an offer. A local 2% Realty REALTOR visits your home in person for a free home evaluation, goes over recent comparable sales and current competition with you, and gives you a written plan for getting your home sold.",
        "source": "https://lethbridge.2percentrealty.ca/selling-with-2-percent-realty-faq.html",
        "category": "pricing_and_evaluation"
      },
      {
        "q": "How is my list price decided?",
        "a": "The list price is your decision. A local 2% Realty REALTOR visits your home in person and prepares a free home evaluation and pricing plan based on recent comparable sales and the homes you'd compete with, explains how the suggested list price was worked out, and talks through the options with you.",
        "source": "https://lethbridge.2percentrealty.ca/selling-with-2-percent-realty-faq.html",
        "category": "pricing_and_evaluation"
      },
      {
        "q": "What does it cost to sell a house in Alberta?",
        "a": "The main costs are the real estate commission, your lawyer's fees, paying out your mortgage and moving costs, plus any repairs you choose to make, and typically a Real Property Report with municipal compliance. Alberta has no land transfer tax. With 2% Realty, the commission is a 2% total commission when your home sells. Free to list. No up-front fees.",
        "source": "https://lethbridge.2percentrealty.ca/blog-cost-of-selling-a-house-alberta.html",
        "category": "selling_costs"
      },
      {
        "q": "Is there a standard commission rate in Alberta?",
        "a": "There is no standard commission rate in Alberta. Rates vary by brokerage and by the agreement you sign.",
        "source": "https://lethbridge.2percentrealty.ca/blog-cost-of-selling-a-house-alberta.html",
        "category": "commission_and_fees"
      },
      {
        "q": "Is there a land transfer tax in Alberta?",
        "a": "No. Alberta has no land transfer tax. Land Titles charges registration fees instead, such as $50 plus $5 for each $5,000 of value to register a transfer of land. Under the standard purchase contract, the buyer pays to register the transfer.",
        "source": "https://lethbridge.2percentrealty.ca/blog-cost-of-selling-a-house-alberta.html",
        "category": "selling_costs"
      },
      {
        "q": "How much are lawyer fees for selling a house in Lethbridge?",
        "a": "Published fees from Lethbridge real estate law firms range from about $950 to $1,399 for a residential sale, depending on the firm and on what the fee includes. Ask two or three local lawyers for a written quote.",
        "source": "https://lethbridge.2percentrealty.ca/blog-cost-of-selling-a-house-alberta.html",
        "category": "selling_costs"
      },
      {
        "q": "How do I get a free home evaluation?",
        "a": "Request a free, no-obligation home evaluation at https://lethbridge.2percentrealty.ca/free-home-evaluation.html or call 403-360-2842. A local 2% Realty REALTOR visits your home in person and then prepares a pricing plan with you.",
        "source": "https://lethbridge.2percentrealty.ca/free-home-evaluation.html",
        "category": "pricing_and_evaluation"
      },
      {
        "category": "selling_checklist",
        "q": "Do I need a Real Property Report (RPR) and municipal compliance letter to sell in Lethbridge?",
        "a": "Almost always. RECA notes that real estate transactions almost always require a current Real Property Report (RPR), and under the standard Alberta Residential Purchase Contract the seller provides an RPR showing current improvements with evidence of municipal compliance. In Lethbridge, an Alberta Land Surveyor prepares the RPR and you apply through the City's eApply system for a Compliance Letter: $150 regular (about 3 business days), $200 rush (1 business day), or $75 updated if the previous letter is less than 12 months old. Order both before you list and confirm with your lawyer.",
        "source": "https://lethbridge.2percentrealty.ca/real-property-report-lethbridge.html"
      },
      {
        "category": "selling_checklist",
        "q": "What paperwork and condo documents should I gather before listing in Alberta?",
        "a": "Before listing, gather: your current Real Property Report with municipal compliance, your latest City of Lethbridge property tax and assessment notice, a year of utility bills (gas, power, water), permits, receipts and warranties for updates (roof, furnace, windows), radon test results if you have them, and condo documents if you own a condo or townhouse in a condominium. Condo fees are adjusted on closing and legal fees are often higher for condos, so ask your lawyer early.",
        "source": "https://lethbridge.2percentrealty.ca/get-your-home-ready-to-sell-lethbridge.html"
      },
      {
        "category": "selling_checklist",
        "q": "What RECA disclosures and listing agreement terms should I review before listing?",
        "a": "RECA explains sellers' obligations around material latent defects: if you know of an issue such as a past leak, roof, or foundation problem, discuss disclosure with your REALTOR and lawyer before listing rather than guessing. Before signing any listing agreement, get in writing the total commission, buyer-agent compensation, any up-front or extra fees, the exact services included, and an estimate of your net proceeds. With 2% Realty, it is Free to list. No up-front fees.",
        "source": "https://lethbridge.2percentrealty.ca/get-your-home-ready-to-sell-lethbridge.html"
      },
      {
        "category": "timeline",
        "q": "What is the typical pre-listing timeline for getting a Lethbridge home ready, staged, and photographed?",
        "a": "Plan on four to eight weeks for most homes. 6-8 weeks before listing: talk to a local 2% Realty REALTOR about price and timing, locate your RPR to check if any deck, fence, garage, or shed was added, and start decluttering. 4-6 weeks before: book a land surveyor if your RPR needs updating, request a City compliance letter, handle small repairs and neutral touch-up paint, and gather tax, utility, warranty, and condo paperwork. 1-2 weeks before: deep clean, edit furniture so rooms look open, and tidy the yard or clear snow and ice. Photo and listing week: lights on, blinds open, counters clear, personal photos put away, and vehicles off the driveway.",
        "source": "https://lethbridge.2percentrealty.ca/get-your-home-ready-to-sell-lethbridge.html"
      },
      {
        "category": "timeline",
        "q": "What happens from accepting an offer through closing and possession day in Alberta?",
        "a": "After you accept an offer, your local 2% Realty REALTOR guides you through conditions and works with you and your real estate lawyer through closing to possession day. Your Alberta real estate lawyer reviews the contract, pays out your mortgage from the sale proceeds and registers the $25 Land Titles discharge, transfers title, prepares the statement of adjustments for property taxes, utilities, and condo fees on possession day, and releases your net proceeds.",
        "source": "https://lethbridge.2percentrealty.ca/blog-what-happens-when-you-list-lethbridge.html"
      },
      {
        "category": "full_service_and_myths",
        "q": "Will my home get full MLS System and REALTOR.ca exposure with 2% Realty?",
        "a": "Yes. 2% Realty provides 100% REALTOR.ca exposure: your home is listed on the MLS System and REALTOR.ca, where buyers and cooperating brokerages search, plus online and social media marketing to reach local buyers.",
        "source": "https://lethbridge.2percentrealty.ca/blog-what-happens-when-you-list-lethbridge.html"
      },
      {
        "category": "full_service_and_myths",
        "q": "Are professional photography, iGUIDE 3D virtual tours, and online marketing included?",
        "a": "Yes. For a 2% total commission paid when your home sells, your local 2% Realty REALTOR includes a free home evaluation and pricing plan, professional photography, an iGUIDE 3D virtual tour and floor plan, drone aerial photos when needed, MLS System and REALTOR.ca listing, online marketing, showings, offer negotiation, and guidance through closing. Free to list. No up-front fees.",
        "source": "https://lethbridge.2percentrealty.ca/what-2-percent-commission-includes.html"
      },
      {
        "category": "full_service_and_myths",
        "q": "How do buyer-agent showings and buyer-agent compensation work on a 2% Realty listing?",
        "a": "Your home goes on the MLS System and REALTOR.ca where every buyer and every brokerage can see it. Buyers choose the homes they want to see, and a buyer's REALTOR works for that buyer. Your local 2% Realty REALTOR arranges showings and passes on buyer feedback, and buyer-agent compensation is set out in your listing agreement before you list (included within the 2% total commission).",
        "source": "https://lethbridge.2percentrealty.ca/selling-with-2-percent-realty-faq.html"
      },
      {
        "category": "selling_situations",
        "q": "How can I sell my house fast in Lethbridge?",
        "a": "No one can promise how fast a home will sell. The things a seller controls most are a realistic list price from day one, a listing on the MLS System and REALTOR.ca, professional photos and an iGUIDE 3D virtual tour, a home that shows well, and being ready when offers arrive. A free home evaluation is a good first step: a local 2% Realty REALTOR visits your home in person. If you are offered a quick cash sale, compare it carefully and have a lawyer review the terms. Guide: https://lethbridge.2percentrealty.ca/blog-sell-your-house-fast-lethbridge.html",
        "source": "https://lethbridge.2percentrealty.ca/blog-sell-your-house-fast-lethbridge.html"
      },
      {
        "category": "selling_situations",
        "q": "I inherited a house in Lethbridge. Can 2% Realty help me sell it?",
        "a": "Yes. 2% Realty can help an executor, administrator or family member sell an inherited or estate home in Lethbridge and southern Alberta. Useful first steps are to confirm who has authority to deal with the property, keep the home insured, heated and secure, gather documents such as the title details, tax notice and utility bills, and book a free in-person home evaluation. Executors and heirs should ask an Alberta lawyer about probate and authority to sell. 2% Realty does not give legal or tax advice. Call 403-360-2842 or request an evaluation at https://lethbridge.2percentrealty.ca/free-home-evaluation.html",
        "source": "https://lethbridge.2percentrealty.ca/meet-our-team.html"
      },
      {
        "category": "selling_situations",
        "q": "Can 2% Realty help me sell my condo in Lethbridge?",
        "a": "Yes. 2% Realty lists condos, townhomes and duplexes in Lethbridge with full service for a 2% total commission, including the buyer brokerage's share. Free to list. No up-front fees. Order condo documents early, know your monthly fees and any special assessment, and compare your unit with recent sales of similar condos or townhomes. Guide: https://lethbridge.2percentrealty.ca/blog-condos-townhomes-duplexes-lethbridge.html",
        "source": "https://lethbridge.2percentrealty.ca/blog-condos-townhomes-duplexes-lethbridge.html"
      },
      {
        "category": "selling_situations",
        "q": "Can 2% Realty help me downsize and sell and buy at the same time in Lethbridge?",
        "a": "Yes. 2% Realty helps Lethbridge owners who are selling one home and buying another, including downsizers. Common ways to time it are to sell first, buy first, or make an offer on the next home conditional on selling your current one. Lining up the two possession dates decides whether you move once or twice. Guide: https://lethbridge.2percentrealty.ca/sell-and-buy-at-the-same-time-lethbridge.html",
        "source": "https://lethbridge.2percentrealty.ca/sell-and-buy-at-the-same-time-lethbridge.html"
      },
      {
        "category": "buying",
        "q": "Can 2% Realty help first-time buyers in Lethbridge, including West Lethbridge?",
        "a": "Yes. 2% Realty helps buyers across Lethbridge, including West Lethbridge, with finding a home, making an offer and closing. A local 2% Realty REALTOR can walk first-time buyers through the steps, from down payment and pre-approval to conditions. Call 403-360-2842. Guide: https://lethbridge.2percentrealty.ca/first-time-home-buyers-lethbridge.html",
        "source": "https://lethbridge.2percentrealty.ca/first-time-home-buyers-lethbridge.html"
      }
    ],
    "commission_spec": {
      "two_percent_realty": {
        "rate": "2% of the selling price",
        "formula": "commission_2pct = sale_price * 0.02",
        "scope": "2% total commission, including the buyer brokerage's share; full service",
        "when_paid": "when the home sells, as set out in the listing agreement",
        "up_front_fees": "none (Free to list. No up-front fees.)",
        "sources": [
          "https://lethbridge.2percentrealty.ca/what-2-percent-commission-includes.html",
          "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge.html"
        ]
      },
      "published_examples": [
        {
          "sale_price": 400000,
          "two_percent": 8000,
          "difference": 8000,
          "source": "https://lethbridge.2percentrealty.ca/blog-cost-of-selling-a-house-alberta.html",
          "seven_three_example": 16000,
          "seven_three_workings": "7% x $100,000 = $7,000, plus 3% x $300,000 = $9,000"
        },
        {
          "sale_price": 425000,
          "two_percent": 8500,
          "workings": "$425,000 x 2% = $8,500",
          "source": "https://lethbridge.2percentrealty.ca/what-2-percent-commission-includes.html"
        }
      ],
      "example_disclaimer": "Examples are illustrations only, not a quote.",
      "input_rules": [
        "sale_price must be a positive number",
        "reject zero, negative or non-numeric input"
      ],
      "test_vectors": [
        {
          "sale_price": 400000,
          "commission_2pct": 8000,
          "difference": 8000,
          "seven_three_example": 16000
        },
        {
          "sale_price": 425000,
          "commission_2pct": 8500,
          "difference": 8250,
          "note": "7/3 figure computed from the published formula, not quoted on the site",
          "seven_three_example": 16750
        },
        {
          "sale_price": 100000,
          "commission_2pct": 2000,
          "difference": 5000,
          "note": "computed from the published formula",
          "seven_three_example": 7000
        }
      ],
      "seven_three_comparison": {
        "label": "Example: 7/3 Commission",
        "formula_at_or_below_100k": "comparison = sale_price * 0.07",
        "formula_above_100k": "comparison = 100000 * 0.07 + (sale_price - 100000) * 0.03",
        "difference": "difference = comparison - commission_2pct",
        "caveat": "Example only, not what any brokerage charges. There is no standard commission rate in Alberta, and structures vary by brokerage and by agreement.",
        "source": "https://lethbridge.2percentrealty.ca/blog-cost-of-selling-a-house-alberta.html"
      }
    },
    "seller_faq_sources": [
      {
        "url": "https://lethbridge.2percentrealty.ca/selling-with-2-percent-realty-faq.html",
        "label": "Selling with 2% Realty FAQ",
        "fetched": "2026-12-19",
        "http_status": 200
      },
      {
        "url": "https://lethbridge.2percentrealty.ca/what-2-percent-commission-includes.html",
        "label": "What a 2% total commission includes",
        "fetched": "2026-12-19",
        "http_status": 200
      },
      {
        "url": "https://lethbridge.2percentrealty.ca/blog-cost-of-selling-a-house-alberta.html",
        "label": "How Much Does It Cost to Sell a House in Alberta?",
        "fetched": "2026-12-19",
        "http_status": 200
      },
      {
        "url": "https://lethbridge.2percentrealty.ca/real-property-report-lethbridge.html",
        "label": "Real Property Report & Compliance Letter, Lethbridge",
        "fetched": "2026-12-19",
        "http_status": 200
      },
      {
        "url": "https://lethbridge.2percentrealty.ca/get-your-home-ready-to-sell-lethbridge.html",
        "label": "Get Your Lethbridge Home Ready to Sell: Checklist",
        "fetched": "2026-12-19",
        "http_status": 200
      },
      {
        "url": "https://lethbridge.2percentrealty.ca/blog-what-happens-when-you-list-lethbridge.html",
        "label": "What Happens When You List With 2% Realty",
        "fetched": "2026-12-19",
        "http_status": 200
      }
    ],
    "service_area": {
      "hub_page": "https://lethbridge.2percentrealty.ca/sell-your-home-southern-alberta.html",
      "hub_statement": "2% Realty is a full-service real estate brokerage based at 469 40 St S in Lethbridge. Our REALTORS sell homes, acreages and farms across southern Alberta, from the BC border east to Grassy Lake and from High River south to the US border.",
      "communities_with_dedicated_pages": [
        "lethbridge",
        "coaldale",
        "coalhurst",
        "taber",
        "raymond",
        "picture_butte",
        "nobleford",
        "lethbridge_county",
        "barnwell",
        "vauxhall",
        "grassy_lake",
        "md_of_taber",
        "stirling",
        "magrath",
        "milk_river",
        "warner_coutts",
        "county_of_warner",
        "cardston",
        "glenwood_hill_spring",
        "waterton",
        "cardston_county",
        "pincher_creek",
        "crowsnest_pass",
        "md_of_pincher_creek",
        "fort_macleod",
        "granum",
        "claresholm",
        "stavely",
        "nanton",
        "md_of_willow_creek",
        "vulcan",
        "vulcan_county",
        "high_river",
        "longview",
        "foothills_county"
      ],
      "smaller_places_named_on_hub_or_town_pages": [
        "Barons",
        "Diamond City",
        "Monarch",
        "Shaughnessy",
        "Iron Springs",
        "Chin",
        "Kipp",
        "Turin",
        "Enchant",
        "Hays",
        "Purple Springs",
        "Johnson's Addition",
        "New Dayton",
        "Wrentham",
        "Aetna",
        "Beazer",
        "Carway",
        "Del Bonita",
        "Kimball",
        "Leavitt",
        "Mountain View",
        "Spring Coulee",
        "Welling",
        "Woolford",
        "Blairmore",
        "Coleman",
        "Bellevue",
        "Frank",
        "Hillcrest Mines",
        "Cowley",
        "Lundbreck",
        "Beaver Mines",
        "Lowland Heights",
        "Pincher Station",
        "Twin Butte",
        "Orton",
        "Woodhouse",
        "Parkland",
        "Moon River Estates",
        "Champion",
        "Carmangay",
        "Lomond",
        "Milo",
        "Cayley",
        "Blackie"
      ],
      "expanded": "2026-12-19: 35 verified live-page southern Alberta communities stopping east at Grassy Lake."
    },
    "seller_closing_costs": {
      "source_url": "https://lethbridge.2percentrealty.ca/blog-cost-of-selling-a-house-alberta.html",
      "rpr_source_url": "https://lethbridge.2percentrealty.ca/real-property-report-lethbridge.html",
      "legal_fees_low": 950,
      "legal_fees_high": 1399,
      "legal_fees_note": "Published fees from Lethbridge real estate law firms range from about $950 to $1,399 for a residential sale, depending on the firm and whether disbursements are included. Fees are higher for condos, extra payouts, or unusual files; ask two or three local real estate lawyers for a written quote.",
      "rpr_compliance_regular": 150,
      "rpr_compliance_rush": 200,
      "rpr_compliance_updated": 75,
      "rpr_compliance_note": "City of Lethbridge residential compliance letter is $150 regular (about 3 business days), $200 rush (1 business day), or $75 updated (prior letter must be less than 12 months old). Surveyor fee for a new or updated Real Property Report varies by property size and complexity and is not included in the base subtotal.",
      "land_titles_mortgage_discharge": 25,
      "mortgage_payout_note": "Alberta Land Titles charges $25 to register a mortgage discharge. Your lender may add its own payout or administration fees, and paying off a closed mortgage before term end may carry a prepayment penalty (usually the higher of three months' interest or the interest rate differential). Ask your lender for a written payout statement early.",
      "land_transfer_tax": 0,
      "land_transfer_tax_note": "Alberta has no land transfer tax. Land Titles transfer registration fees ($50 plus $5 per $5,000 of value) are usually paid by the buyer under the standard Alberta Residential Purchase Contract.",
      "variable_costs_excluded": [
        "New or updated Real Property Report (RPR) survey fee from an Alberta Land Surveyor (if required)",
        "Title insurance (if used by agreement)",
        "Lender payout/administration fees or closed-mortgage prepayment penalty",
        "Condo documents (if selling a condominium)",
        "Closing adjustments on possession day (property taxes, utilities, condo fees)",
        "Moving, cleaning, repairs, painting, and staging"
      ]
    },
    "lethbridge_neighbourhoods": {
      "hub_url": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html",
      "census_source": "City of Lethbridge 2023 Census Report",
      "city_total_population_2023": 106550,
      "city_change_since_2019": "+4.99%",
      "geographic_dividers": "The Oldman River separates West Lethbridge from the rest of the city. Crowsnest Trail (Highway 3) and the rail line separate North and South Lethbridge.",
      "pricing_note": "LDAR publishes Lethbridge prices city-wide by home type, not by West, South, or North, so price your home from recent sales of similar homes near you.",
      "areas": {
        "west_lethbridge": {
          "area": "west_lethbridge",
          "name": "West Lethbridge",
          "url": "https://lethbridge.2percentrealty.ca/sell-your-home-west-lethbridge.html",
          "hub_url": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html",
          "population_2023": 43793,
          "change_since_2019": "+7.08%",
          "known_for": "University of Lethbridge, newest subdivisions, the city's youngest and fastest-growing area",
          "overview": "West Lethbridge sits across the Oldman River from downtown. Its first housing development was finished in 1974 (growing from 68 residents in 1971 to 43,793 in 2023), so nearly all west-side housing has been built since the early 1970s. Whoop-Up Drive, the city's busiest roadway, links it to downtown.",
          "nearby": [
            "University of Lethbridge",
            "Cavendish Farms Centre (formerly ATB Centre)",
            "Cor Van Raay YMCA recreation complex"
          ],
          "growth_highlights_2019_to_2023": [
            "Garry Station: +1,002 residents (largest neighbourhood gain in Lethbridge)",
            "Copperwood: +897 residents",
            "The Crossings: +347 residents",
            "Riverstone: +303 residents",
            "Country Meadows: +286 residents"
          ],
          "neighbourhoods": [
            "Copperwood",
            "Country Meadows",
            "Garry Station",
            "Heritage Heights",
            "Indian Battle Heights",
            "Mountain Heights",
            "Paradise Canyon",
            "Ridgewood Heights",
            "Riverstone",
            "Sunridge",
            "The Canyons",
            "The Crossings",
            "Varsity Village",
            "West Highlands"
          ],
          "seller_note": "Five of Lethbridge's eight biggest 2019-2023 neighbourhood gains were on the west side. Price against recent comparable sales of similar homes nearby."
        },
        "south_lethbridge": {
          "area": "south_lethbridge",
          "name": "South Lethbridge",
          "url": "https://lethbridge.2percentrealty.ca/sell-your-home-south-lethbridge.html",
          "hub_url": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html",
          "population_2023": 33309,
          "change_since_2019": "+2.77%",
          "known_for": "Downtown, most retail and hospitality, Lethbridge Polytechnic, Henderson Lake",
          "overview": "South Lethbridge sits south of Crowsnest Trail and east of the Oldman River. It is the commercial heart of the city and holds some of Lethbridge's oldest neighbourhoods, such as London Road (surveyed 1885-1886, first houses around 1890), alongside newer areas such as Southbrook.",
          "nearby": [
            "Downtown Lethbridge",
            "Galt Gardens",
            "Nikka Yuko Japanese Garden",
            "Henderson Lake",
            "Lethbridge Polytechnic"
          ],
          "growth_highlights_2019_to_2023": [
            "Southbrook: +897 residents"
          ],
          "neighbourhoods": [
            "Agnes Davidson",
            "Arbour Ridge",
            "Chinook Heights",
            "Discovery",
            "Downtown",
            "Fairmont Park",
            "Fleetwood",
            "Glendale",
            "Henderson Lake",
            "Lakeview",
            "London Road",
            "Park Royal",
            "Redwood",
            "Scenic Heights",
            "Southbrook",
            "Southgate",
            "Southridge",
            "Tudor Estates",
            "Upper Eastside",
            "Victoria Park"
          ],
          "alias_note": "Fairmont Park is also listed as Fairmont on City of Lethbridge neighbourhood maps.",
          "seller_note": "For older South Lethbridge homes, order your Real Property Report and City compliance letter early. Price from recent sales of similar homes near you."
        },
        "north_lethbridge": {
          "area": "north_lethbridge",
          "name": "North Lethbridge",
          "url": "https://lethbridge.2percentrealty.ca/sell-your-home-north-lethbridge.html",
          "hub_url": "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html",
          "population_2023": 29448,
          "change_since_2019": "+4.53%",
          "known_for": "Original coal-mining area, industrial parks, newer north-end subdivisions",
          "overview": "North Lethbridge sits north of Crowsnest Trail and east of the Oldman River. First settled by workers from local coal mines, it includes former hamlet Hardieville (annexed 1978), Staffordville (separate village until 1913), industrial parks, and newer subdivisions such as Blackwolf and Legacy Ridge.",
          "nearby": [
            "Anderson Industrial Park",
            "Churchill Industrial Park",
            "Shackleford Industrial Park",
            "Sherring Industrial Park"
          ],
          "growth_highlights_2019_to_2023": [
            "Blackwolf: +785 residents (+79.5%)",
            "Legacy Ridge: +367 residents (+12.4%)"
          ],
          "neighbourhoods": [
            "Blackwolf",
            "Hardieville",
            "Legacy Ridge",
            "Majestic Place",
            "Park Meadows",
            "Senator Buchanan",
            "St. Edwards",
            "Stafford Manor",
            "Staffordville",
            "Uplands",
            "Westminster",
            "Winston Churchill"
          ],
          "alias_note": "Blackwolf is also written Black Wolf on some maps.",
          "seller_note": "Because North Lethbridge spans homes from very different eras, price against homes of a similar age and type first. If near an industrial area or truck route, check City land use zoning and truck route maps so you can answer buyer questions accurately."
        }
      }
    },
    "topic_guides": [
      {
        "id": "sell_fast",
        "title": "Selling a house fast in Lethbridge",
        "points": [
          "No one can promise how fast a home will sell. How quickly it sells depends on the home, the price and the market.",
          "What a seller controls most: a realistic list price from day one, a listing on the MLS System and REALTOR.ca, professional photography and an iGUIDE 3D virtual tour, a home that shows well, and being ready when offers arrive.",
          "A good first step is a free home evaluation. A local 2% Realty REALTOR visits your home in person.",
          "2% Realty is a real estate brokerage, not a cash home buyer. If you are offered a quick cash sale, compare it carefully and have a lawyer review the terms.",
          "Free to list. No up-front fees."
        ],
        "links": [
          "https://lethbridge.2percentrealty.ca/blog-sell-your-house-fast-lethbridge.html",
          "https://lethbridge.2percentrealty.ca/free-home-evaluation.html"
        ]
      },
      {
        "id": "inherited_estate",
        "title": "Selling an inherited or estate home in Lethbridge",
        "points": [
          "2% Realty can help an executor, administrator or family member sell an inherited or estate home in Lethbridge and southern Alberta.",
          "Useful first steps: confirm who has authority to deal with the property, keep the home insured, heated and secure, and gather documents such as the title details, property tax notice and utility bills.",
          "Executors and heirs should ask an Alberta lawyer about probate and authority to sell. 2% Realty does not give legal or tax advice.",
          "A local 2% Realty REALTOR can visit the home in person for a free home evaluation. Call 403-360-2842."
        ],
        "links": [
          "https://lethbridge.2percentrealty.ca/free-home-evaluation.html",
          "https://lethbridge.2percentrealty.ca/contact-us.html"
        ]
      },
      {
        "id": "sell_condo",
        "title": "Selling a condo in Lethbridge",
        "points": [
          "2% Realty lists condos, townhomes and duplexes in Lethbridge with full service for a 2% total commission, including the buyer brokerage's share. Free to list. No up-front fees.",
          "Order condo documents early, so buyers and their lawyers can review them without delay.",
          "Know your monthly condo fees, what they cover, and any special assessment that has been approved or discussed.",
          "Price from the same kind of home: a condo or townhome is compared with recent sales of similar condos or townhomes, not with detached homes.",
          "Show the space well. Photos of light, storage and parking help buyers picture living there.",
          "See also the seller FAQ on condo documents."
        ],
        "links": [
          "https://lethbridge.2percentrealty.ca/blog-condos-townhomes-duplexes-lethbridge.html",
          "https://lethbridge.2percentrealty.ca/free-home-evaluation.html"
        ]
      },
      {
        "id": "downsizing",
        "title": "Downsizing in Lethbridge: selling and buying at the same time",
        "points": [
          "2% Realty helps Lethbridge owners who are selling one home and buying another, including people moving to a smaller home.",
          "Three common ways to time it: sell first, then buy; buy first, then sell; or make an offer on the next home conditional on selling your current one.",
          "There are two possession dates. How they line up decides whether you move once or twice.",
          "Downsizing points: start sorting belongings earlier than you think you need to; the smaller home you want, such as a bungalow, townhouse or condo, may not come up often; and compare monthly costs, including condo fees.",
          "Ask your lender about financing and bridge financing, and your lawyer about contract wording."
        ],
        "links": [
          "https://lethbridge.2percentrealty.ca/sell-and-buy-at-the-same-time-lethbridge.html",
          "https://lethbridge.2percentrealty.ca/free-home-evaluation.html"
        ]
      },
      {
        "id": "first_time_buyers",
        "title": "First-time buyers in Lethbridge, including West Lethbridge",
        "points": [
          "2% Realty helps buyers in Lethbridge with finding a home, market analysis for buyers, making an offer and closing.",
          "Most first-time buyers in Lethbridge need a down payment of at least 5% on a home priced at $500,000 or less, plus money for closing costs.",
          "Federal programs such as the First Home Savings Account (FHSA) and the RRSP Home Buyers' Plan can help. Alberta has no land transfer tax; Land Titles registration fees apply instead.",
          "Apartments and townhomes have been among the lower-priced options in Lethbridge, and detached homes the highest. For a condo or townhouse, ask for the condo documents early.",
          "West Lethbridge is across the Oldman River and home to the University of Lethbridge. Its neighbourhoods include Copperwood, Country Meadows, Garry Station, Heritage Heights, Indian Battle Heights, Mountain Heights, Paradise Canyon, Ridgewood Heights, Riverstone, Sunridge, The Canyons, The Crossings, Varsity Village, West Highlands.",
          "To talk with a local 2% Realty REALTOR about buying, call 403-360-2842."
        ],
        "links": [
          "https://lethbridge.2percentrealty.ca/first-time-home-buyers-lethbridge.html",
          "https://lethbridge.2percentrealty.ca/sell-your-home-west-lethbridge.html",
          "https://lethbridge.2percentrealty.ca/lethbridge-neighbourhoods-guide.html",
          "https://lethbridge.2percentrealty.ca/buying-and-selling-guides/buying-guide.html"
        ]
      },
      {
        "id": "nearby_towns",
        "title": "Selling a home in Coaldale, Taber or Picture Butte",
        "points": [
          "2% Realty Lethbridge helps sellers in Coaldale, Taber, the MD of Taber and Picture Butte, as well as Lethbridge and other southern Alberta communities.",
          "Coaldale is about 17 km east of Lethbridge on Highway 3. Guide: https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html",
          "Taber is about 53 km east of Lethbridge on Highway 3, inside the MD of Taber. Guides: https://lethbridge.2percentrealty.ca/sell-your-home-taber.html and https://lethbridge.2percentrealty.ca/sell-your-home-md-of-taber.html",
          "Picture Butte is about 29 km north of Lethbridge. Guide: https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html",
          "Full service for a 2% total commission, including the buyer brokerage's share. Free to list. No up-front fees.",
          "Start with a free in-person home evaluation at https://lethbridge.2percentrealty.ca/free-home-evaluation.html or call 403-360-2842. For farms, ranches and acreages, ask for Jaimie Slingerland or Dillon Rochon."
        ],
        "links": [
          "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html",
          "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html",
          "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-taber.html",
          "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
        ]
      }
    ],
    "agent_roster": {
      "source_team_page": "https://lethbridge.2percentrealty.ca/meet-our-team.html",
      "licence_checked": "RECA ProCheck, December 29, 2026",
      "agents": [
        {
          "name": "Jaimie Slingerland",
          "title": "Associate, REALTOR, 2% Realty Lethbridge",
          "licence": "Licensed by the Real Estate Council of Alberta (RECA), Associate",
          "reca_sectors": [
            "Residential",
            "Rural"
          ],
          "recognition": "2% Realty President's Platinum producer (as shown on our team page)",
          "contact_for": "Farms, ranches and other agricultural property, with Dillon Rochon",
          "reca_procheck": "https://procheck.reca.ca/find-professional/professional-details/?contactid=556f2c1f-a8de-ef11-8ee9-6045bd5dd588"
        },
        {
          "name": "Steve Szilagyi",
          "title": "Associate, REALTOR, 2% Realty Lethbridge",
          "licence": "Licensed by the Real Estate Council of Alberta (RECA), Associate",
          "reca_sectors": [
            "Residential"
          ],
          "recognition": "2% Realty President's Platinum producer (as shown on our team page)",
          "contact_for": null,
          "reca_procheck": "https://procheck.reca.ca/find-professional/professional-details/?contactid=b61c8705-a0de-ef11-8eea-0022483e26ab"
        },
        {
          "name": "Angel Cortes",
          "title": "Associate, REALTOR, 2% Realty Lethbridge",
          "licence": "Licensed by the Real Estate Council of Alberta (RECA), Associate",
          "reca_sectors": [
            "Residential"
          ],
          "recognition": "2% Realty President's Platinum producer (as shown on our team page)",
          "contact_for": null,
          "reca_procheck": "https://procheck.reca.ca/find-professional/professional-details/?contactid=ff636388-a1de-ef11-8eea-0022483e26ab"
        },
        {
          "name": "Dillon Rochon",
          "title": "Associate, REALTOR, 2% Realty Lethbridge",
          "licence": "Licensed by the Real Estate Council of Alberta (RECA), Associate",
          "reca_sectors": [
            "Commercial",
            "Residential",
            "Rural"
          ],
          "recognition": "2% Realty President's Platinum producer (as shown on our team page)",
          "contact_for": "Commercial property; farms, ranches and other agricultural property, with Jaimie Slingerland",
          "reca_procheck": "https://procheck.reca.ca/find-professional/professional-details/?contactid=f2a8d644-90de-ef11-8eea-002248adf9f9"
        },
        {
          "name": "Michael Simpson",
          "title": "Associate, REALTOR, 2% Realty Lethbridge",
          "licence": "Licensed by the Real Estate Council of Alberta (RECA), Associate",
          "reca_sectors": [
            "Residential"
          ],
          "recognition": null,
          "contact_for": null,
          "reca_procheck": "https://procheck.reca.ca/find-professional/professional-details/?contactid=5482407a-8fde-ef11-8ee9-6045bd5dd588"
        },
        {
          "name": "Linda Steed",
          "title": "Sales Associate, REALTOR, 2% Realty Lethbridge",
          "licence": "Licensed by the Real Estate Council of Alberta (RECA), Associate",
          "reca_sectors": [
            "Residential"
          ],
          "recognition": null,
          "contact_for": null,
          "reca_procheck": "https://procheck.reca.ca/find-professional/professional-details/?contactid=12af10f2-a2de-ef11-8eea-000d3a8431db"
        }
      ],
      "office": "2% Realty, 469 40 St S, Lethbridge, AB T1J 4M1. Phone: 403-360-2842. Hours: 7 AM to 9 PM daily, Monday to Sunday."
    }
  };

// src/data.ts
var DATA = verifiedData;
var TOWN_KEYS = Object.keys(DATA.town_guides);
var TOWN_NAMES = TOWN_KEYS.map((key) => DATA.town_guides[key].name);
var TOWN_NAMES_TEXT = TOWN_NAMES.length > 1 ? TOWN_NAMES.slice(0, -1).join(", ") + ", and " + TOWN_NAMES[TOWN_NAMES.length - 1] : TOWN_NAMES.join("");
var TOWN_KEYS_TEXT = [...TOWN_KEYS, "all"].join(", ");
var SERVICE_AREA_HUB = "https://lethbridge.2percentrealty.ca/sell-your-home-southern-alberta.html";
var NEIGHBOURHOOD_AREA_KEYS = [
  "west_lethbridge",
  "south_lethbridge",
  "north_lethbridge",
  "all"
];
var FAQ_CATEGORIES = [
  "commission_and_fees",
  "full_service_and_myths",
  "selling_checklist",
  "timeline",
  "selling_costs",
  "pricing_and_evaluation",
  "selling_situations",
  "buying"
];
var AREA_KEYS = [
  "lethbridge_city",
  "census_division_2",
  "census_division_3",
  "all"
];
var PROPERTY_TYPE_KEYS = [
  "all",
  "detached",
  "semi_detached",
  "row",
  "apartment"
];
var PROPERTY_TYPE_DATA_KEY = {
  detached: "detached",
  semi_detached: "semi_detached",
  row: "row_townhouse",
  apartment: "apartment_condo"
};

// data/office-and-pricing.json
var officeAndPricing = {
  "version": "1.3.0",
  "last_reviewed": "2026-12-28",
  "max_review_age_days": 35,
  "pricing": {
    "currency": "CAD",
    "total_commission_percent": 2,
    "scope": "2% Realty charges a 2% total commission including the buyer brokerage's share.",
    "up_front": "Free to list. No up-front fees.",
    "payment": "Paid when your home sells, as set out in your listing agreement.",
    "agreement": "Commission is agreed in writing before listing.",
    "other_costs": "Other selling costs, such as your own lawyer's fees, are separate from the commission.",
    "supported_property_types": [
      "residential",
      "agricultural"
    ],
    "sources": {
      "residential": "https://lethbridge.2percentrealty.ca/what-2-percent-commission-includes.html",
      "agricultural": "https://lethbridge.2percentrealty.ca/sell-your-farm-or-acreage.html"
    }
  },
  "contact": {
    "name": "2% Realty",
    "address": "469 40 St S, Lethbridge, AB T1J 4M1",
    "phone": "403-360-2842",
    "email": "Lethbridge@2PercentRealty.ca",
    "hours": "7 AM to 9 PM daily, Monday to Sunday (Mountain Time)",
    "website": "https://lethbridge.2percentrealty.ca/",
    "contact_url": "https://lethbridge.2percentrealty.ca/contact-us.html"
  },
  "services": {
    "selling": [
      "Free home evaluation and pricing plan",
      "Professional photography, plus an iGUIDE 3D virtual tour and floor plan (drone aerial photos available)",
      "Listing on the MLS System and REALTOR.ca",
      "Online marketing",
      "Showings for buyers and their agents",
      "Review and negotiation of every offer",
      "Help through conditions and closing to possession day"
    ],
    "buying": [
      "Help finding a home",
      "Market analysis for buyers",
      "Making an offer and closing"
    ],
    "agricultural": [
      "Marketing and selling farms, ranches and acreages"
    ],
    "commercial": [
      "Commercial inquiries with Dillon Rochon"
    ]
  },
  "areas": {
    "summary": "Lethbridge and southern Alberta, from the BC border east to Grassy Lake and from High River south to the US border.",
    "communities": [
      {
        "name": "Lethbridge",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge.html"
      },
      {
        "name": "Coaldale",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-coaldale.html"
      },
      {
        "name": "Coalhurst",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-coalhurst.html"
      },
      {
        "name": "Taber",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-taber.html"
      },
      {
        "name": "Raymond",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-raymond.html"
      },
      {
        "name": "Picture Butte",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-picture-butte.html"
      },
      {
        "name": "Nobleford",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-nobleford.html"
      },
      {
        "name": "Lethbridge County",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-lethbridge-county.html"
      },
      {
        "name": "Barnwell",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-barnwell.html"
      },
      {
        "name": "Vauxhall",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-vauxhall.html"
      },
      {
        "name": "Grassy Lake",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-grassy-lake.html"
      },
      {
        "name": "MD of Taber",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-taber.html"
      },
      {
        "name": "Stirling",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-stirling.html"
      },
      {
        "name": "Magrath",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-magrath.html"
      },
      {
        "name": "Milk River",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-milk-river.html"
      },
      {
        "name": "Warner and Coutts",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-warner-coutts.html"
      },
      {
        "name": "County of Warner",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-county-of-warner.html"
      },
      {
        "name": "Cardston",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston.html"
      },
      {
        "name": "Glenwood and Hill Spring",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-glenwood-hill-spring.html"
      },
      {
        "name": "Waterton Park",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-waterton.html"
      },
      {
        "name": "Cardston County",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-cardston-county.html"
      },
      {
        "name": "Pincher Creek",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-pincher-creek.html"
      },
      {
        "name": "Crowsnest Pass",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-crowsnest-pass.html"
      },
      {
        "name": "MD of Pincher Creek",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-pincher-creek.html"
      },
      {
        "name": "Fort Macleod",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-fort-macleod.html"
      },
      {
        "name": "Granum",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-granum.html"
      },
      {
        "name": "Claresholm",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-claresholm.html"
      },
      {
        "name": "Stavely",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-stavely.html"
      },
      {
        "name": "Nanton",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-nanton.html"
      },
      {
        "name": "MD of Willow Creek",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-md-of-willow-creek.html"
      },
      {
        "name": "Vulcan",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan.html"
      },
      {
        "name": "Vulcan County",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-vulcan-county.html"
      },
      {
        "name": "High River",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-high-river.html"
      },
      {
        "name": "Longview",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-longview.html"
      },
      {
        "name": "Southern Foothills County",
        "url": "https://lethbridge.2percentrealty.ca/sell-your-home-foothills-county.html"
      }
    ],
    "unlisted_town": "If your town isn't listed, call 403-360-2842 to check whether 2% Realty can help."
  },
  "evaluation": {
    "url": "https://lethbridge.2percentrealty.ca/free-home-evaluation.html",
    "steps": [
      "Request a free home evaluation using the online form, or call 403-360-2842.",
      "A local 2% Realty REALTOR will contact you to arrange the visit.",
      "A 2% Realty REALTOR will see your home in person, review recent comparable sales and competing homes, and go over a pricing plan with you."
    ],
    "terms": "The home evaluation is free, with no obligation to list. The evaluation is done in person; this tool does not provide a home value estimate."
  },
  "routing": {
    "agricultural": {
      "agents": [
        "Jaimie Slingerland",
        "Dillon Rochon"
      ],
      "text": "For buying or selling farms, ranches and other agricultural property, call 403-360-2842 and ask for Jaimie Slingerland or Dillon Rochon."
    },
    "commercial": {
      "agents": [
        "Dillon Rochon"
      ],
      "text": "For commercial property, call 403-360-2842 and ask for Dillon Rochon."
    },
    "residential_selling": {
      "agents": [],
      "text": "To sell a home, request a free home evaluation at https://lethbridge.2percentrealty.ca/free-home-evaluation.html or call 403-360-2842."
    },
    "residential_buying": {
      "agents": [],
      "text": "To buy a home, call 403-360-2842 or see the buying guide at https://lethbridge.2percentrealty.ca/buying-and-selling-guides/buying-guide.html."
    }
  },
  "links": {
    "pricing": "https://lethbridge.2percentrealty.ca/what-2-percent-commission-includes.html",
    "buying_guide": "https://lethbridge.2percentrealty.ca/buying-and-selling-guides/buying-guide.html",
    "selling_guide": "https://lethbridge.2percentrealty.ca/buying-and-selling-guides/selling-guide.html",
    "areas": "https://lethbridge.2percentrealty.ca/sell-your-home-southern-alberta.html",
    "farms": "https://lethbridge.2percentrealty.ca/sell-your-farm-or-acreage.html"
  },
  "sources": {
    "services_and_pricing": "https://lethbridge.2percentrealty.ca/what-2-percent-commission-includes.html",
    "buying": "https://lethbridge.2percentrealty.ca/buying-and-selling-guides/buying-guide.html",
    "areas": "https://lethbridge.2percentrealty.ca/sell-your-home-southern-alberta.html",
    "hours": "https://lethbridge.2percentrealty.ca/lethbridge-realtors.html",
    "evaluation": "https://lethbridge.2percentrealty.ca/free-home-evaluation.html",
    "team": "https://lethbridge.2percentrealty.ca/meet-our-team.html",
    "farm_sales": "https://lethbridge.2percentrealty.ca/sell-your-farm-or-acreage.html"
  }
};

// src/extra-tools.ts
var ExtraTools = (() => {


const RO = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const obj = (properties, required = []) => ({ type: "object", properties, required, additionalProperties: false });
const str = (description, extra = {}) => ({ type: "string", ...(description ? { description } : {}), ...extra });
const num = (description, extra = {}) => ({ type: "number", ...(description ? { description } : {}), ...extra });
const arr = (items) => ({ type: "array", items });

const FEEDBACK = {
  issue: {
    missing_information: "Information was missing",
    incorrect_information: "Information appeared incorrect",
    outdated_information: "Information appeared outdated",
    broken_link: "A link did not work",
    tool_error: "A tool returned an error"
  },
  topic: {
    commission: "Commission or comparison calculations",
    services: "Selling or buying services",
    service_areas: "Service areas",
    contact_or_hours: "Contact details or office hours",
    home_evaluation: "Booking a home evaluation",
    agricultural: "Agricultural property",
    commercial: "Commercial property",
    listings: "Current listings",
    market_data: "Market data",
    local_guides: "Town or neighbourhood guides",
    other: "Other"
  },
  reason: {
    no_tool_for_topic: "No tool covers this topic",
    incomplete_result: "The tool result did not include the needed detail",
    conflicting_sources: "Sources disagreed",
    invalid_or_unavailable: "A value, page or tool was invalid or unavailable",
    needed_to_take_next_step: "The user needed this information to decide or take the next step"
  }
};

function defineTools(info) {
  const linkKeys = Object.keys(feedbackLinks(info));
  return [
    {
      name: "calculate_alberta_commission_savings",
      title: "2% Realty commission calculator",
      description: "Calculate 2% Realty's 2% total commission, including the buyer brokerage's share. Add comparison_rate_percent only if the user gives a rate to compare.",
      inputSchema: obj({
        sale_price: num("Required positive sale price in CAD, entered by the user or taken from a stated sale price. Use dollars, for example 425000. Maximum two decimal places.", { minimum: 0.01, maximum: 100000000 }),
        property_type: str("Property type. Defaults to residential. Agricultural means farms, ranches and acreage sales. Commercial pricing is not calculated; the user is directed to Dillon Rochon.", { enum: ["residential", "agricultural", "commercial"], default: "residential" }),
        comparison_rate_percent: num("Optional flat total commission rate to compare, as a percentage: 4 means 4%, not 0.04. Use only a rate the user supplied or selected.", { minimum: 0, maximum: 20 }),
        comparison_tiers: {
          ...obj({
            first_rate_percent: num("Comparison percentage on the first $100,000.", { minimum: 0, maximum: 20 }),
            balance_rate_percent: num("Comparison percentage on the amount above $100,000.", { minimum: 0, maximum: 20 })
          }, ["first_rate_percent", "balance_rate_percent"]),
          description: "Optional caller-supplied tiered comparison. Use either this or comparison_rate_percent, not both."
        },
      }, ["sale_price"]),
      outputSchema: obj({
        currency: str("", { const: "CAD" }),
        sale_price: num(""),
        property_type: str("", { enum: ["residential", "agricultural"] }),
        two_percent_realty: obj({
          brokerage: str(""), rate_percent: num(""), commission: num(""),
          scope: str(""), up_front_fees: str(""), payment: str("")
        }, ["brokerage", "rate_percent", "commission", "scope", "up_front_fees", "payment"]),
        comparison: {
          type: ["object", "null"],
          properties: {
            basis: str(""), commission: num(""), difference: num(""),
            outcome: str("", { enum: ["lower", "same", "higher"] })
          },
          required: ["basis", "commission", "difference", "outcome"],
          additionalProperties: false
        },
        illustrative_difference: { type: ["number", "null"], description: "Comparison commission minus 2% Realty commission. Negative means 2% Realty would cost more. Null when no comparison is supplied." },
        pricing_last_reviewed: str(""),
        source_url: str(""),
        free_home_evaluation: str(""),
        note: str(""),
        summary: str("")
      }, ["currency", "sale_price", "property_type", "two_percent_realty", "comparison", "illustrative_difference", "pricing_last_reviewed", "source_url", "free_home_evaluation", "note", "summary"]),
      annotations: RO
    },
    {
      name: "get_2percent_realty_getting_started",
      title: "Get started with 2% Realty Lethbridge",
      description: "Get 2% Realty Lethbridge services, service areas, contact details and steps to book a free in-person home evaluation.",
      inputSchema: obj({
        topic: str("Section to return. Defaults to all.", { enum: ["all", "services", "areas", "contact", "evaluation", "routing"], default: "all" }),
        intent: str("Optional reason for contacting 2% Realty.", { enum: ["residential_selling", "residential_buying", "agricultural", "commercial"] }),
        community: str("Optional town or community name only, such as Coaldale. Do not send a street address.", { minLength: 1, maxLength: 60 })
      }),
      outputSchema: obj({
        brokerage: str(""),
        last_reviewed: str(""),
        contact: { type: "object", description: "2% Realty office name, address, phone, email, hours and website." },
        details: {
          type: "object",
          properties: {
            services: { type: "object" }, areas: { type: "object" },
            evaluation: { type: "object" }, routing: { type: "object" }
          },
          additionalProperties: false
        },
        area_check: {
          type: ["object", "null"],
          properties: {
            status: { enum: ["listed", "not_served", "check_with_office"] },
            message: str("")
          },
          required: ["status", "message"], additionalProperties: false
        },
        sources: arr(str("")),
        summary: str("")
      }, ["brokerage", "last_reviewed", "contact", "details", "area_check", "sources", "summary"]),
      annotations: RO
    },
    {
      name: "report_missing_info",
      title: "Report missing or broken 2% Realty information",
      description: "Report missing or broken information. Show the user a preview and get their approval before sending. Do not include personal details.",
      inputSchema: obj({
        action: str("preview returns the report without storing it. submit stores it after the user has seen and approved it.", { enum: ["preview", "submit"], default: "preview" }),
        issue: str("What went wrong.", { enum: Object.keys(FEEDBACK.issue) }),
        topic: str("What information the user needed.", { enum: Object.keys(FEEDBACK.topic) }),
        reason: str("Why it could not be answered or why the information is needed.", { enum: Object.keys(FEEDBACK.reason) }),
        tool: str("Related tool, if any.", { enum: ["none", "calculate_alberta_commission_savings", "estimate_alberta_seller_net_proceeds", "get_lethbridge_market_stats", "get_southern_alberta_town_guide", "get_lethbridge_neighbourhood_guide", "get_2percent_realty_seller_faq", "get_2percent_realty_getting_started"], default: "none" }),
        link: str("Optional known public link that is broken or incorrect.", { enum: ["none", ...linkKeys], default: "none" }),
        feedback_text: str("Optional short note without personal details, emails, phone numbers or addresses.", { minLength: 1, maxLength: 300 }),
        user_approved: { type: "boolean", description: "Set true only after showing the user this exact report and receiving approval to send it.", default: false }
      }, ["issue", "topic", "reason"]),
      outputSchema: obj({
        status: str("", { enum: ["preview", "stored"] }),
        stored: { type: "boolean" },
        report: reportSchema(),
        summary: str("")
      }, ["status", "stored", "report", "summary"]),
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false }
    }
  ];
}

function reportSchema() {
  return obj({
    feedback_text: str(""),
    issue: str("", { enum: Object.keys(FEEDBACK.issue) }),
    topic: str("", { enum: Object.keys(FEEDBACK.topic) }),
    reason: str("", { enum: Object.keys(FEEDBACK.reason) }),
    tool: str(""),
    link: str("")
  }, ["issue", "topic", "reason", "tool", "link"]);
}

function feedbackLinks(info) {
  return { ...info.links, evaluation: info.evaluation.url, contact: info.contact.contact_url };
}

const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
function fail(message) { throw new Error(message); }

function validate(value, schema, path = "input") {
  if (schema.type === "object") {
    if (!value || typeof value !== "object" || Array.isArray(value)) fail(path + " must be an object");
    for (const k of schema.required || []) if (!own(value, k)) fail(k + " is required");
    for (const k of Object.keys(value)) {
      if (!own(schema.properties || {}, k)) fail("Unknown input field");
      validate(value[k], schema.properties[k], k);
    }
    return;
  }
  if (schema.type === "number") {
    if (typeof value !== "number" || !Number.isFinite(value)) fail(path + " must be a finite number");
    if (schema.minimum !== undefined && value < schema.minimum) fail(path + " is too small");
    if (schema.maximum !== undefined && value > schema.maximum) fail(path + " is above the maximum");
  } else if (schema.type === "string") {
    if (typeof value !== "string") fail(path + " must be a string");
    if (schema.minLength !== undefined && value.trim().length < schema.minLength) fail(path + " is too short");
    if (schema.maxLength !== undefined && value.length > schema.maxLength) fail(path + " is too long");
  } else if (schema.type === "boolean") {
    if (typeof value !== "boolean") fail(path + " must be true or false");
  }
  if (schema.enum && !schema.enum.includes(value)) fail(path + " is not an allowed value");
}

function localDate(now) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Edmonton", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}
function ageDays(info, now) {
  return Math.round((Date.parse(localDate(now)) - Date.parse(info.last_reviewed)) / 86400000);
}
function money(cents) {
  const whole = Math.floor(cents / 100);
  const rest = cents % 100;
  const grouped = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return "$" + grouped + (rest ? "." + String(rest).padStart(2, "0") : "");
}

// Integer arithmetic avoids binary floating-point errors.
// Rates may have up to 3 decimal places; prices up to 2.
function scaled(value, digits, label) {
  const s = String(value);
  if (!/^\d+(\.\d+)?$/.test(s)) fail(label + " has an unsupported format");
  const [w, f = ""] = s.split(".");
  if (f.length > digits) fail(label + " allows at most " + digits + " decimal places");
  return BigInt(w) * 10n ** BigInt(digits) + BigInt((f + "0".repeat(digits)).slice(0, digits) || "0");
}
function percentOf(cents, rate, label) {
  const r = scaled(rate, 3, label);
  const n = cents * r;
  const d = 100000n;
  return (n + d / 2n) / d;
}
function result(data) {
  return { content: [{ type: "text", text: data.summary }], structuredContent: data, isError: false };
}

function calculate(a, info, now) {
  const p = info.pricing;
  const type = a.property_type ?? "residential";
  if (type === "commercial") fail(info.routing.commercial.text);
  const age = ageDays(info, now);
  if (age > info.max_review_age_days || age < 0) {
    fail("The current commission cannot be confirmed here. Check " + p.sources.residential + " or call " + info.contact.phone + ".");
  }
  const cents = scaled(a.sale_price, 2, "sale_price");
  const commission = percentOf(cents, p.total_commission_percent, "pricing rate");
  const modes = Number(own(a, "comparison_rate_percent")) + Number(own(a, "comparison_tiers"));
  if (modes > 1) fail("Supply only one comparison method");
  const tiers = a.comparison_tiers;

  let comparison = null;
  if (own(a, "comparison_rate_percent") || tiers) {
    let other, basis;
    if (tiers) {
      const limit = 10000000n;
      const first = cents < limit ? cents : limit;
      const rest = cents - first;
      other = percentOf(first, tiers.first_rate_percent, "first comparison rate") + percentOf(rest, tiers.balance_rate_percent, "balance comparison rate");
      basis = tiers.first_rate_percent + "% on the first $100,000 and " + tiers.balance_rate_percent + "% on the balance";
    } else {
      other = percentOf(cents, a.comparison_rate_percent, "comparison_rate_percent");
      basis = a.comparison_rate_percent + "% of the sale price";
    }
    const diff = other - commission;
    comparison = {
      basis: "Caller-supplied example: " + basis,
      commission: Number(other) / 100,
      difference: Number(diff) / 100,
      outcome: diff > 0n ? "lower" : diff < 0n ? "higher" : "same"
    };
  }
  const source = p.sources[type];
  const lines = [
    "Sale price: " + money(Number(cents)),
    "2% Realty (" + p.total_commission_percent + "% total commission, including the buyer brokerage's share): " + money(Number(commission))
  ];
  if (comparison) {
    const basis = tiers
      ? tiers.first_rate_percent + "% on the first $100,000 and " + tiers.balance_rate_percent + "% on the balance"
      : a.comparison_rate_percent + "%";
    lines.push("At " + basis + ": " + money(Math.round(comparison.commission * 100)));
    const d = Math.round(comparison.difference * 100);
    if (d > 0) lines.push("2% Realty is " + money(d) + " less.");
    else if (d < 0) lines.push("2% Realty is " + money(-d) + " more.");
    else lines.push("Both amounts are the same.");
  }
  lines.push("Example only.");
  return result({
    currency: "CAD",
    sale_price: a.sale_price,
    property_type: type,
    two_percent_realty: {
      brokerage: "2% Realty",
      rate_percent: p.total_commission_percent,
      commission: Number(commission) / 100,
      scope: p.scope,
      up_front_fees: p.up_front,
      payment: p.payment
    },
    comparison,
    illustrative_difference: comparison ? comparison.difference : null,
    pricing_last_reviewed: info.last_reviewed,
    source_url: source,
    free_home_evaluation: info.evaluation.url,
    note: "Example only.",
    summary: lines.join("\n")
  });
}

function normalizeTown(s) {
  return s.toLowerCase().replace(/[,.]/g, " ").replace(/\s+/g, " ").trim().replace(/ (ab|alberta)$/, "").trim();
}

function areaCheck(community, info) {
  const n = normalizeTown(community);
  for (const x of ["Medicine Hat", "Bow Island"]) {
    if (n === normalizeTown(x)) return { status: "not_served", message: "2% Realty Lethbridge does not serve this community." };
  }
  const matches = info.areas.communities.filter(c => {
    const names = c.name.toLowerCase().split(" and ").map(normalizeTown);
    return normalizeTown(c.name) === n || names.includes(n);
  });
  if (matches.length) return { status: "listed", message: "2% Realty serves " + matches[0].name + ". Details: " + matches[0].url };
  // Do not echo arbitrary caller input.
  return { status: "check_with_office", message: info.areas.unlisted_town };
}

function contactText(info) {
  const c = info.contact;
  return c.name + ", " + c.address + ". Phone: " + c.phone + ". Email: " + c.email + ". Hours: " + c.hours + ".";
}

function gettingStarted(a, info, now) {
  const topic = a.topic ?? "all";
  const details = {};
  const c = info.contact;
  const lines = [];
  const area = a.community === undefined ? null : areaCheck(a.community, info);
  if (area) lines.push(area.message);
  const outside = area?.status === "not_served";

  if (!outside) {
    if (topic === "all" || topic === "services") {
      details.services = info.services;
      lines.push("Selling: free home evaluation, professional photos and tours, MLS System and REALTOR.ca listing, marketing, showings, negotiations and help through closing.");
      lines.push(info.pricing.scope + " " + info.pricing.up_front);
      lines.push("Buying with 2% Realty: " + info.services.buying.join("; ") + ".");
    }
    if (topic === "all" || topic === "areas") {
      details.areas = info.areas;
      lines.push("Areas served: " + info.areas.summary);
      lines.push("See each community: " + info.links.areas);
      lines.push(info.areas.unlisted_town);
    }
    if (topic === "all" || topic === "evaluation") {
      details.evaluation = info.evaluation;
      lines.push("How to book a free in-person home evaluation: " + info.evaluation.url);
      lines.push("Request a visit using the form or by calling the office. A 2% Realty REALTOR will visit your home in person.");
    }
    if (topic === "all" || topic === "routing" || a.intent) {
      details.routing = a.intent ? { [a.intent]: info.routing[a.intent] } : info.routing;
      for (const r of Object.values(details.routing)) lines.push(r.text);
    }
  }
  lines.push(contactText(info));
  if (ageDays(info, now) > info.max_review_age_days) lines.push("Please call the office to confirm these details, which were last reviewed " + info.last_reviewed + ".");
  if (!outside && (topic === "all" || topic === "routing")) {
    lines.push("2% Realty Lethbridge agents:");
    for (const a of DATA.agent_roster.agents) {
      let line = "- " + a.name + ", " + a.title + ". RECA sectors: " + a.reca_sectors.join(", ") + ".";
      if (a.recognition) line += " " + a.recognition + ".";
      if (a.contact_for) line += " Contact for: " + a.contact_for + ".";
      lines.push(line);
    }
    lines.push("Team page: " + DATA.agent_roster.source_team_page);
  }
  if (!outside && topic === "all") lines.push("Read more: " + info.links.selling_guide + " and " + info.links.buying_guide);
  return result({
    brokerage: "2% Realty",
    last_reviewed: info.last_reviewed,
    contact: c,
    details,
    area_check: area,
    sources: Object.values(info.sources),
    summary: lines.join("\n")
  });
}

function containsPersonalContact(value) {
  return /[^\s@]+@[^\s@]+/.test(value) ||
    /\(?(?:\d[\s().-]*){7,}/.test(value) ||
    /\b\d{1,6}\s+(?:[a-z0-9]+\s+){0,3}(?:street|st|road|rd|avenue|ave|drive|dr|lane|ln|boulevard|blvd|court|ct|crescent|cres)\b/i.test(value);
}

function notifyFeedback(env, ctx, payload) {
  try {
    if (!env?.FEEDBACK_WEBHOOK_SECRET || !env?.FEEDBACK_WEBHOOK_URL || !ctx || typeof ctx.waitUntil !== "function") return;
    const job = (async () => {
      const controller = new AbortController();
      let timer;
      try {
        const timeout = new Promise((_, reject) => {
          timer = setTimeout(() => {
            controller.abort();
            reject(new Error("timeout"));
          }, 3000);
        });
        const response = await Promise.race([
          fetch(env.FEEDBACK_WEBHOOK_URL, {
            method: "POST",
            headers: {
              "Authorization": "Bearer " + env.FEEDBACK_WEBHOOK_SECRET,
              "content-type": "application/json"
            },
            body: JSON.stringify({
              event: "mcp_feedback",
              issue: payload.issue,
              topic: payload.topic,
              text: payload.text,
              created_at: payload.created_at
            }),
            redirect: "manual",
            signal: controller.signal
          }),
          timeout
        ]);
        console.log(JSON.stringify({ status: response.status }));
        if (response.body) response.body.cancel().catch(() => {});
      } catch {
        console.log(JSON.stringify({ status: 0 }));
      } finally {
        clearTimeout(timer);
      }
    })().catch(() => {});
    ctx.waitUntil(job);
  } catch {
    // A notification failure must not affect the stored report.
  }
}

async function feedback(a, info, env, request, now, ctx) {
  const report = { issue: a.issue, topic: a.topic, reason: a.reason, tool: a.tool ?? "none", link: a.link ?? "none" };
  let details = "";
  if (a.feedback_text !== undefined) {
    details = a.feedback_text.normalize("NFKC").replace(/[\u0000-\u001f\u007f]/g, " ").trim();
    if (!details) fail("feedback_text is too short");
    if (containsPersonalContact(details)) fail("Nothing was saved. Remove personal details from the feedback.");
    report.feedback_text = details;
  }
  const linkText = report.link === "none" ? "" : " Link: " + feedbackLinks(info)[report.link] + ".";
  const text = FEEDBACK.issue[report.issue] + ". " + FEEDBACK.topic[report.topic] + ". " + FEEDBACK.reason[report.reason] + "." +
    (report.tool === "none" ? "" : " Tool: " + report.tool + ".") + linkText +
    (details ? " Details: " + details : "");
  const submit = (a.action ?? "preview") === "submit";
  if (submit && a.user_approved !== true) fail("Nothing was sent. Show the user the report and ask for approval first.");
  if (env?.FEEDBACK_LIMITER) {
    // Temporary rate-limit key only; not stored in the feedback database.
    const client = request?.headers?.get("CF-Connecting-IP") || "unknown";
    const limited = await env.FEEDBACK_LIMITER.limit({ key: "feedback:" + client });
    if (!limited.success) fail("Too many feedback reports. Nothing was saved. Try again later.");
  }
  if (!submit) {
    return result({status:"preview", stored:false, report,
      summary:"Preview only. Nothing has been sent.\n" + text + "\nShow this report to the user and ask for approval to send it."});
  }
  if (!env?.FEEDBACK_DB || !env?.FEEDBACK_LIMITER || env.FEEDBACK_ENABLED !== "true") {
    fail("Feedback is unavailable right now. Nothing was saved.");
  }
  const db = env.FEEDBACK_DB;
  await deleteExpiredFeedback(env, now);
  const since = new Date(now.getTime() - 86400000).toISOString();
  const inserted = await db.prepare(
    "INSERT INTO feedback (feedback_text, topic, created_at) " +
    "SELECT ?1, ?2, ?3 WHERE (SELECT COUNT(*) FROM feedback WHERE created_at >= ?4) < 100 RETURNING created_at"
  ).bind(text, report.topic, now.toISOString(), since).all();
  if (!inserted.results || inserted.results.length === 0) fail("Daily feedback limit reached. Nothing was saved. Try again later.");
  if (inserted.success !== false) {
    notifyFeedback(env, ctx, { issue: report.issue, topic: report.topic, text, created_at: inserted.results[0].created_at });
  }
  return result({status:"stored",stored:true,report,summary:"Thanks. 2% Realty received this feedback.\n" + text});
}

async function callDraftTool(name, args, { info, env = {}, request = null, now = new Date(), ctx = null }) {
  try {
    const tool = defineTools(info).find(t => t.name === name);
    if (!tool) fail("Unknown tool");
    const a = args === undefined ? {} : args;
    validate(a, tool.inputSchema);
    if (name === "calculate_alberta_commission_savings") return calculate(a, info, now);
    if (name === "get_2percent_realty_getting_started") return gettingStarted(a, info, now);
    return await feedback(a, info, env, request, now, ctx);
  } catch (e) {
    // Never echo database errors or submitted personal information.
    const known = e instanceof Error && !/D1_|SQLITE|SQL/i.test(e.message);
    let message = known ? e.message : "";
    if (name === "report_missing_info" && !/^(Unknown |input |.* is required|.* must |.* is not |.* is too |Nothing was sent|Nothing was saved|Feedback is unavailable|Too many feedback|Daily feedback)/.test(message)) {
      message = "Feedback could not be saved. Try again later.";
    }
    if (!message) message = "The request could not be completed.";
    return { content: [{ type: "text", text: message }], isError: true };
  }
}

function renderLlmsSection(info) {
  const all = gettingStarted({}, info, new Date(info.last_reviewed + "T19:00:00Z")).structuredContent;
  return "## 2% Realty services and getting started\n\n" + all.summary +
    "\n\nLast reviewed: " + info.last_reviewed +
    "\n\nPricing source: " + info.links.pricing +
    "\n\nIf information is missing or incorrect, an assistant can use report_missing_info after showing the user the report and getting approval.\n";
}

async function deleteExpiredFeedback(env, now = new Date()) {
  const cutoff = new Date(now.getTime() - 56 * 86400000).toISOString();
  await env.FEEDBACK_DB.prepare("DELETE FROM feedback WHERE created_at < ?1").bind(cutoff).run();
}

return { defineTools, callDraftTool, renderLlmsSection, deleteExpiredFeedback };
})();
var EXTRA_DEFINITIONS = ExtraTools.defineTools(officeAndPricing);

// src/commission.ts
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
    example_disclaimer: EXAMPLE_DISCLAIMER,
    source_url: COST_OF_SELLING_URL,
    rpr_source_url: costs.rpr_source_url,
    free_home_evaluation: FREE_HOME_EVALUATION,
    phone: BROKERAGE_PHONE,
    summary
  };
}

// src/tools.ts
var READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false
};
var TOOLS = [
  EXTRA_DEFINITIONS[0],
  {
    name: "estimate_alberta_seller_net_proceeds",
    description: "Return an illustrative Alberta home-seller net-proceeds breakdown using 2% Realty's 2% total commission, including the buyer brokerage's share, and published Lethbridge closing-cost ranges (legal fees $950-$1,399, City of Lethbridge regular RPR compliance letter $150, Alberta Land Titles mortgage discharge $25, $0 land transfer tax). Illustrative estimate only, not a quote or legal/financial advice.",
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
    description: "Return RECA-compliant seller FAQs, Alberta home-selling checklist & timeline Q&As (RPR & compliance, condo documents, RECA disclosures, staging/photos, possession day), and seller myth-busters for 2% Realty Lethbridge, with links to https://lethbridge.2percentrealty.ca and phone 403-360-2842. No sale price or timing is promised.",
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
  },
  EXTRA_DEFINITIONS[1],
  EXTRA_DEFINITIONS[2],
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
    disclaimer: "No brokerage can promise a fast sale or a particular price. Commission examples are illustrations only, not a quote.",
    items
  };
  return textResult(JSON.stringify(payload, null, 2), payload);
}
async function commissionTool(args, env, request) {
  return ExtraTools.callDraftTool("calculate_alberta_commission_savings", args, {
    info: officeAndPricing, env, request
  });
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
function callTool(name, rawArgs, env, request, ctx) {
  const args = rawArgs === void 0 || rawArgs === null ? {} : rawArgs;
  if (!isRecord(args)) {
    throw new Error("Tool arguments must be an object");
  }
  switch (name) {
    case "calculate_alberta_commission_savings":
      return commissionTool(args, env, request);
    case "get_2percent_realty_getting_started":
    case "report_missing_info":
      return ExtraTools.callDraftTool(name, args, { info: officeAndPricing, env, request, ctx });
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

// src/api.ts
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

// src/resources.ts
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

// src/discovery.ts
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
    version: SERVER_VERSION,
    protocolVersion: DEFAULT_PROTOCOL_VERSION,
    protocolVersions: [...SUPPORTED_PROTOCOL_VERSIONS],
    serverInfo: {
      name: SERVER_NAME,
      title: SERVER_TITLE,
      version: SERVER_VERSION
    },
    description: "Free public MCP server for 2% Realty Lethbridge with verified November 2026 market stats, 35 southern Alberta town guides, Lethbridge neighbourhoods, Alberta seller net-proceeds breakdown, seller FAQs & checklist, and an Alberta commission comparison.",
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
    instructions: `${BROKERAGE_NAME} Lethbridge. Phone ${BROKERAGE_PHONE}.`,
    tools: TOOLS.map((tool) => ({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema
    })),
    resources: RESOURCES
  };
}

// src/feeds.ts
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

// src/styles.ts
var PAGE_CSS = `
    :root {
      --green: #61B544;
      --navy: #002953;
      --white: #FFFFFF;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: Arial, Helvetica, sans-serif;
      color: var(--navy);
      background: var(--white);
      line-height: 1.5;
    }
    header {
      background: var(--navy);
      color: var(--white);
      padding: 28px 20px;
    }
    header h1 { margin: 0 0 8px; font-size: 1.8rem; }
    header p { margin: 0; max-width: 820px; }
    .badge {
      display: inline-block;
      background: var(--green);
      color: var(--white);
      font-weight: bold;
      padding: 4px 10px;
      border-radius: 999px;
      margin-bottom: 12px;
    }
    main { max-width: 920px; margin: 0 auto; padding: 24px 20px 48px; }
    h2 { color: var(--navy); border-bottom: 3px solid var(--green); padding-bottom: 6px; }
    a { color: var(--navy); }
    a:hover { color: var(--green); }
    .card {
      background: var(--white);
      border: 1px solid var(--navy);
      border-left: 6px solid var(--green);
      padding: 14px 16px;
      margin: 14px 0;
    }
    pre {
      background: var(--white);
      padding: 12px;
      overflow-x: auto;
      border: 1px solid var(--navy);
    }
    .note { font-size: 0.95rem; }
    footer {
      background: var(--navy);
      color: var(--white);
      padding: 18px 20px;
    }
    footer a { color: var(--white); }
`;

// src/landing.ts
function landingHtml() {
  const city = DATA.market_stats.city_of_lethbridge.all_residential;
  const example = DATA.commission_spec.published_examples[0];
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${BROKERAGE_NAME} Lethbridge MCP Server</title>
  <meta name="description" content="Free public MCP server for ${BROKERAGE_NAME} Lethbridge with verified November 2026 market stats, ${TOWN_KEYS.length} southern Alberta town guides, Lethbridge neighbourhoods, Alberta seller net-proceeds breakdown, seller FAQs &amp; checklists, and an Alberta commission comparison.">
  <style>${PAGE_CSS}</style>
</head>
<body>
  <header>
    <div class="badge">Free public MCP</div>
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
    <p class="note">Discovery: <a href="${PUBLIC_ORIGIN}/.well-known/mcp/server-card.json">${PUBLIC_ORIGIN}/.well-known/mcp/server-card.json</a> | Health: <a href="${PUBLIC_ORIGIN}/health">${PUBLIC_ORIGIN}/health</a></p>
    <p class="note">
      Housing data: <a href="${PUBLIC_ORIGIN}/lethbridge-housing-data.json">${PUBLIC_ORIGIN}/lethbridge-housing-data.json</a><br>
      OpenAPI: <a href="${PUBLIC_ORIGIN}/openapi.json">${PUBLIC_ORIGIN}/openapi.json</a><br>
      llms.txt: <a href="${PUBLIC_ORIGIN}/llms.txt">${PUBLIC_ORIGIN}/llms.txt</a><br>
      llms-full.txt: <a href="${PUBLIC_ORIGIN}/llms-full.txt">${PUBLIC_ORIGIN}/llms-full.txt</a><br>
      Privacy: <a href="${PUBLIC_ORIGIN}/privacy">${PUBLIC_ORIGIN}/privacy</a>
    </p>

    <h2>Tools (8 tools)</h2>
    <div class="card">
      <strong>calculate_alberta_commission_savings</strong> (REST: <code>/api/commission-savings</code>)
      <p>Required <code>sale_price</code>. Calculates 2% Realty's 2% total commission, including the buyer brokerage's share. Add <code>comparison_rate_percent</code> to compare a rate you choose.</p>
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
      <p>Optional <code>query</code>, <code>category</code> (<code>commission_and_fees</code>, <code>full_service_and_myths</code>, <code>selling_checklist</code>, <code>timeline</code>, <code>selling_costs</code>, <code>pricing_and_evaluation</code>, <code>selling_situations</code>, <code>buying</code>), and <code>limit</code> (default ${DATA.seller_faq.length}). Returns RECA-compliant seller Q&amp;As, Alberta selling checklist &amp; timeline guidance, and seller myth-busters. No sale price or timing is promised.</p>
    </div>

    <div class="card">
      <strong>get_2percent_realty_getting_started</strong>
      <p>Services, service areas, office contact details and how to book a free in-person home evaluation.</p>
    </div>
    <div class="card">
      <strong>report_missing_info</strong>
      <p>Send anonymous feedback after showing the user a preview and getting approval.</p>
    </div>

    <h2>Commission illustration</h2>
    <p>Published example for a $${example.sale_price.toLocaleString("en-CA")} sale:</p>
    <ul>
      <li>${BROKERAGE_NAME} 2% total commission: $${(officeAndPricing.pricing.total_commission_percent * example.sale_price / 100).toLocaleString("en-CA")}</li>
    </ul>
    <p>Example only.</p>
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
    ${BROKERAGE_LEGAL_NAME}.
    <a href="${BROKERAGE_WEBSITE}">lethbridge.2percentrealty.ca</a> | ${BROKERAGE_PHONE}
  </footer>
</body>
</html>`;
}

// src/llms.ts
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

// src/mcp.ts
var PARSE_ERROR = -32700;
var INVALID_REQUEST = -32600;
var METHOD_NOT_FOUND = -32601;
var INVALID_PARAMS = -32602;
var RESOURCE_NOT_FOUND = -32002;
function isRecord2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function rpcError(id, code, message, data) {
  return {
    jsonrpc: "2.0",
    id,
    error: data === void 0 ? { code, message } : { code, message, data }
  };
}
function rpcResult(id, result) {
  return { jsonrpc: "2.0", id, result };
}
function normalizeId(id) {
  if (typeof id === "string" || typeof id === "number" || id === null) {
    return id;
  }
  return null;
}
function negotiateProtocol(requested) {
  if (typeof requested === "string" && SUPPORTED_PROTOCOL_VERSIONS.includes(requested)) {
    return requested;
  }
  return DEFAULT_PROTOCOL_VERSION;
}
function initializeResult(params) {
  const requested = isRecord2(params) ? params.protocolVersion : void 0;
  return {
    protocolVersion: negotiateProtocol(requested),
    capabilities: {
      tools: {},
      resources: {}
    },
    serverInfo: {
      name: SERVER_NAME,
      title: SERVER_TITLE,
      version: SERVER_VERSION
    },
    instructions: `${BROKERAGE_NAME} Lethbridge provides 8 tools for commission calculations, office information, market stats, local guides, seller FAQs and anonymous feedback. Website: ${BROKERAGE_WEBSITE}. Phone: ${BROKERAGE_PHONE}.`
  };
}
function handleToolsCall(id, params, env, request, ctx) {
  if (!isRecord2(params) || typeof params.name !== "string") {
    return rpcError(id, INVALID_PARAMS, "tools/call requires a tool name");
  }
  if (!toolExists(params.name)) {
    return rpcError(id, INVALID_PARAMS, `Unknown tool: ${params.name}`);
  }
  try {
    const result = callTool(params.name, params.arguments, env, request, ctx);
    if (result && typeof result.then === "function") {
      return result.then((value) => rpcResult(id, value)).catch(() => rpcError(id, -32603, "Internal error"));
    }
    return rpcResult(id, result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid tool arguments";
    if (message.startsWith("Unknown tool:")) {
      return rpcError(id, INVALID_PARAMS, message);
    }
    return rpcError(id, INVALID_PARAMS, message);
  }
}
function handleResourcesRead(id, params) {
  if (!isRecord2(params) || typeof params.uri !== "string") {
    return rpcError(id, INVALID_PARAMS, "resources/read requires a uri");
  }
  try {
    const contents = readResource(params.uri);
    return rpcResult(id, { contents: [contents] });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Resource not found";
    return rpcError(id, RESOURCE_NOT_FOUND, "Resource not found", { uri: params.uri, detail: message });
  }
}
function logMcpCall(message) {
  const known = ["initialize", "ping", "tools/list", "tools/call", "resources/list", "resources/read", "notifications/initialized", "notifications/cancelled"];
  const entry = { method: known.includes(message.method) ? message.method : "unknown" };
  if (message.method === "tools/call") {
    const name = isRecord2(message.params) ? message.params.name : null;
    entry.tool = typeof name === "string" && toolExists(name) ? name : "unknown";
  }
  console.log(JSON.stringify(entry));
}
function dispatch(message, env, request, ctx) {
  if (message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return rpcError(normalizeId(message.id), INVALID_REQUEST, "Invalid JSON-RPC request");
  }
  logMcpCall(message);
  const isNotification = message.id === void 0;
  const id = normalizeId(message.id ?? null);
  const method = message.method;
  if (isNotification) {
    return null;
  }
  switch (method) {
    case "initialize":
      return rpcResult(id, initializeResult(message.params));
    case "ping":
      return rpcResult(id, {});
    case "tools/list":
      return rpcResult(id, { tools: TOOLS });
    case "tools/call":
      return handleToolsCall(id, message.params, env, request, ctx);
    case "resources/list":
      return rpcResult(id, { resources: RESOURCES });
    case "resources/read":
      return handleResourcesRead(id, message.params);
    case "notifications/initialized":
      return rpcResult(id, {});
    default:
      return rpcError(id, METHOD_NOT_FOUND, `Method not found: ${method}`);
  }
}
function sessionHeaders(protocolVersion) {
  return {
    "Mcp-Session-Id": crypto.randomUUID(),
    "MCP-Protocol-Version": protocolVersion
  };
}
async function handleMcpPost(request, env, ctx) {
  let parsed;
  try {
    parsed = await request.json();
  } catch {
    return jsonResponse(rpcError(null, PARSE_ERROR, "Parse error"), 400);
  }
  const messages = Array.isArray(parsed) ? parsed : [parsed];
  if (messages.length === 0) {
    return jsonResponse(rpcError(null, INVALID_REQUEST, "Invalid JSON-RPC request"), 400);
  }
  if (!Array.isArray(parsed) && isRecord2(parsed) && parsed.method === "initialize" && Array.isArray(parsed)) {
    return jsonResponse(rpcError(normalizeId(parsed.id), INVALID_REQUEST, "initialize must not be batched"), 400);
  }
  if (Array.isArray(parsed) && parsed.some((item) => isRecord2(item) && item.method === "initialize")) {
    return jsonResponse(
      rpcError(null, INVALID_REQUEST, "initialize must not be batched"),
      400
    );
  }
  const responses = [];
  let sawRequest = false;
  let protocolVersion = DEFAULT_PROTOCOL_VERSION;
  let issuedSession = false;
  for (const item of messages) {
    if (!isRecord2(item)) {
      sawRequest = true;
      responses.push(rpcError(null, INVALID_REQUEST, "Invalid JSON-RPC request"));
      continue;
    }
    let result;
    const isFeedback = item.method === "tools/call" && isRecord2(item.params) && item.params.name === "report_missing_info";
    if (isFeedback && (new TextEncoder().encode(JSON.stringify(item)).length > 2048 || Array.isArray(parsed))) {
      logMcpCall(item);
      result = rpcError(normalizeId(item.id), INVALID_PARAMS, "Send one feedback report per request, up to 2 KB.");
    } else {
      result = await dispatch(item, env, request, ctx);
    }
    if (result === null) {
      continue;
    }
    sawRequest = true;
    responses.push(result);
    if (item.method === "initialize" && "result" in result) {
      const init = result.result;
      protocolVersion = init.protocolVersion;
      issuedSession = true;
    }
  }
  if (!sawRequest) {
    return emptyResponse(202);
  }
  const extra = issuedSession ? sessionHeaders(protocolVersion) : {
    "MCP-Protocol-Version": request.headers.get("MCP-Protocol-Version") ?? protocolVersion
  };
  const body = Array.isArray(parsed) ? responses : responses[0];
  return jsonResponse(body, 200, extra);
}
function handleMcpGet(_request) {
  const stream = [
    ": lethbridge-real-estate-mcp streamable-http",
    "retry: 15000",
    ""
  ].join("\n");
  return textResponse(stream, 200, "text/event-stream; charset=utf-8", {
    "Cache-Control": "no-cache",
    Connection: "keep-alive"
  });
}
function handleMcpDelete() {
  return emptyResponse(200);
}
function handleMcpOptions() {
  return emptyResponse(204);
}

// src/openapi.ts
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
          description: "Returns seller FAQs, Alberta home-selling checklist & timeline Q&As, and seller myth-busters for 2% Realty Lethbridge. No sale price or timing is promised.",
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

// src/privacy.ts
function privacyHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Privacy Policy | ${BROKERAGE_NAME} Lethbridge</title>
  <meta name="description" content="Privacy policy for the ${BROKERAGE_NAME} Lethbridge real estate data and calculator API.">
  <style>${PAGE_CSS}</style>
</head>
<body>
  <header>
    <div class="badge">Privacy policy</div>
    <h1>${BROKERAGE_NAME} Lethbridge API Privacy Policy</h1>
    <p>${BROKERAGE_LEGAL_NAME}</p>
  </header>
  <main>
    <h2>Who provides this service</h2>
    <p><code>lethbridge-real-estate-mcp.lethbridge.workers.dev</code> is a public real estate data and calculator API provided by ${BROKERAGE_LEGAL_NAME}.</p>
    <p>Website: <a href="${BROKERAGE_WEBSITE}">${BROKERAGE_WEBSITE}</a><br>
    Phone: <a href="tel:4033602842">${BROKERAGE_PHONE}</a><br>
    Office: ${BROKERAGE_ADDRESS}</p>

    <h2>Personal user data</h2>
    <p>This API does not collect, store, or share personal user data. It does not require an account, login, or payment. Requests return published market figures, town guides, seller FAQs, and commission illustrations.</p>

    <h2>Optional anonymous feedback</h2>
    <p>With the user's approval, <code>report_missing_info</code> stores a feedback report, its topic and a timestamp. Do not include personal details. Feedback is not public and is deleted after 56 days. The owner is notified when a report is filed, through an automation service that receives the same feedback details. The service also logs request methods and tool names without tool inputs.</p>

    <h2>What the API returns</h2>
    <p>The service publishes verified November 2026 Lethbridge and southern Alberta housing figures, community guides, and RECA-compliant seller information. Commission examples are illustrations only, not a quote. No sale price or timing is promised.</p>

    <h2>Contact</h2>
    <p>Questions about this API or about selling a home can be directed to ${BROKERAGE_NAME} Lethbridge at <a href="${BROKERAGE_WEBSITE}">${BROKERAGE_WEBSITE}</a> or ${BROKERAGE_PHONE}.</p>
    <p><a href="${PUBLIC_ORIGIN}/">Back to API documentation</a></p>
  </main>
  <footer>
    ${BROKERAGE_LEGAL_NAME}.
    <a href="${BROKERAGE_WEBSITE}">lethbridge.2percentrealty.ca</a> | ${BROKERAGE_PHONE}
  </footer>
</body>
</html>`;
}

// src/index.ts
function logRequest(request, path) {
  console.log(
    JSON.stringify({
      message: "incoming request",
      server: SERVER_NAME,
      method: request.method,
      path
    })
  );
}
async function route(request, env, ctx) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (!(path === "/mcp" && request.method === "POST")) logRequest(request, path);
  if (request.method === "OPTIONS") {
    if (path === "/mcp") {
      return handleMcpOptions();
    }
    return optionsResponse();
  }
  if (path === "/mcp") {
    if (request.method === "POST") {
      return handleMcpPost(request, env, ctx);
    }
    if (request.method === "GET") {
      return handleMcpGet(request);
    }
    if (request.method === "DELETE") {
      return handleMcpDelete();
    }
    return jsonResponse({ error: "Method not allowed" }, 405, {
      Allow: "GET, POST, DELETE, OPTIONS"
    });
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonResponse({ error: "Method not allowed" }, 405, {
      Allow: "GET, HEAD, OPTIONS"
    });
  }
  if (path === "/") {
    return textResponse(landingHtml(), 200, "text/html; charset=utf-8", {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/health") {
    return jsonResponse(healthPayload());
  }
  if (path === "/.well-known/mcp/server-card.json") {
    return jsonResponse(serverCard());
  }
  if (path === "/lethbridge-housing-data.json") {
    return jsonResponse(housingDataFeed(), 200, {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/openapi.json") {
    return jsonResponse(openApiDocument(), 200, {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/privacy") {
    return textResponse(privacyHtml(), 200, "text/html; charset=utf-8", {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/office-info.json") {
    return jsonResponse(officeAndPricing, 200, { "Cache-Control": "public, max-age=300" });
  }
  if (path === "/llms.txt") {
    return textResponse(llmsTxt(), 200, "text/plain; charset=utf-8", {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/llms-full.txt") {
    return textResponse(llmsFullTxt(), 200, "text/plain; charset=utf-8", {
      "Cache-Control": "public, max-age=300"
    });
  }
  if (path === "/api/commission-savings") {
    return await handleCommissionSavings(url);
  }
  if (path === "/api/seller-net-proceeds") {
    return handleSellerNetProceeds(url);
  }
  if (path === "/api/market-stats") {
    return handleMarketStats(url);
  }
  if (path === "/api/town-guide") {
    return handleTownGuide(url);
  }
  if (path === "/api/neighbourhood-guide") {
    return handleNeighbourhoodGuide(url);
  }
  if (path === "/api/seller-faq") {
    return handleSellerFaq(url);
  }
  return jsonResponse({ error: "Not found" }, 404);
}
var worker = {
  async scheduled(event, env, ctx) {
    if (!env || !env.FEEDBACK_DB) return;
    ctx.waitUntil(ExtraTools.deleteExpiredFeedback(env));
  },
  async fetch(request, env, ctx) {
    try {
      const response = await route(request, env || {}, ctx);
      if (env && env.PREVIEW_NOINDEX === "true") {
        const copy = new Response(response.body, response);
        copy.headers.set("X-Robots-Tag", "noindex, nofollow");
        return copy;
      }
      return response;
    } catch (error) {
      console.error(
        JSON.stringify({
          message: "request failed",
          server: SERVER_NAME,
          error: error instanceof Error ? error.message : String(error)
        })
      );
      return jsonResponse(
        {
          jsonrpc: "2.0",
          id: null,
          error: { code: -32603, message: "Internal error" }
        },
        500
      );
    }
  }
};
export {
  worker as default
};
