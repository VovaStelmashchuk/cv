# CV

Personal CV page of Volodymyr Stelmashchuk — React static page with a minimal tracking backend.

```sh
mise run dev        # Postgres + backend (:3000) + client (:5173)
mise run build
```

Edit content in `client/src/data.ts`.

## Useful queries

```sql
-- daily unique visitors
SELECT date_trunc('day', created_at) AS day, count(DISTINCT device_session)
FROM analytics_event WHERE action = 'page_view' GROUP BY 1 ORDER BY 1 DESC;

-- most clicked links
SELECT action, count(*) FROM analytics_event
WHERE action LIKE 'click_%' GROUP BY 1 ORDER BY 2 DESC;

-- top referrers
SELECT data->>'referrer' AS referrer, count(*) FROM analytics_event
WHERE action = 'page_view' GROUP BY 1 ORDER BY 2 DESC;
```
