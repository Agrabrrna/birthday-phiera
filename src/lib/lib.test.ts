import assert from "node:assert/strict";
import { test } from "node:test";
import { generateSlug, generateToken, hashToken } from "./tokens.ts";
import { createPageSchema, giftSchema, isMusicUrl, replySchema } from "./validation.ts";

test("token is unique, high-entropy, and hashes deterministically", () => {
  const a = generateToken();
  const b = generateToken();
  assert.notEqual(a, b);
  assert.ok(a.length >= 43);
  assert.equal(hashToken(a), hashToken(a));
  assert.notEqual(hashToken(a), hashToken(b));
  assert.match(hashToken(a), /^[0-9a-f]{64}$/);
});

test("slug is url-safe", () => {
  assert.match(generateSlug(), /^[a-z0-9_-]+$/);
});

test("createPageSchema validates input", () => {
  assert.ok(createPageSchema.safeParse({ recipientName: "Phiera", birthdayDate: "2026-12-29" }).success);
  assert.ok(!createPageSchema.safeParse({ recipientName: "", birthdayDate: "2026-12-29" }).success);
  assert.ok(!createPageSchema.safeParse({ recipientName: "Phiera", birthdayDate: "29-12-2026" }).success);
  assert.ok(!createPageSchema.safeParse({ recipientName: "x".repeat(81), birthdayDate: "2026-12-29" }).success);
});

test("giftSchema enforces per-type requirements", () => {
  assert.ok(giftSchema.safeParse({ type: "letter", senderName: "A", content: "Hai" }).success);
  assert.ok(!giftSchema.safeParse({ type: "letter", senderName: "A" }).success);
  assert.ok(giftSchema.safeParse({ type: "music", senderName: "A", musicUrl: "https://open.spotify.com/track/1" }).success);
  assert.ok(!giftSchema.safeParse({ type: "music", senderName: "A", musicUrl: "https://evil.com/x" }).success);
  assert.ok(giftSchema.safeParse({ type: "photo", senderName: "A" }).success);
});

test("isMusicUrl allows only Spotify/YouTube", () => {
  assert.ok(isMusicUrl("https://www.youtube.com/watch?v=abc"));
  assert.ok(isMusicUrl("https://youtu.be/abc"));
  assert.ok(isMusicUrl("https://open.spotify.com/track/abc"));
  assert.ok(!isMusicUrl("https://youtube.com.evil.com/watch?v=abc"));
  assert.ok(!isMusicUrl("not a url"));
});

test("replySchema bounds content", () => {
  assert.ok(replySchema.safeParse({ content: "Terima kasih" }).success);
  assert.ok(!replySchema.safeParse({ content: "" }).success);
  assert.ok(!replySchema.safeParse({ content: "x".repeat(2001) }).success);
});
