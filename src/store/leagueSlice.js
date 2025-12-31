import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedLeague: 'PL',
};

const leagueSlice = createSlice({
  name: 'league',
  initialState,
  reducers: {
    setSelectedLeague(state, action) {
      state.selectedLeague = action.payload;
    },
  },
});

export const { setSelectedLeague } = leagueSlice.actions;
export default leagueSlice.reducer;