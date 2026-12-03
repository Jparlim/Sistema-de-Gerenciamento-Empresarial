import { createHmac, timingSafeEqual } from "node:crypto";

export function validateSignature(rawBody: Buffer, signature: string): boolean {
  const appSecret = process.env.META_APP_SECRET;

  if (!appSecret || !signature) return false;

  const expectedSignature =
    "sha256=" + createHmac("sha256", appSecret).update(rawBody!).digest("hex");

  const received = Buffer.from(signature);
  const expected = Buffer.from(expectedSignature);

  if (received.length !== expected.length) {
    return false;
  }

  return timingSafeEqual(received, expected);
}
