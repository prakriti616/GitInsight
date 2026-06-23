import { configureStore } from '@reduxjs/toolkit';
import analyzeReducer from './analyzeSlice';

export const store = configureStore({
  reducer: {
    analyze: analyzeReducer,
  },
});
