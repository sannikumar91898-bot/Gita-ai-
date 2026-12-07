import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:blog-new-articles
// (Plain `node --test` is file ko seedha nahi chala sakta — Node ESM ko
// extensionless import nahi milta; isliye script pehle tsc se CommonJS
// me compile karke phir node --test chalata hai.)
import { BLOG_POSTS, getBlogPost } from "./blog";

// 4 articles, 2026-12-07 (Rahu Mahadasha, Grahan 2027, Manglik Dosh ke
// Upay, Office/Shop Vastu) — SANNI ne check karke merge karne ko kaha.
// Website rules jo har article par lagu hote hain:
//   - koi fixed price nahi (₹2 / ₹499 / Rs. / price ka zikr nahi)
//   - calm/hopeful tone — koi trust-breaking negative disclaimer nahi
//     ("guarantee nahi dete" / "jhootha dawa" / "sirf andaza" jaisi bhasha)
//   - koi fake review / rating / count nahi
//   - har article en + hi me, distinct title + description
//   - har section me content ho (paragraphs ya bullets ya table)

const NEW_SLUGS = [
  "rahu-mahadasha",
  "grahan-2027",
  "manglik-dosh-upay",
  "office-shop-vastu",
];

const BANNED_PRICE = /₹|\bRs\.?\s*\d|\brupees?\b|\b499\b/;
const BANNED_DISCLAIMER =
  /guarantee nahi|jhootha dawa|jhootha daava|sirf andaza|we do not guarantee|not a guarantee/i;
const BANNED_FAKE = /\d+(\.\d+)?\s*(stars?|reviews)|totalOrders|virtual-rev/i;

function allText(post: NonNullable<ReturnType<typeof getBlogPost>>): string {
  const parts: string[] = [];
  for (const loc of ["en", "hi"] as const) {
    const c = post.content[loc];
    if (!c) continue;
    parts.push(c.title, c.description, ...c.intro, c.ctaTitle, c.ctaText);
    for (const s of c.sections) {
      parts.push(s.heading, ...s.paragraphs, ...(s.bullets ?? []));
      if (s.table) {
        parts.push(...s.table.headers);
        for (const row of s.table.rows) parts.push(...row);
      }
    }
    for (const f of c.faqs) parts.push(f.q, f.a);
  }
  return parts.join("\n");
}

test("blog: 4 naye articles maujood hain, en + hi dono me", () => {
  for (const slug of NEW_SLUGS) {
    const post = getBlogPost(slug);
    assert.ok(post, `missing blog post: ${slug}`);
    assert.equal(post!.datePublished, "2026-12-07", slug);
    assert.ok(post!.content.en, `${slug}: en content missing`);
    assert.ok(post!.content.hi, `${slug}: hi content missing`);
    for (const loc of ["en", "hi"] as const) {
      const c = post!.content[loc]!;
      assert.ok(c.title.length > 10, `${slug}/${loc}: title too short`);
      assert.ok(c.description.length > 40, `${slug}/${loc}: description too short`);
      assert.ok(c.intro.length >= 1, `${slug}/${loc}: intro missing`);
      assert.ok(c.sections.length >= 4, `${slug}/${loc}: too few sections`);
      assert.ok(c.faqs.length >= 1 || loc === "hi", `${slug}/${loc}: faqs missing`);
      assert.ok(c.ctaTitle.includes("FREE"), `${slug}/${loc}: CTA me FREE line nahi`);
      assert.ok(c.ctaText.length > 10, `${slug}/${loc}: ctaText too short`);
      for (const s of c.sections) {
        const hasContent =
          s.paragraphs.length > 0 || (s.bullets?.length ?? 0) > 0 || !!s.table;
        assert.ok(hasContent, `${slug}/${loc}: khaali section "${s.heading}"`);
      }
    }
  }
});

test("blog: 4 naye articles ke titles/descriptions distinct hain", () => {
  const titles = new Set<string>();
  const descs = new Set<string>();
  for (const slug of NEW_SLUGS) {
    const post = getBlogPost(slug)!;
    for (const loc of ["en", "hi"] as const) {
      const c = post.content[loc]!;
      assert.ok(!titles.has(c.title), `duplicate title: ${c.title}`);
      assert.ok(!descs.has(c.description), `duplicate description: ${slug}/${loc}`);
      titles.add(c.title);
      descs.add(c.description);
    }
  }
  // Kisi purane article se bhi title takrana nahi chahiye.
  for (const post of BLOG_POSTS) {
    if (NEW_SLUGS.includes(post.slug)) continue;
    for (const loc of ["en", "hi"] as const) {
      const c = post.content[loc];
      if (!c) continue;
      assert.ok(!titles.has(c.title), `title purane article se takraya: ${c.title}`);
    }
  }
});

test("blog: 4 naye articles me koi fixed price / disclaimer / fake review nahi", () => {
  for (const slug of NEW_SLUGS) {
    const post = getBlogPost(slug)!;
    const text = allText(post);
    assert.ok(!BANNED_PRICE.test(text), `${slug}: fixed price mila`);
    assert.ok(!BANNED_DISCLAIMER.test(text), `${slug}: negative disclaimer mila`);
    assert.ok(!BANNED_FAKE.test(text), `${slug}: fake review/rating mila`);
  }
});

test("blog: naye articles ke slugs sitemap me hain", async () => {
  const { readFileSync } = await import("node:fs");
  const { join } = await import("node:path");
  const sitemap = readFileSync(join(process.cwd(), "app/sitemap.ts"), "utf8");
  for (const slug of NEW_SLUGS) {
    assert.ok(
      sitemap.includes(`"/blog/${slug}"`),
      `sitemap me nahi hai: /blog/${slug}`,
    );
  }
});

test("sitemap: chunk capacity total URLs se kam nahi (silent drop guard)", async () => {
  // 2026-12-07 ko pakda gaya bug: 3 chunks x 5014 = 15,042 capacity thi,
  // 4 naye blog URLs (+8) judte hi aakhri 8 entries slice se chupchaap
  // drop ho jati — live count 15,042 hi rehta. Isliye chunk capacity
  // hamesha total se zyada honi chahiye.
  const { readFileSync } = await import("node:fs");
  const { join } = await import("node:path");
  const sitemap = readFileSync(join(process.cwd(), "app/sitemap.ts"), "utf8");
  const chunkSize = Number(/SITEMAP_CHUNK_SIZE = (\d+)/.exec(sitemap)?.[1]);
  assert.ok(chunkSize > 0, "SITEMAP_CHUNK_SIZE nahi mila");
  const chunkCount = (sitemap.match(/\{ id: \d+ \}/g) ?? []).length;
  assert.ok(chunkCount > 0, "generateSitemaps me koi chunk nahi");
  const capacity = chunkSize * chunkCount;
  assert.ok(
    capacity >= 15050,
    `sitemap capacity ${capacity} total 15,050 se kam — entries drop hongi`,
  );
});
