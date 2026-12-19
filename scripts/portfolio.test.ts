import assert from "node:assert/strict";
import test, { after } from "node:test";
import { startServer } from "./serve-next.ts";
const server = await startServer();
after(() => server.close());
const home = await fetch(server.url);
const html = (await home.text()).replace(/<script[\s\S]*?<\/script>/g, "");
test("English homepage identifies Marcelo and renders portfolio sections without JavaScript", () => {
  assert.equal(home.status, 200);
  assert.match(html, /<html lang="en"/);
  assert.match(html, /<title>Marcelo Cagara \| Full-Stack Developer<\/title>/);
  for (const section of [
    "Projects",
    "Work &amp; education",
    "Certifications",
    "Tech stack",
  ])
    assert.ok(html.includes(">" + section + "</h2>"), section);
  assert.ok(html.includes("https://github.com/m4rc-dev"));
  assert.ok(html.includes('aria-expanded="false"'));
  assert.ok(html.includes("piece name"));
});
test("Resume link serves a PDF", async () => {
  assert.ok(html.includes('href="/resume.pdf"'));
  const pdf = await fetch(server.url + "/resume.pdf");
  assert.equal(pdf.status, 200);
  assert.equal(
    Buffer.from(await pdf.arrayBuffer())
      .subarray(0, 5)
      .toString(),
    "%PDF-",
  );
});
test("Private Canvas and unknown pages remain unavailable", async () => {
  for (const path of ["/en/canvas", "/en/missing-page"]) {
    const res = await fetch(server.url + path);
    assert.equal(res.status, 404, path);
  }
});
