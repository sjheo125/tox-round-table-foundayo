const { chromium } = require("playwright");
const path = require("path");

(async () => {
  const input = path.resolve("foundayo_label_pmr_pmc_summary.html");
  const output = path.resolve("output/pdf/foundayo_label_pmr_pmc_summary_A4_landscape_footer.pdf");
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  });
  const page = await browser.newPage({ viewport: { width: 1123, height: 794 } });
  await page.goto(`file:///${input.replace(/\\/g, "/")}`, { waitUntil: "networkidle" });
  await page.pdf({
    path: output,
    format: "A4",
    landscape: true,
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: "<div></div>",
    footerTemplate: `
      <div style="width:100%; font-size:8px; color:#5b6773; padding:0 8mm; display:flex; justify-content:space-between; font-family:Arial, sans-serif;">
        <span>Tox Round Table (2026-08-24)</span>
        <span>Page <span class="pageNumber"></span> / <span class="totalPages"></span></span>
      </div>
    `,
    margin: { top: "8mm", right: "8mm", bottom: "12mm", left: "8mm" },
    preferCSSPageSize: true,
  });
  await browser.close();
  console.log(output);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
