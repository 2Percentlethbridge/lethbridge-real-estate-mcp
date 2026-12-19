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
