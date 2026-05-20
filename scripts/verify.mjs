// Headless E2E walk-through of the qualification form using the system Chrome.
// Run with the dev server up: node scripts/verify.mjs
import puppeteer from "puppeteer-core";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const URL = "http://localhost:3000";
const OUT = "scripts/shots";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: "new",
    args: ["--no-sandbox"],
  });

  const results = [];
  const log = (label, ok, extra = "") =>
    results.push(`${ok ? "PASS" : "FAIL"}  ${label}${extra ? "  — " + extra : ""}`);

  // ---- Desktop ----
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  let leadLogged = null;
  page.on("console", (m) => {
    const t = m.text();
    if (t.includes("[Nexum Qualified Lead]")) leadLogged = t;
  });

  await page.goto(URL, { waitUntil: "networkidle0" });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "networkidle0" });
  await sleep(400);

  await page.screenshot({ path: `${OUT}/desktop-step1.png` });
  log("Desktop carga y renderiza paso 1", await page.$("#fullName") !== null);

  // The desktop form is the first visible RightPanel. Scope to the visible one.
  const visibleNumberSel = "#fullName";
  await page.type("#fullName", "Juan Pablo Rosso");
  await page.type("#email", "juan@nexumai.online");
  await page.type("#whatsappNumber", "99 123 456");
  await sleep(300);

  // All step-1 fields are valid, so Next should advance.
  await clickNext(page);
  await sleep(600);
  const onStep2 = await page.$eval("body", (b) =>
    b.innerText.includes("Contanos sobre tu negocio"),
  );
  log("Avanza a paso 2", onStep2);
  await page.screenshot({ path: `${OUT}/desktop-step2.png` });

  await page.type("#company", "Nexum AI");
  await page.type("#website", "@juanpablo.rosso");
  // Open the industry select (Radix) and pick an option.
  await page.click("#industry");
  await sleep(300);
  await page.evaluate(() => {
    const items = [...document.querySelectorAll('[role="option"]')];
    const target = items.find((el) => el.textContent.includes("SaaS"));
    target?.click();
  });
  await sleep(300);

  await clickNext(page);
  await sleep(500);
  const onStep3 = await page.$eval("body", (b) =>
    b.innerText.includes("Última parte"),
  );
  log("Avanza a paso 3", onStep3);

  // Select radios + checkboxes (custom). Click by visible label text.
  await clickByLabel(page, "USD 15.000 - 50.000");
  await clickByLabel(page, "Ventas / appointment setting");
  await clickByLabel(page, "Automatización de procesos internos");
  await clickByLabel(page, "Inmediatamente");
  await page.type("#context", "Queremos automatizar la primera respuesta de WhatsApp del equipo de ventas.");
  await sleep(200);
  await page.screenshot({ path: `${OUT}/desktop-step3.png` });

  await clickNext(page);
  // Wait for the 1200ms artificial delay + success render.
  await sleep(2000);
  const onSuccess = await page.$eval("body", (b) =>
    b.innerText.includes("Recibimos tu"),
  );
  log("Muestra pantalla de éxito (sin redirect)", onSuccess);
  log("URL no cambió tras submit", page.url() === URL + "/", page.url());
  log("Lead logueado en consola", leadLogged !== null, leadLogged ? "ok" : "no log");

  // Confirm the persisted lead in localStorage has the expected shape.
  const lead = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("nexum_qualified_lead") || "null"),
  );
  log(
    "localStorage tiene lead completo",
    !!lead && lead.fullName === "Juan Pablo Rosso" && lead.industry === "saas" &&
      Array.isArray(lead.areas) && lead.areas.length === 2 && !!lead.timestamp,
    lead ? JSON.stringify(lead) : "null",
  );
  const progressCleared = await page.evaluate(
    () => localStorage.getItem("nexum_form_progress") === null,
  );
  log("Progreso limpiado tras submit", progressCleared);
  await page.screenshot({ path: `${OUT}/desktop-success.png` });

  // ---- Persistence test: refresh mid-form recovers progress ----
  const p2 = await browser.newPage();
  await p2.setViewport({ width: 1440, height: 900 });
  await p2.goto(URL, { waitUntil: "networkidle0" });
  await p2.evaluate(() => localStorage.clear());
  await p2.reload({ waitUntil: "networkidle0" });
  await sleep(300);
  await p2.type("#fullName", "Persistencia Test");
  await p2.type("#email", "p@test.com");
  await p2.type("#whatsappNumber", "1122334455");
  await clickNext(p2);
  await sleep(700);
  await p2.reload({ waitUntil: "networkidle0" });
  await sleep(500);
  const recovered = await p2.$eval("body", (b) =>
    b.innerText.includes("Contanos sobre tu negocio"),
  );
  const nameKept = await p2.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem("nexum_form_progress") || "{}");
    return saved?.values?.fullName === "Persistencia Test" && saved?.step === 2;
  });
  log("Refresh recupera paso 2", recovered);
  log("Refresh recupera datos cargados", nameKept);

  // ---- Mobile ----
  const m = await browser.newPage();
  await m.setViewport({ width: 375, height: 812, isMobile: true });
  await m.goto(URL, { waitUntil: "networkidle0" });
  await m.evaluate(() => localStorage.clear());
  await m.reload({ waitUntil: "networkidle0" });
  await sleep(400);
  await m.screenshot({ path: `${OUT}/mobile-step1.png`, fullPage: true });
  const mobileOk = await m.$("#fullName") !== null;
  log("Mobile (375px) renderiza form", mobileOk);

  await browser.close();

  console.log("\n==== RESULTADOS DE VERIFICACIÓN ====");
  console.log(results.join("\n"));
  const failed = results.filter((r) => r.startsWith("FAIL"));
  console.log(`\n${results.length - failed.length}/${results.length} OK`);
  if (failed.length) process.exitCode = 1;
}

async function clickNext(page) {
  // Click the visible "Siguiente/ENVIAR" button (gradient, flex-1).
  await page.evaluate(() => {
    const btns = [...document.querySelectorAll("button")].filter((b) => {
      const t = b.textContent || "";
      return t.includes("Siguiente") || t.includes("ENVIAR");
    });
    // pick the one that is actually visible (offsetParent !== null)
    const vis = btns.find((b) => b.offsetParent !== null) || btns[0];
    vis?.click();
  });
}

async function clickByLabel(page, text) {
  await page.evaluate((t) => {
    const labels = [...document.querySelectorAll("label")];
    const target = labels.find(
      (l) => l.textContent?.trim() === t && l.offsetParent !== null,
    );
    target?.click();
  }, text);
  await sleep(120);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
