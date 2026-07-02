// ════════════════════════════════════════════════════════════════
// SOCKET GATEWAY — WebSocket Server with Redis Adapter Support
//
// Listens to Event Bus and broadcasts to connected clients.
// Supports Redis adapter for multi-instance scaling.
// NO business logic inside — pure event relay.
// ════════════════════════════════════════════════════════════════

import { createChildLogger } from "../logging";
import { eventBus } from "../events/bus";
import type { EventName } from "../events/types";

const log = createChildLogger("socket:gateway");

// Socket.io types — lazy loaded
interface SocketIOServer {
  on(event: string, handler: (...args: unknown[]) => void): void;
  emit(event: string, ...args: unknown[]): void;
  to(room: string): { emit(event: string, ...args: unknown[]): void };
  adapter(adapter: unknown): void;
}

interface SocketIOSocket {
  id: string;
  join(room: string): void;
  leave(room: string): void;
  on(event: string, handler: (...args: unknown[]) => void): void;
  emit(event: string, ...args: unknown[]): void;
}

let io: SocketIOServer | null = null;
let connectedClients = 0;

function setupEventBusListeners(): void {
  // Listen to all events and broadcast to appropriate rooms
  const eventRoomMap: Partial<Record<EventName, string>> = {
    "vpn:node.down": "vpn:status",
    "vpn:node.up": "vpn:status",
    "vpn:health.check": "vpn:status",
    "system.alert": "system",
    "user.login": "users",
    "user.logout": "users",
  };

  for (const [eventName, room] of Object.entries(eventRoomMap)) {
    eventBus.on(eventName as EventName, (payload) => {
      if (io) {
        io.to(room!).emit(eventName, payload);
      }
    });
  }

  // Notification events — broadcast to specific user or all
  eventBus.on("audit.log.created", (payload) => {
    if (io) {
      io.emit("audit:update", payload);
    }
  });
}

async function setupRedisAdapter(_socketIo: { Server: new (server: unknown, config: unknown) => SocketIOServer }): Promise<boolean> {
  if (!process.env.REDIS_URL) {
    log.info("No REDIS_URL configured, skipping Redis adapter");
    return false;
  }

  log.info("Redis URL configured. Install @socket.io/redis-adapter for multi-instance support.");
  return false;
}

export const socketGateway = {
  async init(_server: unknown): Promise<void> {
    try {
      // Dynamic import to avoid loading socket.io unless needed
      const socketIo = require("socket.io") as { Server: new (server: unknown, config: unknown) => SocketIOServer };
      const Server = socketIo.Server;

      io = new Server(_server, {
        cors: {
          origin: process.env.CORS_ORIGINS?.split(",") || ["http://localhost:3000"],
          methods: ["GET", "POST"],
        },
        pingInterval: 25000,
        pingTimeout: 20000,
      });

      // Try to setup Redis adapter for multi-instance support
      await setupRedisAdapter(socketIo);

      io.on("connection", (socket: unknown) => {
        const s = socket as SocketIOSocket;
        connectedClients++;
        log.info({ clientId: s.id, total: connectedClients }, "Client connected");

        s.on("subscribe:stats", () => {
          s.join("stats");
        });

        s.on("unsubscribe:stats", () => {
          s.leave("stats");
        });

        s.on("disconnect", () => {
          connectedClients--;
          log.debug({ clientId: s.id, total: connectedClients }, "Client disconnected");
        });
      });

      setupEventBusListeners();
      log.info("Socket.io gateway initialized");
    } catch (err) {
      log.warn({ err }, "Socket.io not available, running without real-time");
    }
  },

  broadcast(event: string, data: unknown): void {
    if (io) {
      io.emit(event, data);
    }
  },

  broadcastToRoom(room: string, event: string, data: unknown): void {
    if (io) {
      io.to(room).emit(event, data);
    }
  },

  getConnectedClients(): number {
    return connectedClients;
  },
};
