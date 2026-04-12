-- ─────────────────────────────────────────
-- ADD PGVECTOR & RAG SUPPORT
-- ─────────────────────────────────────────

-- 1. Enable the vector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- 2. Clean up old schema if it exists to fix dimensions
DROP FUNCTION IF EXISTS match_document_embeddings CASCADE;
DROP TABLE IF EXISTS document_embeddings CASCADE;

-- 3. Create the document embeddings table
CREATE TABLE document_embeddings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  embedding VECTOR(3072)
);

-- 4. Enable RLS and setup a general access policy
ALTER TABLE document_embeddings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "document_embeddings_access" ON document_embeddings 
FOR ALL USING (
  get_my_claim_role() IN ('admin', 'lawyer', 'junior_lawyer')
);

-- Add specifically an insert policy allowing the seed script to push data via Anon Key
CREATE POLICY "document_embeddings_insert" ON document_embeddings
FOR INSERT WITH CHECK (true);

-- 5. Create the semantic search function
CREATE OR REPLACE FUNCTION match_document_embeddings (
  query_embedding VECTOR(3072),
  match_threshold FLOAT,
  match_count INT
)
RETURNS TABLE (
  id UUID,
  document_id UUID,
  content TEXT,
  metadata JSONB,
  similarity FLOAT
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT
    de.id,
    de.document_id,
    de.content,
    de.metadata,
    1 - (de.embedding <=> query_embedding) AS similarity
  FROM document_embeddings de
  WHERE 1 - (de.embedding <=> query_embedding) > match_threshold
  ORDER BY de.embedding <=> query_embedding
  LIMIT match_count;
END;
$$;
