import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.POSTGRES_URL });

export async function query<T extends pg.QueryResultRow = pg.QueryResultRow>(text: string, values?: unknown[]) {
  return pool.query<T>(text, values);
}
