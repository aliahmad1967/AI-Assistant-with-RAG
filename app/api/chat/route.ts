import { NextRequest, NextResponse } from "next/server";
import { retrieveContext, buildPrompt } from "@/lib/rag";
import { generateResponse } from "@/lib/ai";

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    const context = await retrieveContext(message, 5);
    const prompt = buildPrompt(context, message);

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();

        try {
          await generateResponse(prompt, (chunk) => {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ chunk })}\n\n`));
          });
        } catch (error) {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ error: "Generation failed" })}\n\n`)
          );
        }

        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 }
    );
  }
}
