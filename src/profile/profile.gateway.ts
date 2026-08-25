import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server } from 'ws';
import type { WebSocket as WsWebSocket, RawData } from 'ws';
import { Logger } from '@nestjs/common';

interface AuthenticatedSocket extends WsWebSocket {
  userId?: string;
}

// WebSocket gateway для push-уведомлений профиля
@WebSocketGateway({ path: '/api/profile/ws' })
export class ProfileGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(ProfileGateway.name);
  private clients = new Map<string, Set<AuthenticatedSocket>>();

  handleConnection(client: AuthenticatedSocket, req: any) {
    const url = new URL(req.url, 'http://localhost');
    const token = url.searchParams.get('token');
    if (!token) {
      client.terminate();
      return;
    }

    // Парсим JWT payload без верификации подписи (только для извлечения userId)
    // В production стоит инжектировать JwtService для полной верификации
    try {
      const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
      client.userId = payload.sub;

      if (!this.clients.has(payload.sub)) {
        this.clients.set(payload.sub, new Set());
      }
      this.clients.get(payload.sub)!.add(client);
      this.logger.log(`WS connected: user ${payload.sub}`);
    } catch {
      client.terminate();
    }
  }

  handleDisconnect(client: AuthenticatedSocket) {
    if (client.userId) {
      this.clients.get(client.userId)?.delete(client);
    }
  }

  notifyEmailVerified(userId: string, email: string) {
    this.broadcast(userId, { event: 'email_verified', email });
  }

  notifyEmailRemoved(userId: string) {
    this.broadcast(userId, { event: 'email_removed' });
  }

  private broadcast(userId: string, data: object) {
    const sockets = this.clients.get(userId);
    if (!sockets) return;
    const msg = JSON.stringify(data);
    sockets.forEach((socket) => {
      // readyState 1 = OPEN
      if (socket.readyState === 1) {
        socket.send(msg);
      }
    });
  }
}
