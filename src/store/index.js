import { configureStore } from '@reduxjs/toolkit';
import leagueReducer from './leagueSlice';
import competitionsReducer from './competitionsSlice';
import teamsReducer from './teamsSlice';

export const store = configureStore({
  reducer: {
    league: leagueReducer,
    competitions: competitionsReducer,
    teams: teamsReducer,
  },
});

export default store;