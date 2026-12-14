const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const config = require("../site-config.js");
const {
  formatHitCount,
  nextHitCount,
  validateJobRequest,
  buildMailtoHref
} = require("../app.js");

test("validateJobRequest accepts valid payload with mobile only", () => {
  const res = validateJobRequest({
    name: "Claire",
    postcode: "DH1 3LE",
    mobile: "07700 900111",
    email: "",
    description: "Mount a 55-inch TV on a brick wall."
  });
  assert.equal(res.ok, true);
  assert.deepEqual(res.errors, []);
});

test("validateJobRequest accepts valid payload with email only", () => {
  const res = validateJobRequest({
    name: "Raj",
    postcode: "DH1",
    mobile: "",
    email: "raj@example.co.uk",
    description: "Board the loft over insulation."
  });
  assert.equal(res.ok, true);
  assert.deepEqual(res.errors, []);
});

test("validateJobRequest rejects missing mobile AND email", () => {
  const res = validateJobRequest({
    name: "Sam",
    postcode: "DH7",
    mobile: "",
    email: "",
    description: "Balance downstairs radiators."
  });
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes("mobile number or an email")));
});

test("validateJobRequest rejects missing required fields and malformed email", () => {
  const res = validateJobRequest({
    name: "",
    postcode: "",
    mobile: "",
    email: "not-an-email",
    description: ""
  });
  assert.equal(res.ok, false);
  assert.equal(res.errors.length, 4);
});

test("buildMailtoHref encodes subject and Job Request details", () => {
  const href = buildMailtoHref("hello@drillbabydrill.example.co.uk", "Drill Baby Drill", {
    name: "Alex",
    postcode: "DH1 3LE",
    mobile: "07700 900555",
    email: "",
    service: "TV, projector and AV setup",
    timing: "This Week",
    urgent: true,
    description: "Align ceiling projector and screen"
  });
  assert.ok(href.startsWith("mailto:hello%40drillbabydrill.example.co.uk?subject="));
  const decoded = decodeURIComponent(href);
  assert.ok(decoded.includes("DH1 3LE"));
  assert.ok(decoded.includes("TV, projector and AV setup"));
  assert.ok(decoded.includes("Weekend / Urgent: Yes"));
  assert.ok(decoded.includes("Align ceiling projector and screen"));
});

test("formatHitCount pads to 6 digits and nextHitCount increments safely", () => {
  assert.equal(formatHitCount(428), "000428");

  const mem = new Map();
  const mockStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, v)
  };
  assert.equal(nextHitCount(mockStorage, 427), 428);
  assert.equal(nextHitCount(mockStorage, 427), 429);

  const brokenStorage = {
    getItem: () => { throw new Error("quota"); },
    setItem: () => { throw new Error("quota"); }
  };
  assert.equal(nextHitCount(brokenStorage, 427), 428);
});

test("site-config uses UK localisation, GBP pricing, Gas Safe / Part P exclusions, and all 8 real jobs", () => {
  assert.ok(config.callOutMinimum.includes("£"));
  assert.ok(config.hourlyGuideRate.includes("£"));
  for (const svc of config.services) {
    assert.ok(svc.guidePrice.includes("£"), `Expected £ in ${svc.name}`);
  }

  const allText = JSON.stringify(config).toLowerCase();
  assert.equal(allText.includes("$"), false, "Should not contain USD $");
  assert.equal(/\b(zip|venmo|zelle|drywall)\b/i.test(allText), false, "Should use UK terms");
  assert.ok(config.weDontDo.some((item) => item.includes("Gas Safe")));
  assert.ok(config.weDontDo.some((item) => item.includes("Part P")));

  for (const keyword of [
    "peter liu",
    "luke chin",
    "external",
    "repiping",
    "balancing",
    "car panel dent",
    "loft boarding",
    "smart light switch",
    "flat panel tv",
    "projector",
    "garage roof",
    "spark plug",
    "oil and filter"
  ]) {
    assert.ok(allText.includes(keyword), `Expected config to include "${keyword}"`);
  }

  assert.ok(config.serviceArea.includes("Durham"));
  const root = path.resolve(__dirname, "..");
  for (const file of ["site-config.js", "index.html"]) {
    const content = fs.readFileSync(path.join(root, file), "utf8");
    for (const oldPlace of ["Manchester", "Didsbury", "Chorlton"]) {
      assert.equal(content.includes(oldPlace), false, `${file} should not contain ${oldPlace}`);
    }
  }
});

test("unslop: site copy has no em dashes, en dashes, or curly quotes", () => {
  const root = path.resolve(__dirname, "..");
  for (const file of ["site-config.js", "index.html", "app.js"]) {
    const content = fs.readFileSync(path.join(root, file), "utf8");
    for (const forbidden of ["\u2014", "\u2013", "\u201C", "\u201D", "&mdash;", "&ldquo;", "&rdquo;", "\\u2014", "\\u201C", "\\u201D"]) {
      assert.equal(content.includes(forbidden), false, `${file} should not contain ${forbidden}`);
    }
  }
});
