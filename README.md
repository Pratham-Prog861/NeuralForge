# NeuralForge

NeuralForge is a premium, AI-powered assignment evaluation platform. Featuring a distinctive "high-tech matrix" and glassmorphism aesthetic, NeuralForge enables educators to deploy intricate evaluation prompts, while instantly synthesizing and scoring student responses through an advanced AI background worker using Google's Gemini models.

## Architecture

The project is structured entirely around a decoupled architecture, comprising a Vite-powered React front end, a robust Express backend, and a standalone Background Worker that evaluates assignments via Message Queues.

### Technology Stack

- **Frontend (`/client`)**: React 19, Vite, React Router DOM, Lucide-React. Styled with custom CSS variables offering a deep abyss dark mode, neon cyan/violet glowing mesh background, and frosted translucent overlays.
- **Backend (`/server`)**: Express.js, Mongoose (MongoDB).
- **Background Worker**: `amqplib` (RabbitMQ) for queuing submissions, `@google/genai` (Google Gemini) for non-blocking asynchronous assignment evaluation.

## Core Features

- ✦ **Master Portal (Teacher)**: Initialize and configure specific assignment matrices. Generates unique links that easily map to standard clipboard buffers.
- ✦ **Active Task Matrix (Student)**: A deeply immersive, terminal-styled input form that invites students to respond to the evaluation parameters.
- ✦ **Real-time Diagnostic Feedback**: The client continually queries the backend while the background `worker.js` safely synthesizes the AI feedback. Implements animated "scanning" and pulse-glow CSS states.

## Setup & Local Development

This project uses `pnpm` as the package manager and requires standard supporting infrastructures like MongoDB and RabbitMQ.

### 1. Prerequisites

- Node.js (v18+)
- `pnpm`
- MongoDB instance (local or Atlas)
- RabbitMQ instance (local docker container or cloud)
- Google Gemini API Key

### 2. Environment Variables

In the `server` directory, create a `.env` file containing:

```env
PORT=...
MONGO_URI=mongodb://...
RABBITMQ_URI=amqp://...
GEMINI_API_KEY=YOUR_API_KEY
```

### 3. Running the Infrastructure

Open separate terminals to operate the application stack.

**Terminal 1: Start Databases & Services (Docker)**
Use the provided `docker-compose.yml` to spin up MongoDB and RabbitMQ in the background:

```bash
docker compose up -d
```

**Terminal 2: Start the Backend Server**

```bash
cd server
pnpm install
pnpm run dev
```

**Terminal 3: Start the AI Evaluation Worker**

```bash
cd server
node worker.js
```

**Terminal 4: Start the Frontend React Client**

```bash
cd client
pnpm install
pnpm run dev
```

## Aesthetics & Design Philosophy

NeuralForge diverges entirely from standard generic application layouts. The frontend employs a premium minimalist data-science identity:

- **Typography**: Uses `Outfit` for geometric, assertive headers, and `DM Sans` alongside `JetBrains Mono` for precise readability.
- **Micro-interactions**: Incorporates delayed load-in animations (`@keyframes fade-in-up`), vivid hover effects, and animated AI-scanning visualizations in pure CSS.

---

_Developed with focus, precision, and an unyielding commitment to premium UI aesthetics._
