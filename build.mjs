// Rebuilds the single-file Cloudflare Worker (dist/worker.js) from the split source files.
// The source files share one module scope, so they are concatenated in dependency order.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const ORDER = [
  "src/constants.ts", "src/http.ts", "DATA", "src/data.ts", "OFFICE", "src/extra-tools.ts", "src/commission.ts", "src/tools.ts",
  "src/api.ts", "src/resources.ts", "src/discovery.ts", "src/feeds.ts", "src/styles.ts",
  "src/landing.ts", "src/llms.ts", "src/mcp.ts", "src/openapi.ts", "src/privacy.ts", "src/index.ts"
];

const parts = ["/* lethbridge-real-estate-mcp v1.3.0 - self-contained Cloudflare Worker ES module */\n"];
for (const item of ORDER) {
  if (item === "DATA") {
    const data = JSON.parse(readFileSync("data/verified-data.json", "utf8"));
    const lit = JSON.stringify(data, null, 2).split("\n").map((l, i) => (i ? "  " + l : l)).join("\n");
    parts.push(`// data/verified-data.json\nvar verifiedData = ${lit};\n`);
    continue;
  }
  if (item === "OFFICE") {
    const office = JSON.parse(readFileSync("data/office-and-pricing.json", "utf8"));
    const lit = JSON.stringify(office, null, 2);
    parts.push("// data/office-and-pricing.json\nvar officeAndPricing = " + lit + ";\n");
    continue;
  }
  let body = readFileSync(item, "utf8").replace(/\n+$/, "");
  if (item === "src/data.ts") {
    body = body.split("\n").filter((l) => !l.startsWith('import verifiedData from')).join("\n").replace(/^\n+/, "");
  }
  parts.push(`// ${item}\n${body}\n`);
}
mkdirSync("dist", { recursive: true });
writeFileSync("dist/worker.js", parts.join("\n"));
console.log("wrote dist/worker.js");
