# Tests

## Running Tests

```bash
npx vitest run          # single run
npx vitest              # watch mode
```

## Test Coverage: `auditEngine.ts`

All 10 tests in `tests/auditEngine.test.ts`:

| # | Test | Description |
|---|------|-------------|
| 1 | Empty tool list | Returns empty array for no tools |
| 2 | Claude Team waste (2 users) | Recommends Pro x2 — saves $20/mo |
| 3 | Cursor + Copilot overlap | Flags redundancy, recommends dropping Copilot |
| 4 | API direct < $20/mo | Suggests flat plan as consideration |
| 5 | Multi-tool savings total | Correctly sums savings across tools |
| 6 | credexRelevant flag | True when spend > $30/user |
| 7 | Reasoning strings | Non-empty for all high-priority recs |
| 8 | Pure function check | Input object is never mutated |
| 9 | Above-average spend flag | Appends benchmark note when >$80/dev |
| 10 | Optimal state | Returns `priority: 'optimal'` and `savings: 0` for well-priced tools |

## CI

Tests run automatically in GitHub Actions on every push to `main`. See `.github/workflows/ci.yml`.

## Future Tests to Add

- E2E: full form → POST /api/audit → results page render (Playwright)
- API route: POST /api/audit returns 429 on 11th request from same IP
- API route: POST /api/leads rejects honeypot-filled submissions
- API route: GET /api/audit/[id] returns 404 for unknown ID
