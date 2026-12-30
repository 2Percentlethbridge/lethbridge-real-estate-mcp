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
