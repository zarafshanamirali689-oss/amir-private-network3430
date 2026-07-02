import { NextResponse } from "next/server";
import { requireAuth } from "@/server/auth/helpers";
import { handleApiError } from "@/lib/errors/error-handler";
import { vpnService } from "@/server/vpn/service";

export async function GET() {
  try {
    await requireAuth();
    const [nodes, onlineUsers] = await Promise.all([
      vpnService.getNodes(),
      vpnService.getOnlineUsers(),
    ]);

    const totalUsers = nodes.reduce((sum, n) => sum + n.usersCount, 0);
    const totalTraffic = nodes.reduce((sum, n) => sum + n.trafficUsed, 0);

    return NextResponse.json({
      data: {
        nodes: nodes.length,
        onlineUsers: onlineUsers.length,
        totalUsers,
        totalTraffic,
      },
      success: true,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
