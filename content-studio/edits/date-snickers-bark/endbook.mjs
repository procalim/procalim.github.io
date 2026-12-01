// The end card's book (v7, 2026-12-01): public/brand/book/on-screen.jpg, the tablet and phone cropped, rounded, with a
// soft shadow, on a transparent 1080x1920 frame. Usage (sandbox): node endbook.mjs on-screen.jpg book.png
import { chromium } from "/usr/local/lib/node_modules/playwright/index.mjs";
import fs from "fs";
const [src, out] = process.argv.slice(2);
const b64 = fs.readFileSync(src).toString("base64");
const html = `<html><body style="margin:0;width:1080px;height:1920px;background:transparent">
<div style="position:absolute;left:150px;top:300px;width:780px;height:888px;border-radius:28px;overflow:hidden;
box-shadow:0 18px 60px rgba(0,0,0,.6);background:url(data:image/jpeg;base64,${b64}) -77px -169px/922px 1153px no-repeat"></div>
</body></html>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.setContent(html);
await page.screenshot({ path: out, omitBackground: true });
await browser.close();
