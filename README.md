# GLM Unified — prototype

A responsive React + TypeScript + Vite interface for a unified AI chat workspace.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Current capabilities
- Responsive integrated chat layout with sidebar and chat history
- Model selector UI (display labels only)
- Chat history persisted in the current browser's localStorage
- Basic settings placeholder

## Important integration status
This is a frontend prototype only. It does **not** connect to Z.ai Chat, does not run GLM inference, and does not support Z.ai account login, usage monitoring, or account rotation. The displayed model names are placeholders. Browser localStorage is not a cloud database and chat history is not synced across devices.

A supported and authorised inference integration is required before live model access can be added. Cloud hosting the frontend does not provide free model inference.
