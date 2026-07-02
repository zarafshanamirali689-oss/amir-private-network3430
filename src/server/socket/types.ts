// ════════════════════════════════════════════════════════════════
// SOCKET TYPES — WebSocket Event Definitions
// ════════════════════════════════════════════════════════════════

export interface SocketEvents {
  // Server → Client
  "notification:new": { id: string; title: string; message: string; type: string };
  "vpn:status:update": { serverId: string; status: string; users: number };
  "user:online": { userId: string; username: string };
  "user:offline": { userId: string; username: string };
  "system:alert": { severity: string; message: string };
  "stats:update": { totalUsers: number; onlineUsers: number; activeSubscriptions: number };

  // Client → Server
  "subscribe:stats": Record<string, never>;
  "unsubscribe:stats": Record<string, never>;
  "ping": Record<string, never>;
}

export interface SocketConfig {
  corsOrigins: string[];
  pingInterval: number;
  pingTimeout: number;
}
