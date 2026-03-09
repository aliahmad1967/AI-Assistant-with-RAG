# Ollama Setup Guide

## Installation

### macOS

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Or download from [ollama.com/download](https://ollama.com/download)

### Windows

Download and install from [ollama.com/download](https://ollama.com/download)

### Linux

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

---

## Pull Models

```bash
# Recommended: llama3.2 (better multilingual support)
ollama pull llama3.2

# Alternative: tinyllama (smaller, faster)
# ollama pull tinyllama

# Required: embedding model for RAG
ollama pull nomic-embed-text
```

---

## Start Ollama

```bash
# Start the server (runs on http://localhost:11434)
ollama serve
```

> On Windows, Ollama auto-starts in the system tray after installation.

---

## Verify Installation

```bash
ollama list
```

You should see:

| Model | Size |
|-------|------|
| `llama3.2` | ~2 GB |
| `nomic-embed-text` | ~274 MB |

---

## Run the App

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Troubleshooting

### Port already in use

If port 3000 is busy, Next.js will use an alternative port. Check the console output.

### Ollama not responding

Make sure Ollama is running:
```bash
curl http://localhost:11434/api/tags
```

### Model not found

Pull the required models:
```bash
ollama pull llama3.2
ollama pull nomic-embed-text
```
