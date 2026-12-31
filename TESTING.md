# Part 1 checks

Assistant checks on 31 December 2026 with Node 24 and the supplied FoodRescue data.

| Check | Result |
|---|---|
| Backend npm test | All 32 instructor tests passed |
| Frontend npm run build | Passed |
| Browser discovery | Loaded cards, moved to page two, combined search with max price, dietary tag and discount, returned to page one, reset and reached an empty result |
| Profile | Edited bio, saved, reloaded, and confirmed the public profile showed the change |
| Account switching | Selected usr-026, usr-001 and usr-029 and verified selection survived reload |
| Dashboard | Compared all four totals with completed records in the JSON store for each account, including a customer with 24 transactions and a customer with none. Filtered history by collected status and checked the count |
| Small screen | Checked discovery and dashboard for horizontal overflow at 375px |

Repeat on your own computer. Also check unsupported URLs, API interruptions, sorting choices and business edits. These checks cover Part 1 only. Order and food detail destinations are placeholders and need integration tests when teammates finish them.
