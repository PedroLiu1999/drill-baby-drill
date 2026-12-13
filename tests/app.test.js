const test = require("node:test");
const assert = require("node:assert/strict");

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
    postcode: "M20 2RN",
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
    postcode: "SK4",
    mobile: "",
    email: "raj@example.co.uk",
    description: "Assemble a 2-door wardrobe."
  });
  assert.equal(res.ok, true);
  assert.deepEqual(res.errors, []);
});

test("validateJobRequest rejects missing mobile AND email", () => {
  const res = validateJobRequest({
    name: "Sam",
    postcode: "M21",
    mobile: "",
    email: "",
    description: "Fix garden gate latch."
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
    postcode: "M20 2RN",
    mobile: "07700 900555",
    email: "",
    service: "TV & Shelf Mounting",
    timing: "This Week",
    urgent: true,
    description: "Hang floating shelf"
  });
  assert.ok(href.startsWith("mailto:hello%40drillbabydrill.example.co.uk?subject="));
  const decoded = decodeURIComponent(href);
  assert.ok(decoded.includes("M20 2RN"));
  assert.ok(decoded.includes("TV & Shelf Mounting"));
  assert.ok(decoded.includes("Weekend / Urgent: Yes"));
  assert.ok(decoded.includes("Hang floating shelf"));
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

test("site-config uses UK localisation, GBP pricing, and Gas Safe / Part P exclusions", () => {
  assert.ok(config.callOutMinimum.includes("£"));
  assert.ok(config.hourlyGuideRate.includes("£"));
  for (const svc of config.services) {
    assert.ok(svc.guidePrice.includes("£"), `Expected £ in ${svc.name}`);
  }

  const allText = JSON.stringify(config);
  assert.equal(allText.includes("$"), false, "Should not contain USD $");
  assert.equal(/\b(ZIP|Venmo|Zelle|Drywall)\b/i.test(allText), false, "Should use UK terms");
  assert.ok(config.weDontDo.some((item) => item.includes("Gas Safe")));
  assert.ok(config.weDontDo.some((item) => item.includes("Part P")));
});
