import { resolve4, resolveCname } from "node:dns/promises";

const siteUrl = process.env.SITE_URL || "https://www.vikingagm.com";
const expectedHost = new URL(siteUrl).hostname;
const checks = [
  { path: "/", expectTypes: ["text/html"], expectText: "Hubei Viking Technology" },
  { path: "/zh/", expectTypes: ["text/html"], expectText: "AGM" },
  {
    path: "/request-agm-separator-sample/",
    expectTypes: ["text/html"],
    expectText: "Request a Sample"
  },
  {
    path: "/zh/request-agm-separator-sample/",
    expectTypes: ["text/html"],
    expectText: "申请样品"
  },
  {
    path: "/downloads/viking-agm-technical-capability.pdf",
    expectTypes: ["application/pdf"],
    expectText: "%PDF"
  },
  {
    path: "/sitemap.xml",
    expectTypes: ["application/xml", "text/xml"],
    expectText: "https://www.vikingagm.com/zh/"
  },
  {
    path: "/robots.txt",
    expectTypes: ["text/plain"],
    expectText: "Sitemap: https://www.vikingagm.com/sitemap.xml"
  },
  ...[
    "/__viking-missing-page-check__/",
    "/_not-found",
    "/_not-found/",
    "/upload/4344102253.m3u8",
    "/upload/4344102240.m3u8"
  ].map((path) => ({
    path,
    expectStatus: 404,
    expectTypes: ["text/html"],
    expectText: 'content="noindex"'
  }))
];

function pass(message) {
  console.log(`PASS ${message}`);
}

function warn(message) {
  console.warn(`WARN ${message}`);
}

function fail(message) {
  console.error(`FAIL ${message}`);
  process.exitCode = 1;
}

async function checkUrl({ path, expectTypes, expectText, expectStatus = 200 }) {
  const url = new URL(path, siteUrl);
  const response = await fetch(url, {
    redirect: expectStatus === 404 ? "manual" : "follow",
    headers: {
      "User-Agent": "vikingagm-production-check/1.0"
    }
  });

  if (response.status !== expectStatus) {
    fail(`${url.href} returned ${response.status}, expected ${expectStatus}`);
    return;
  }
  pass(`${url.href} returns HTTP ${expectStatus}`);

  const contentType = response.headers.get("content-type") || "";
  if (!expectTypes.some((type) => contentType.includes(type))) {
    fail(`${url.href} content-type is ${contentType || "missing"}`);
  } else {
    pass(`${url.href} content-type is ${contentType}`);
  }

  const text = await response.text();
  if (text.includes(expectText)) {
    pass(`${url.href} contains expected content`);
  } else {
    fail(`${url.href} does not contain expected content`);
  }
}

try {
  const cnames = await resolveCname(expectedHost);
  pass(`${expectedHost} CNAME: ${cnames.join(", ")}`);
  if (!cnames.some((name) => /volc|byte|cdn/i.test(name))) {
    warn(`${expectedHost} CNAME does not look like a Volcengine CDN hostname yet`);
  }
} catch {
  try {
    const addresses = await resolve4(expectedHost);
    pass(`${expectedHost} A: ${addresses.join(", ")}`);
    warn(`${expectedHost} has A records instead of a CDN CNAME`);
  } catch (error) {
    warn(`DNS lookup failed for ${expectedHost}: ${error.message}`);
  }
}

for (const check of checks) {
  try {
    await checkUrl(check);
  } catch (error) {
    fail(`${new URL(check.path, siteUrl).href} check failed: ${error.message}`);
  }
}

try {
  const apexResponse = await fetch("https://vikingagm.com/redirect-check?source=prod", {
    redirect: "manual",
    headers: {
      "User-Agent": "vikingagm-production-check/1.0"
    }
  });
  const location = apexResponse.headers.get("location");

  if (
    apexResponse.status === 301 &&
    location === "https://www.vikingagm.com/redirect-check?source=prod"
  ) {
    pass("apex HTTPS preserves path and query while redirecting to www");
  } else {
    fail(
      `apex HTTPS redirect returned ${apexResponse.status} with location ${
        location || "missing"
      }`
    );
  }
} catch (error) {
  fail(`apex HTTPS redirect check failed: ${error.message}`);
}
