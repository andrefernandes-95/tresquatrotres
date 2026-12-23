## Create Club

```bash
curl -X POST http://localhost:4000/clubs \
  -H "Content-Type: application/json" \
  -d '{"name":"Clube de Exemplo"}'
```

## Insert Domain

```bash
docker compose exec db psql -U tresquatrotres -d tresquatrotres \
  -c "INSERT INTO club_domains (club_id, hostname) VALUES ('20791ffb-b6a4-4470-ae44-19e5fe65cf1c', 'localhost');"
```

## Test Route

```bash
curl "http://localhost:4000/clubs/by-domain?hostname=localhost"
```
