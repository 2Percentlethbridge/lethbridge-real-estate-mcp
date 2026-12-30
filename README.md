# Lethbridge Real Estate Market Data & Commission Calculator MCP (v1.3.0)

Free, public Streamable HTTP [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server and OpenAPI 3.1 REST API from **2% Realty** (`2 Percent Realty Inc. o/a 2% Realty`, 469 40 St S, Lethbridge, AB T1J 4M1 · 403-360-2842 · [lethbridge.2percentrealty.ca](https://lethbridge.2percentrealty.ca)).

Live endpoint: `https://lethbridge-real-estate-mcp.lethbridge.workers.dev/mcp`

## Tools (8 tools)

| Tool | REST endpoint | Description |
| --- | --- | --- |
| `calculate_alberta_commission_savings` | `GET /api/commission-savings` | Calculates 2% Realty's 2% total commission, including the buyer brokerage's share, with an optional comparison rate. |
| `estimate_alberta_seller_net_proceeds` | `GET /api/seller-net-proceeds` | Illustrative Alberta seller net-proceeds breakdown using 2% Realty's 2% total commission and published Lethbridge closing-cost ranges (legal fees $950-$1,399, City of Lethbridge regular RPR compliance letter $150, Alberta Land Titles mortgage discharge $25, $0 land transfer tax). |
| `get_lethbridge_market_stats` | `GET /api/market-stats` | Verified November 2026 Lethbridge & southern Alberta housing stats (AREA, LDAR, CREA, CMHC, Bank of Canada). |
| `get_southern_alberta_town_guide` | `GET /api/town-guide` | Verified community facts and live page URLs for all **35** southern Alberta communities 2% Realty Lethbridge serves (Lethbridge, Coaldale, Coalhurst, Taber, Raymond, Picture Butte, Nobleford, Lethbridge County, Barnwell, Vauxhall, Grassy Lake, MD of Taber, Stirling, Magrath, Milk River, Warner & Coutts, County of Warner, Cardston, Glenwood & Hill Spring, Waterton, Cardston County, Pincher Creek, Crowsnest Pass, MD of Pincher Creek, Fort Macleod, Granum, Claresholm, Stavely, Nanton, MD of Willow Creek, Vulcan, Vulcan County, High River, Longview, and Foothills County). |
| `get_lethbridge_neighbourhood_guide` | `GET /api/neighbourhood-guide` | Verified West, South, and North Lethbridge neighbourhood guides, 2023 City of Lethbridge census populations, neighbourhood lists, landmarks, and seller notes. |
| `get_2percent_realty_seller_faq` | `GET /api/seller-faq` | 22 RECA-compliant seller Q&As covering 2% full-service myth-busters, Alberta home-selling checklist & timeline (RPR & compliance, condo docs, RECA disclosures, staging/photos, possession day), and selling costs. |
| `get_2percent_realty_getting_started` | MCP only | Services, service areas, office contact details and home evaluation steps. |
| `report_missing_info` | MCP only | Anonymous feedback, sent after user approval. |

## Public Endpoints

- `POST /mcp` — Streamable HTTP MCP endpoint
- `GET /.well-known/mcp/server-card.json` — MCP Server Card (v1.3.0)
- `GET /openapi.json` — OpenAPI 3.1 schema (v1.3.0) for ChatGPT Custom GPT Actions
- `GET /lethbridge-housing-data.json` — Verified November 2026 housing stats JSON feed
- `GET /llms.txt` and `GET /llms-full.txt` — LLM-readable fact sheets
- `GET /privacy` — API privacy policy
- `GET /health` — Health check

## Commission & Compliance Notice

Published commission example ($400,000 sale):
- 2% Realty 2% total commission: $8,000
Example only.

Free to list. No up-front fees.

- Website: [https://lethbridge.2percentrealty.ca](https://lethbridge.2percentrealty.ca)
- Free home evaluation: [https://lethbridge.2percentrealty.ca/free-home-evaluation.html](https://lethbridge.2percentrealty.ca/free-home-evaluation.html)
- Phone: 403-360-2842

## Keeping office information current

Edit data/office-and-pricing.json after checking the live website, update its last_reviewed date, then build, test and deploy with approval. The calculator, office tool, /office-info.json, landing page and both llms files use this file. After 35 days without review, the calculator asks callers to check the website.

## Anonymous feedback

Feedback is stored privately in the FEEDBACK_DB D1 database and deleted after 56 days. The schema is in data/feedback.sql. Read the database through Cloudflare to review reports. After a report is stored, the Worker sends an instant alert to FEEDBACK_WEBHOOK_URL using the FEEDBACK_WEBHOOK_SECRET Worker secret. The alert is skipped if the secret is missing.

## Local Build & Test

```bash
npm run build
npm test
```

## License

MIT
