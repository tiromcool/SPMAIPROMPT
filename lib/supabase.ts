"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  client ??= createClient(url, anonKey);
  return client;
}

export type ContentKind = "prompts" | "tools" | "agents" | "news" | "discoveries" | "articles";

export type ContentRecord = {
  id: string;
  type: ContentKind;
  slug: string;
  title: string;
  summary: string;
  category: string;
  body: string;
  cover_image: string | null;
  status: "draft" | "published";
  featured: boolean;
  tags: string[];
  published_at: string | null;
  created_at: string;
};
