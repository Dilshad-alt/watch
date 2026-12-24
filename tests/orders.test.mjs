// Runs the real route against a local mock of the Google Apps Script web app.
// Nothing here contacts Google; all customer details are dummy data.
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { registerHooks } from "node:module";
import { after, before, beforeEach, mock, test } from "node:test";

registerHooks({
  resolve(specifier, context, next) {
    return specifier.startsWith("@/")
      ? next(new URL(`../src/${specifier.slice(2)}.js`, import.meta.url).href, context)
      : next(specifier, context);
  },
});

const SECRET = "test-secret";
let POST;
let server;
let mockUrl;
let received;
let reply;
let logs;
let ipCount = 0;

before(async () => {
  // Like Apps Script: takes the POST, then redirects to the JSON answer.
  server = createServer(async (request, response) => {
    if (request.method === "GET") return response.end(reply());
    let raw = "";
    for await (const chunk of request) raw += chunk;
    received.push(JSON.parse(raw));
    response.writeHead(302, { Location: "/result" }).end();
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  mockUrl = `http://127.0.0.1:${server.address().port}/exec`;

  delete process.env.SITE_URL;
  process.env.NEXT_PUBLIC_SITE_URL = "https://example.test";
  ({ POST } = await import("../src/app/api/orders/route.js"));

  for (const method of ["error", "warn"]) {
    mock.method(console, method, (...args) => logs.push(args.join(" ")));
  }
});

after(() => server.close());

beforeEach(() => {
  process.env.GOOGLE_APPS_SCRIPT_URL = mockUrl;
  process.env.ORDER_SECRET = SECRET;
  received = [];
  logs = [];
  reply = () =>
    JSON.stringify({ success: true, orderId: "DD-TEST2345", emailStatus: "Sent" });
});

const order = (changes) => ({
  orderId: "DD-TEST2345",
  slug: "citizen-l-arcly",
  color: "Pink Pearl Dial / Rose Gold Case",
  quantity: 2,
  payment: "cod",
  name: "TEST Customer",
  phone: "0300 1234567",
  otherPhone: "",
  address: "TEST House 1, Street 2",
  landmark: "",
  mapLocation: "",
  website: "",
  ...changes,
});

async function send(body, { ip = `test-${ipCount++}`, headers } = {}) {
  const response = await POST(
    new Request("http://localhost/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": ip,
        ...headers,
      },
      body: typeof body === "string" ? body : JSON.stringify(body),
    })
  );
  return { status: response.status, body: await response.json() };
}

test("COD order sends the exact contract, with empty optional fields", async () => {
  const result = await send(order());
  assert.deepEqual(result, { status: 200, body: { ok: true, orderId: "DD-TEST2345" } });
  assert.deepEqual(received, [
    {
      secret: SECRET,
      orderId: "DD-TEST2345",
      fullName: "TEST Customer",
      mobileNumber: "03001234567",
      otherPhoneNumber: "",
      address: "TEST House 1, Street 2",
      landmark: "",
      googleMapsLocation: "",
      productName: "Citizen L Arcly",
      productVariant: "Pink Pearl Dial / Rose Gold Case",
      productImage: "https://example.test/images/watches/citizen-l-arcly/1.webp",
      quantity: 2,
      subtotal: 4998,
      deliveryCharges: 200,
      discount: 0,
      totalAmount: 5198,
      paymentMethod: "cod",
    },
  ]);
});

test("advance order gets 5% off and all optional fields are kept", async () => {
  await send(
    order({
      payment: "advance",
      otherPhone: "+92 321 7654321",
      landmark: "TEST Park",
      mapLocation: "https://maps.app.goo.gl/test",
    })
  );
  const [sent] = received;
  assert.equal(sent.paymentMethod, "online_advance");
  assert.equal(sent.discount, 250);
  assert.equal(sent.totalAmount, 4948);
  assert.equal(sent.otherPhoneNumber, "03217654321");
  assert.equal(sent.landmark, "TEST Park");
  assert.equal(sent.googleMapsLocation, "https://maps.app.goo.gl/test");
});

