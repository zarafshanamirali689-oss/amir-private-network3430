import { NextResponse } from "next/server";

// Socket.io server initialization is handled by the socket gateway
// This route is just a placeholder for the Socket.io path
export async function GET() {
  return NextResponse.json({ status: "Socket.io server" });
}
