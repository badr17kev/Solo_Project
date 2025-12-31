import { createSlice } from '@reduxjs/toolkit';
import { API_KEY } from '../config/api';

// This file uses simple actions and a plain thunk so it's easier to read.
const initialState = {
  entities: {}, // competitions keyed by league code
  loading: false,
  error: null,
};

const competitionsSlice = createSlice({
  name: 'competitions',
  initialState,
  reducers: {
    setLoading(state) {
      state.loading = true;
      state.error = null;
    },
    setCompetition(state, action) {
      const { leagueCode, data } = action.payload;
      state.entities[leagueCode] = data;
      state.loading = false;
    },
    setError(state, action) {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const { setLoading, setCompetition, setError } = competitionsSlice.actions;

// Plain thunk (very simple and clear)
export function loadCompetition(leagueCode) {
  return async (dispatch) => {
    dispatch(setLoading());
    try {
      const res = await fetch(`/v4/competitions/${leagueCode}`, {
        headers: { 'X-Auth-Token': API_KEY },
      });
      const data = await res.json();
      dispatch(setCompetition({ leagueCode, data }));
    } catch (err) {
      dispatch(setError(err.toString()));
    }
  };
}

export default competitionsSlice.reducer;