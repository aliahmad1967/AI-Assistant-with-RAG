import path from "path";
import fs from "fs";

const DB_PATH = path.join(process.cwd(), "tmp", "documents.json");

export interface Document {
  id: string;
  content: string;
  metadata: Record<string, unknown>;
}

function getDocuments(): Document[] {
  try {
    if (fs.existsSync(DB_PATH)) {
      const data = fs.readFileSync(DB_PATH, "utf-8");
      return JSON.parse(data);
    }
  } catch (error) {
    console.error("Error reading documents:", error);
  }
  return [];
}

function saveDocuments(documents: Document[]): void {
  const dbDir = path.dirname(DB_PATH);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }
  fs.writeFileSync(DB_PATH, JSON.stringify(documents, null, 2));
}

export async function addDocuments(newDocs: Document[]): Promise<number> {
  const documents = getDocuments();
  documents.push(...newDocs);
  saveDocuments(documents);
  return newDocs.length;
}

export async function searchSimilar(query: string, limit: number = 5): Promise<Document[]> {
  const documents = getDocuments();
  
  if (documents.length === 0) return [];
  
  const queryLower = query.toLowerCase();
  
  const scored = documents.map((doc) => {
    const contentLower = doc.content.toLowerCase();
    let score = 0;
    
    const queryWords = queryLower.split(/\s+/);
    for (const word of queryWords) {
      if (contentLower.includes(word)) {
        score += 1;
      }
      const positions = [];
      let pos = contentLower.indexOf(word);
      while (pos !== -1) {
        positions.push(pos);
        pos = contentLower.indexOf(word, pos + 1);
      }
      score += positions.length * 0.5;
    }
    
    return { doc, score };
  });
  
  scored.sort((a, b) => b.score - a.score);
  
  return scored.slice(0, limit).map((s) => s.doc);
}

export async function clearDocuments(): Promise<void> {
  saveDocuments([]);
}

export async function getDB() {
  return null;
}
