import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { todoSlice } from '../features/todo/todoSlice';
import { countSlice } from '../features/count/countSlice';
import { themeSlice } from '../features/theme/themeSlice';
import { pokemonApi } from '../query/pokemon';
import { setupListeners } from '@reduxjs/toolkit/query';

const rootReducer = combineSlices(todoSlice, countSlice, themeSlice, pokemonApi);
export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(pokemonApi.middleware),
})

setupListeners(store.dispatch);
export type RootState = ReturnType<typeof store.getState>