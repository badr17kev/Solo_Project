import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { API_KEY } from '../config/api';

export const fetchTeamsAndMatches = createAsyncThunk(
  'teams/fetchTeamsAndMatches',
  async (leagueCode, { rejectWithValue }) => {
    try {
      // Sequential fetches for simplicity and readability
      const teamsRes = await fetch(`/v4/competitions/${leagueCode}/teams`, {
        headers: { 'X-Auth-Token': API_KEY },
      });
      const teamsData = await teamsRes.json();

      const matchesRes = await fetch(`/v4/competitions/${leagueCode}/matches?status=SCHEDULED`, {
        headers: { 'X-Auth-Token': API_KEY },
      });
      const matchesData = await matchesRes.json();

      return {
        leagueCode,
        teams: teamsData.teams || [],
        matches: matchesData.matches ? matchesData.matches.slice(0, 10) : [],
      };
    } catch (err) {
      return rejectWithValue(err.toString());
    }
  }
);

const teamsSlice = createSlice({
  name: 'teams',
  initialState: { byLeague: {}, matchesByLeague: {}, status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeamsAndMatches.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTeamsAndMatches.fulfilled, (state, action) => {
        const { leagueCode, teams, matches } = action.payload;
        state.byLeague[leagueCode] = teams;
        state.matchesByLeague[leagueCode] = matches;
        state.status = 'succeeded';
      })
      .addCase(fetchTeamsAndMatches.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      });
  },
});

export default teamsSlice.reducer;