import { searchSimilar, addDocuments, Document } from "./vector";

export async function retrieveContext(query: string, limit: number = 5): Promise<Document[]> {
  const results = await searchSimilar(query, limit);
  return results;
}

export async function ingestDocuments(documents: Document[]): Promise<number> {
  const count = await addDocuments(documents);
  return count;
}

export function buildPrompt(context: Document[], query: string): string {
  const contextText = context
    .map((doc, i) => `[Document ${i + 1}]\n${doc.content}`)
    .join("\n\n");

  if (contextText) {
    return `You are a helpful AI assistant. Use the following context to answer the user's question.\n\nContext:\n${contextText}\n\nQuestion: ${query}\n\nAnswer:`;
  }

  return `You are a helpful AI assistant. Answer the user's question.\n\nQuestion: ${query}\n\nAnswer:`;
}
