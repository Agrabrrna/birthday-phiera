export type GiftType = "letter" | "music" | "photo";
export type Visibility = "visible" | "hidden";
export type PageStatus = "open" | "closed";

export type Page = {
  id: string;
  recipient_name: string;
  birthday_date: string;
  opening_message: string | null;
  public_slug: string;
  status: PageStatus;
  created_at: string;
};

export type Gift = {
  id: string;
  page_id: string;
  type: GiftType;
  sender_name: string;
  content: string | null;
  music_url: string | null;
  visibility: Visibility;
  created_at: string;
  gift_photos?: { storage_path: string; caption: string | null }[];
  gift_replies?: { id: string; content: string; created_at: string }[];
};
