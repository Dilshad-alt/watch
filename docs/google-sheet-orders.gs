/**
 * SUPERSEDED: the website no longer works with this version. It now uses the
 * deployed "DialDaur Orders" script (22 columns, secret key), configured with
 * GOOGLE_APPS_SCRIPT_URL and ORDER_SECRET. Do not deploy this file.
 *
 * DialDaur orders: saves each website order in this Google Sheet and sends an alert.
 *
 * Setup
 * 1. Create a Google Sheet, open Extensions > Apps Script, and paste this whole file.
 * 2. Choose "testOrder" at the top, press Run and allow access.
 *    A TEST row appears in the "Orders" tab and an email arrives. Delete the row.
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 4. Set the web app URL (ends in /exec) as ORDER_SHEET_WEBHOOK_URL
 *    in .env.local and in Vercel > Settings > Environment Variables, then redeploy.
 *
 * Keep the URL private: anyone who has it can add rows.
 * After changing this script: Deploy > Manage deployments > Edit > New version.
 */

// Optional WhatsApp alert through callmebot.com (free, personal use).
// Leave the key empty to turn it off.
const WHATSAPP_PHONE = "923462973219";
const CALLMEBOT_API_KEY = "";

const HEADERS = [
  "Date", "Order ID", "Status", "Name", "Phone", "Other phone", "Address",
  "Landmark", "Map location", "City", "Product", "Color", "Quantity",
  "Unit price", "Discount", "Delivery", "Total", "Payment", "Product link",
];

function doPost(e) {
  try {
    saveOrder(JSON.parse(e.postData.contents));
    return reply({ ok: true });
  } catch (error) {
    console.error(error);
    return reply({ ok: false });
  }
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(
    ContentService.MimeType.JSON
  );
}

// The leading apostrophe keeps values as text, so 0300... keeps its zero
// and customer input can never run as a formula.
function asText(value) {
  return value ? "'" + value : "";
}

function saveOrder(order) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = book.getSheetByName("Orders");
    if (!sheet) {
      sheet = book.insertSheet("Orders");
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
    }

    // The same order sent twice is saved only once.
    const rows = sheet.getLastRow();
    const ids = sheet.getRange(1, 2, rows, 1).getValues();
    if (ids.some((row) => row[0] === order.orderId)) return;

    sheet.getRange(rows + 1, 1, 1, HEADERS.length).setValues([[
      new Date(), asText(order.orderId), "New", asText(order.name),
      asText(order.phone), asText(order.otherPhone), asText(order.address),
      asText(order.landmark), asText(order.mapLocation), asText(order.city),
      asText(order.product), asText(order.color), order.quantity,
      order.unitPrice, order.discount, order.deliveryFee, order.total,
      asText(order.payment), asText(order.productUrl),
    ]]);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  // The order is already saved, so a failed alert must not fail the order.
  [sendEmailAlert, sendWhatsAppAlert].forEach((send) => {
    try {
      send(order);
    } catch (error) {
      console.error(error);
    }
  });
}

function sendEmailAlert(order) {
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: `New order ${order.orderId}: ${order.product}, Rs. ${order.total}`,
    body: [
      `Name: ${order.name}`,
      `Phone: ${order.phone}`,
      `Other phone: ${order.otherPhone || "-"}`,
      `Address: ${order.address}, ${order.city}`,
      `Landmark: ${order.landmark || "-"}`,
      `Map location: ${order.mapLocation || "-"}`,
      "",
      `Watch: ${order.product} (${order.color}) x ${order.quantity}`,
      `Discount: Rs. ${order.discount}`,
      `Delivery: Rs. ${order.deliveryFee}`,
      `Total: Rs. ${order.total}`,
      `Payment: ${order.payment}`,
      "",
      `Message the customer: https://wa.me/92${order.phone.slice(1)}`,
      `All orders: ${SpreadsheetApp.getActiveSpreadsheet().getUrl()}`,
    ].join("\n"),
  });
}

// Customer details are left out because this goes through a third party.
function sendWhatsAppAlert(order) {
  if (!CALLMEBOT_API_KEY) return;

  const text =
    `New DialDaur order ${order.orderId}\n${order.product} (${order.color}) x ` +
    `${order.quantity}\nTotal: Rs. ${order.total}\n${order.payment}\n` +
    "See the Google Sheet for customer details.";
  UrlFetchApp.fetch(
    `https://api.callmebot.com/whatsapp.php?phone=${WHATSAPP_PHONE}` +
      `&text=${encodeURIComponent(text)}&apikey=${CALLMEBOT_API_KEY}`
  );
}

function testOrder() {
  saveOrder({
    orderId: `TEST-${Date.now()}`, name: "Test", phone: "03001234567",
    otherPhone: "", address: "Test address", landmark: "", mapLocation: "",
    city: "Karachi", product: "Test watch", color: "Test", quantity: 1,
    unitPrice: 1, discount: 0, deliveryFee: 200, total: 201,
    payment: "Cash on Delivery", productUrl: "",
  });
}
