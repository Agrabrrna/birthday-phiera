import { z } from "zod";

const name = z.string().trim().min(1).max(80);

export const createPageSchema = z.object({
  recipientName: name,
  birthdayDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  openingMessage: z.string().trim().max(1000).optional(),
});

export const giftSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("letter"), senderName: name, content: z.string().trim().min(1).max(5000) }),
  z.object({ type: z.literal("music"), senderName: name, musicUrl: z.url().refine(isMusicUrl) }),
  z.object({ type: z.literal("photo"), senderName: name, caption: z.string().trim().max(500).optional() }),
]);

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

export const replySchema = z.object({ content: z.string().trim().min(1).max(2000) });
export const visibilitySchema = z.object({ visibility: z.enum(["visible", "hidden"]) });
export const statusSchema = z.object({ status: z.enum(["open", "closed"]) });

export function isMusicUrl(url: string) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return ["open.spotify.com", "spotify.com", "youtube.com", "youtu.be", "music.youtube.com"].includes(host);
  } catch {
    return false;
  }
}
