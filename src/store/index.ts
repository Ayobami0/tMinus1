import { configureStore } from "@reduxjs/toolkit";
import { api } from "./api/api";
import authReducer from "./api/auth/authSlice";
import sessionReducer from "./session/sessionSlice";
import themeReducer from "./theme/themeSlice";
import bottomSheetReducer from './bottom-sheet/bottomSheetSlice'
import registrationReducer from "./registration/registrationSlice";

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    auth: authReducer,
    session: sessionReducer,
    theme: themeReducer,
    bottomSheet: bottomSheetReducer,
    registration: registrationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
