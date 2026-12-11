import { randomUUID } from 'crypto';
import type { Request, Response, NextFunction } from 'express';

export const DEVICE_SESSION_COOKIE = 'device-session';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export interface DeviceSessionRequest extends Request {
  deviceSessionId: string;
}

export function deviceSession(req: Request, res: Response, next: NextFunction) {
  let deviceSessionId: string | undefined = req.cookies?.[DEVICE_SESSION_COOKIE];
  if (!deviceSessionId || !UUID_PATTERN.test(deviceSessionId)) {
    deviceSessionId = randomUUID();
    res.cookie(DEVICE_SESSION_COOKIE, deviceSessionId, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 2 * 365 * 24 * 60 * 60 * 1000,
      path: '/',
    });
  }
  (req as DeviceSessionRequest).deviceSessionId = deviceSessionId;
  next();
}
