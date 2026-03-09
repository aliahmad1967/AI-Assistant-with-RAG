import { NextRequest, NextResponse } from "next/server";
import { addDocuments, Document } from "@/lib/vector";

export async function POST(req: NextRequest) {
  try {
    const { documents } = await req.json();

    if (!documents || !Array.isArray(documents)) {
      return NextResponse.json(
        { error: "Documents array is required" },
        { status: 400 }
      );
    }

    const docs: Document[] = documents.map((doc: any, index: number) => ({
      id: doc.id || `doc-${Date.now()}-${index}`,
      content: doc.content,
      metadata: doc.metadata || {},
    }));

    const count = await addDocuments(docs);

    return NextResponse.json({ success: true, count });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload documents" },
      { status: 500 }
    );
  }
}
