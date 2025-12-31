Simple notes for beginners

- Date helpers are in `src/utils/date.js` and are simple plain JS functions: `formatDate`, `getTimeOnly`, `getDateLabel`.
  - They use `new Date(...)` and simple string building so you can read and change them easily.

- Competitions data is loaded via a clear thunk `loadCompetition(leagueCode)` exported from `src/store/competitionsSlice.js`.
  - This slice avoids advanced Redux Toolkit helpers and uses plain actions (`setLoading`, `setCompetition`, `setError`) so it's easier to understand.

- API key is in `src/config/api.js` (import `API_KEY`) so you don't have to edit many files.

If you'd like, I can add short inline comments in more files to explain each step. Tell me which file you'd like explained next.