"use client";

import { useState, useEffect, useRef } from "react";

interface SocketEvent {
  type: string;
  payload: unknown;
  timestamp: Date;
}

export function useSocket() {
  const [connected, setConnected] = useState(false);
  const [events, setEvents] = useState<SocketEvent[]>([]);
  const socketRef = useRef<{ disconnect: () => void } | null>(null);

  useEffect(() => {
    // Dynamic import to avoid SSR issues
    import("socket.io-client").then(({ io }) => {
      const socket = io(typeof window !== "undefined" ? window.location.origin : "", {
        path: "/api/socketio",
        autoConnect: true,
      });

      socket.on("connect", () => setConnected(true));
      socket.on("disconnect", () => setConnected(false));

      // Listen for all events
      socket.onAny((eventName: string, payload: unknown) => {
        setEvents((prev) => [
          { type: eventName, payload, timestamp: new Date() },
          ...prev.slice(0, 49), // Keep last 50 events
        ]);
      });

      socketRef.current = socket;
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  return { connected, events };
}
