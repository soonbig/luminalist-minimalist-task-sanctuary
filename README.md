# LuminaList Tasks

A high-performance, modern task management application built with React and Cloudflare Workers. LuminaList provides a seamless user experience for organizing projects and tracking progress with a focus on speed and reliability.

[cloudflarebutton]

## Overview

LuminaList is designed to leverage the power of the edge. By utilizing Cloudflare's global network, the application ensures low-latency interactions and robust data persistence. The frontend is built with a sleek, responsive UI using Tailwind CSS and Radix UI components, while the backend is powered by Hono and Cloudflare Workers.

## Key Features

- **Intuitive Task Management**: Create, organize, and track tasks with ease.
- **Modern UI/UX**: Built with React and Shadcn UI for a polished, professional look.
- **Edge Performance**: Powered by Cloudflare Workers for near-instant response times globally.
- **Drag-and-Drop Workflow**: Seamlessly reorder tasks and manage project stages.
- **Type-Safe Development**: Full TypeScript integration across the entire stack.
- **Dark Mode Support**: Built-in theme switching for comfortable viewing in any environment.
- **Real-time State**: Efficient state management using Zustand and Immer.

## Tech Stack

### Frontend
- **React 18**: Component-based UI library.
- **Vite**: Next-generation frontend tooling.
- **Tailwind CSS**: Utility-first CSS framework.
- **Shadcn UI**: Accessible component library built on Radix UI.
- **TanStack Query**: Powerful asynchronous state management.
- **React Router 6**: Client-side routing.
- **Zustand**: Lightweight state management.

### Backend
- **Cloudflare Workers**: Serverless execution environment at the edge.
- **Hono**: Small, enlightened, and fast web framework for the edge.
- **Wrangler**: Command-line tool for Cloudflare Workers development and deployment.

## Getting Started

### Prerequisites

Ensure you have [Bun](https://bun.sh/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd luminalist-tasks
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

### Development

Start the development server:

```bash
# Runs both the Vite frontend and the Worker backend
bun run dev
```

The application will be available at `http://localhost:3000`.

### Building for Production

To create a production build of the frontend:

```bash
bun run build
```

## Deployment

This project is optimized for the Cloudflare platform.

### Deploy via Button

[cloudflarebutton]

### Manual Deployment

To deploy your application to Cloudflare using the CLI:

1. Authenticate with Wrangler:
   ```bash
   bun run wrangler login
   ```

2. Deploy the project:
   ```bash
   bun run deploy
   ```

The `wrangler.jsonc` file contains the configuration for the Cloudflare Workers deployment, including asset handling and API routing.

## Project Structure

- `src/`: React frontend application.
  - `components/`: Reusable UI components.
  - `pages/`: Page-level components and routing.
  - `hooks/`: Custom React hooks.
  - `lib/`: Utility functions and core logic.
- `worker/`: Cloudflare Worker backend code.
  - `index.ts`: Worker entry point and middleware.
  - `userRoutes.ts`: API route definitions.
  - `core-utils.ts`: Internal worker utilities.
- `shared/`: (Optional) Shared types and logic between frontend and backend.

## Error Handling

The project includes a robust error reporting system. Client-side errors are caught by an `ErrorBoundary` and can be automatically reported to the `/api/client-errors` endpoint for centralized logging and monitoring.

## License

This project is licensed under the MIT License - see the LICENSE file for details.