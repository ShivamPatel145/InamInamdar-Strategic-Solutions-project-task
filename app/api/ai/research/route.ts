import { createClient } from '@supabase/supabase-js';
import { consumeStream, UIMessage } from 'ai';

import { createGoogleGenerativeAI } from '@ai-sdk/google';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

export const maxDuration = 30; // Max edge duration

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    // Get the latest user message to search for context
    const lastMessage = messages[messages.length - 1];
    const query = lastMessage.content;

    // 1. Generate text embedding for user query
    const { embedding } = await embed({
      model: google.textEmbeddingModel('gemini-embedding-001'),
      value: query,
    });

    // 2. Search Postgres pgvector
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    
    // Note: To enforce strict row level security, you'd want to parse user auth info 
    // and pass it to supabase auth. Since Research Copilot might run for public or private,
    // we use a simplified semantic search here.

    const { data: documents, error } = await supabase.rpc('match_document_embeddings', {
      query_embedding: embedding,
      match_threshold: 0.5,
      match_count: 5
    });

    if (error) {
      console.error('Supabase RPC Error:', error);
      throw error;
    }

    // 3. Synthesize context
    const contextText = documents && documents.length > 0
      ? documents.map((doc: any) => `Source: ${doc.metadata?.source || 'Unknown'}\nContent: ${doc.content}`).join('\n\n')
      : 'No relevant context found in the firm database.';

    const systemPrompt = `You are LexOS++ Research Copilot, a highly intelligent legal AI assistant.
Use the following retrieved context from the firm's knowledge base to answer the user's question accurately.
If the context doesn't contain the answer, say "Based on the firm's knowledge base, I do not have information on that, but..." and try to be helpful based on general knowledge.
Always cite the sources from the metadata when possible in your answers. Do not make up citations.

Firm Knowledge Base Context:
${contextText}`;

    // 4. Stream response using Gemini 2.5 Flash
    const result = streamText({
      model: google('gemini-2.5-flash'),
      system: systemPrompt,
      messages: await convertToModelMessages(messages),
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error('Research Route Error:', error);
    return new Response(JSON.stringify({ error: 'Failed to process request' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