test("prices sent by the browser are ignored", async () => {
  await send(order({ subtotal: 1, total: 1, totalAmount: 1, discount: 9999, pricePkr: 1 }));
  assert.equal(received[0].totalAmount, 5198);
  assert.equal(received[0].discount, 0);
});

test("customer text cannot become a spreadsheet formula", async () => {
  await send(order({ name: '=IMPORTXML("x")', address: " +-@House\n1" }));
  assert.equal(received[0].fullName, 'IMPORTXML("x")');
  assert.equal(received[0].address, "House 1");
});

for (const [label, changes] of Object.entries({
  "missing name": { name: " " },
  "missing phone": { phone: "" },
  "missing address": { address: undefined },
  "wrong phone": { phone: "0300 12345" },
  "landline phone": { phone: "02134567890" },
  "wrong other phone": { otherPhone: "123" },
  "unknown watch": { slug: "nope" },
  "unknown color": { color: "nope" },
  "unknown payment": { payment: "paid" },
  "payment in a list": { payment: ["cod"] },
  "zero quantity": { quantity: 0 },
  "fractional quantity": { quantity: 1.5 },
  "text quantity": { quantity: "2" },
  "huge quantity": { quantity: 1001 },
  "bad order ID": { orderId: "1" },
  "filled honeypot": { website: "spam" },
})) {
  test(`rejects ${label}`, async () => {
    const result = await send(order(changes));
    assert.deepEqual(result, { status: 400, body: { ok: false, error: "invalid" } });
    assert.equal(received.length, 0);
  });
}

test("rejects malformed, oversized and non-JSON requests", async () => {
  assert.equal((await send("{")).status, 400);
  assert.equal((await send("null")).status, 400);
  assert.equal((await send(order({ landmark: "x".repeat(20_000) }))).status, 413);
  assert.equal(
    (await send(order(), { headers: { "Content-Type": "text/plain" } })).status,
    415
  );
  assert.equal(received.length, 0);
});

test("duplicate answer counts as a received order", async () => {
  reply = () =>
    JSON.stringify({ success: true, duplicate: true, orderId: "DD-TEST2345", emailStatus: "Sent" });
  assert.equal((await send(order())).body.ok, true);
});

test("failed email still confirms the order, without telling the customer", async () => {
  reply = () =>
    JSON.stringify({ success: true, orderId: "DD-TEST2345", emailStatus: "Failed" });
  assert.deepEqual(await send(order()), {
    status: 200,
    body: { ok: true, orderId: "DD-TEST2345" },
  });
  assert.equal(received.length, 1);
  assert.match(logs.join(), /email alert failed/);
});

test("failures are reported without leaking details", async () => {
  const unavailable = { status: 502, body: { ok: false, error: "unavailable" } };

  reply = () => JSON.stringify({ success: false, error: `bad ${SECRET}` });
  assert.deepEqual(await send(order()), unavailable);
  reply = () => JSON.stringify({ orderId: "DD-TEST2345" });
  assert.deepEqual(await send(order()), unavailable);
  reply = () => "<html>Sign in</html>";
  assert.deepEqual(await send(order()), unavailable);
  process.env.GOOGLE_APPS_SCRIPT_URL = "http://127.0.0.1:1/exec";
  assert.deepEqual(await send(order()), unavailable);

  assert.equal(logs.length, 4);
  assert.doesNotMatch(logs.join(), /test-secret|TEST Customer|03001234567|127\.0\.0\.1/);
});

test("missing configuration does not confirm the order", async () => {
  delete process.env.ORDER_SECRET;
  assert.equal((await send(order())).status, 503);
  assert.equal(received.length, 0);
});

test("limits repeated orders from one address", async () => {
  for (let i = 0; i < 10; i++) {
    assert.equal((await send(order(), { ip: "busy" })).status, 200);
  }
  assert.equal((await send(order(), { ip: "busy" })).status, 429);
  assert.equal((await send(order(), { ip: "other" })).status, 200);
});
