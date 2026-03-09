# Local AI Assistant with RAG

A private AI chatbot that runs 100% locally using Ollama, Next.js, and RAG. No API keys, no cloud, no monthly fees.

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **100% Local** - All AI processing happens on your machine
- **RAG Pipeline** - Upload documents and chat with your knowledge base
- **Streaming Responses** - Real-time AI responses as they're generated
- **Bilingual Support** - Full English and Arabic language support with RTL
- **Modern UI** - Beautiful interface built with TailwindCSS

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Ollama (llama3.2 + nomic-embed-text)
- RAG - Retrieval Augmented Generation
- TailwindCSS
- React Markdown

## Quick Start

### 1. Install Ollama

Visit [ollama.com](https://ollama.com) to download and install Ollama for your OS.

### 2. Pull Required Models

```bash
# Main chat model (llama3.2 recommended for better multilingual support)
ollama pull llama3.2

# Embedding model for RAG
ollama pull nomic-embed-text
```

### 3. Clone & Install

```bash
git clone <your-repo-url>
cd local-ai-assistant
npm install
```

### 4. Configure (Optional)

Edit `.env.local` to customize:

```env
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2
OLLAMA_EMBEDDING_MODEL=nomic-embed-text
```

### 5. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Usage

1. **Upload Documents** - Go to Upload page and paste text content
2. **Start Chatting** - Ask questions about your uploaded documents
3. **Switch Language** - Use the globe icon in the navbar to toggle English/Arabic

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── chat/route.ts      # Chat API endpoint
│   │   ├── embeddings/route.ts # Embeddings API
│   │   └── upload/route.ts     # Document upload API
│   ├── chat/page.tsx           # Chat page
│   ├── upload/page.tsx         # Upload page
│   ├── page.tsx                # Home page
│   └── layout.tsx              # Root layout
├── components/
│   ├── ChatInterface.tsx       # Chat UI component
│   ├── LanguageContext.tsx     # i18n context
│   ├── MessageBubble.tsx      # Chat message component
│   ├── Navbar.tsx             # Navigation
│   └── UploadPanel.tsx        # Document upload
├── lib/
│   ├── ai.ts                  # Ollama AI integration
│   ├── embeddings.ts          # Text embeddings
│   ├── rag.ts                 # RAG pipeline
│   └── vector.ts              # Vector storage
└── styles/
    └── globals.css            # Global styles
```

## Requirements

- Node.js 18+
- 8GB+ RAM
- Ollama installed

## License

MIT
