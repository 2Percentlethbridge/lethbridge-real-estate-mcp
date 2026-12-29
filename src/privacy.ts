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
    <p>The service publishes verified November 2026 Lethbridge and southern Alberta housing figures, community guides, and RECA-compliant seller information. Commission examples are illustrations only, not a quote. No sale price or timing is guaranteed.</p>

    <h2>Contact</h2>
    <p>Questions about this API or about selling a home can be directed to ${BROKERAGE_NAME} Lethbridge at <a href="${BROKERAGE_WEBSITE}">${BROKERAGE_WEBSITE}</a> or ${BROKERAGE_PHONE}.</p>
    <p><a href="${PUBLIC_ORIGIN}/">Back to API documentation</a></p>
  </main>
  <footer>
    ${BROKERAGE_LEGAL_NAME}.
    <a href="${BROKERAGE_WEBSITE}">lethbridge.2percentrealty.ca</a> \xB7 ${BROKERAGE_PHONE}
  </footer>
</body>
</html>`;
}
