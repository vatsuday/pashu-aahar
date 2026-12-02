/**
 * Data integrity tests — run with `npm test` (Node's built-in test runner,
 * native TypeScript type stripping; no extra dependencies).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { networkStats } from "../src/data/network.ts";
import { products, productCategories } from "../src/data/products.ts";
import { banners } from "../src/data/banners.ts";
import { articles } from "../src/data/articles.ts";

const readJson = (path: string): unknown =>
  JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));

test("network statistics match the client-confirmed figures exactly", () => {
  const byId = Object.fromEntries(networkStats.map((s) => [s.id, `${s.value}${s.suffix}`]));
  assert.deepEqual(byId, {
    districts: "40+",
    villages: "7000",
    distributors: "190",
    retailers: "18000",
  });
  assert.equal(networkStats.length, 4);
});

test("en.json and hi.json have identical key structures with no empty values", () => {
  const leaves = (node: unknown, prefix = ""): Map<string, unknown> => {
    const out = new Map<string, unknown>();
    if (node !== null && typeof node === "object") {
      for (const [key, value] of Object.entries(node)) {
        for (const [k, v] of leaves(value, prefix ? `${prefix}.${key}` : key)) out.set(k, v);
      }
    } else {
      out.set(prefix, node);
    }
    return out;
  };
  const en = leaves(readJson("../src/locales/en.json"));
  const hi = leaves(readJson("../src/locales/hi.json"));
  assert.deepEqual([...hi.keys()].sort(), [...en.keys()].sort());
  for (const [key, value] of [...en, ...hi]) {
    assert.ok(typeof value === "string" && value.trim().length > 0, `empty translation: ${key}`);
  }
});

test("every bilingual data field has both English and Hindi text", () => {
  const texts = [
    ...networkStats.map((s) => s.label),
    ...products.flatMap((p) => [p.name, p.shortDescription, p.description]),
    ...productCategories.map((c) => c.name),
    ...banners.flatMap((b) => [b.heading, b.description, b.eyebrow, b.image.alt]),
    ...articles.flatMap((a) => [a.title, a.excerpt]),
  ];
  for (const text of texts) {
    assert.ok(text.en.trim() && text.hi.trim(), `missing translation: ${JSON.stringify(text)}`);
  }
});

test("product slugs are unique, URL-safe and reference valid categories and related products", () => {
  const slugs = new Set(products.map((p) => p.slug));
  const categories = new Set(productCategories.map((c) => c.slug));
  assert.equal(slugs.size, products.length);
  for (const product of products) {
    assert.match(product.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(categories.has(product.categorySlug), `${product.slug}: unknown category`);
    for (const related of product.relatedSlugs) {
      assert.ok(slugs.has(related) && related !== product.slug, `${product.slug}: bad related ${related}`);
    }
  }
});

test("unconfirmed product details are left as placeholders, not invented", () => {
  for (const product of products) {
    assert.equal(product.status, "placeholder");
    assert.ok(product.composition.every((spec) => spec.value === null), `${product.slug}: composition`);
    assert.ok(product.packaging.every((spec) => spec.value === null), `${product.slug}: packaging`);
    assert.equal(product.feedingGuidelines, null);
  }
});
