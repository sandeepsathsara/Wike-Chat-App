-- =======================================================
-- MINDSPACE / SUPPORT CHAT SUPABASE FREE TIER SCHEMA
-- =======================================================
-- Copy & paste all lines below into the Supabase SQL Editor
-- (Dashboard -> SQL Editor -> New Query -> Run)

-- 1. Create Messages Table for Realtime Chat
CREATE TABLE IF NOT EXISTS public.messages (
  id TEXT PRIMARY KEY,
  room_id TEXT NOT NULL,
  sender_id TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  sender_mood TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Index for fast room message fetching
CREATE INDEX IF NOT EXISTS idx_messages_room_id ON public.messages(room_id, created_at DESC);

-- 3. Enable Row Level Security (RLS) & Allow Anonymous Read/Insert for Free Access
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to messages"
  ON public.messages FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert access to messages"
  ON public.messages FOR INSERT
  WITH CHECK (true);

-- 4. Add table to Supabase Realtime Publication
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;
