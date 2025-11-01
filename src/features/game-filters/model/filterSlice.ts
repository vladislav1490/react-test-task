import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FilterState {
  searchQuery: string;
  gameType: string;
}

const initialState: FilterState = {
  searchQuery: '',
  gameType: 'All',
};

export const filterSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setGameType: (state, action: PayloadAction<string>) => {
      state.gameType = action.payload;
    },
  },
});

export const { setSearchQuery, setGameType } = filterSlice.actions;
export const filterReducer = filterSlice.reducer;
