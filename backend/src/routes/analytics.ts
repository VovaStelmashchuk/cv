import { Router } from 'express';
import { query } from '@/db/pg';
import { deviceSession, type DeviceSessionRequest } from '@/middleware/device-session';

const EVENT_PATTERN = /^[a-z0-9_:.-]{1,100}$/i;

export const analyticsRouter = Router();

analyticsRouter.post('/', deviceSession, async (req, res) => {
  const { event, payload } = req.body ?? {};
  if (typeof event !== 'string' || !EVENT_PATTERN.test(event)) {
    res.status(400).json({ error: 'Invalid event' });
    return;
  }

  res.status(202).json({ success: true });

  const data = {
    ...(payload && typeof payload === 'object' && !Array.isArray(payload) ? payload : {}),
    userAgent: req.get('user-agent') ?? null,
  };

  try {
    await query(
      'INSERT INTO analytics_event (device_session, action, data) VALUES ($1, $2, $3)',
      [(req as DeviceSessionRequest).deviceSessionId, event, data],
    );
  } catch (error) {
    console.error('Failed to record analytics event:', error);
  }
});
