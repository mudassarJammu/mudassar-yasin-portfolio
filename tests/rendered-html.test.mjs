import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

test("renders production portfolio metadata and content", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  const html = await response.text();
  assert.match(html, /<title>Mudassar Yasin \| Laravel Backend Developer<\/title>/i);
  assert.match(html, /<meta(?=[^>]*property=["']og:image["'])(?=[^>]*content=["'][^"']*\/og\.png["'])[^>]*>/i);
  assert.match(html, /Laravel engineering for/i);
  assert.match(html, /Paysavo Fintech Platform/i);
  assert.match(html, /mudassar-yasin\.jpeg/i);
  assert.match(html, /linkedin\.com\/in\/mudassar-fareedi-b24b44280/i);
  assert.match(html, /wa\.me\/923039871758/i);
  assert.match(html, /class=["']contact-directory["']/i);
  assert.doesNotMatch(html, /contact-channel-grid/i);
  assert.doesNotMatch(html, /codex-preview/i);
});

test("keeps the Vercel static portfolio theme and profile asset in sync", async () => {
  const staticRoot = new URL("../static-portfolio/", import.meta.url);
  const [html, css, image] = await Promise.all([
    readFile(new URL("index.html", staticRoot), "utf8"),
    readFile(new URL("assets/css/style.css", staticRoot), "utf8"),
    stat(new URL("assets/images/mudassar-yasin.jpeg", staticRoot)),
  ]);

  assert.match(html, /class=["']profile-photo["']/i);
  assert.match(html, /class=["']profile-showcase/i);
  assert.match(html, /class=["']profile-experience["']/i);
  assert.doesNotMatch(html, /experience-chip/i);
  assert.match(html, /assets\/images\/mudassar-yasin\.jpeg/i);
  assert.match(html, /linkedin\.com\/in\/mudassar-fareedi-b24b44280/i);
  assert.match(html, /wa\.me\/923039871758/i);
  assert.match(html, /class=["']contact-directory["']/i);
  assert.doesNotMatch(html, /contact-channel-grid/i);
  assert.match(css, /html\[data-theme=["']light["']\]/i);
  assert.match(css, /--surface:\s*#fffdf8/i);
  assert.match(css, /--page-bg:\s*#0c1220/i);
  assert.match(css, /--accent:\s*#d1b273/i);
  assert.match(css, /\.profile-showcase\s*\{[^}]*max-width:\s*370px/is);
  assert.match(css, /\.display-title\s*\{[^}]*4\.65vw/is);
  assert.ok(image.size > 0);
});
