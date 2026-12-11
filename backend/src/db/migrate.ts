import { query } from './pg';

export async function migrate() {
  await query(`
    CREATE TABLE IF NOT EXISTS analytics_event (
      uuid uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      device_session uuid NOT NULL,
      action text NOT NULL,
      data jsonb NOT NULL DEFAULT '{}',
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);
  await query('CREATE INDEX IF NOT EXISTS idx_analytics_event_device_session ON analytics_event (device_session)');
  await query('CREATE INDEX IF NOT EXISTS idx_analytics_event_action ON analytics_event (action)');
  await query('CREATE INDEX IF NOT EXISTS idx_analytics_event_created_at ON analytics_event (created_at)');
}
