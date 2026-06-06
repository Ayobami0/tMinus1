import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { User } from "@common/types";
import { AppStore, AppStoreKeys } from "@common/storage";
import { userApi } from "@store/api/user/userApi";

export const hydrateSession = createAsyncThunk(
  "session/hydrate",
  async (_, { dispatch }) => {
    try {
      const onboarded = await AppStore.getItem(
        AppStoreKeys.ONBOARDING_COMPLETE,
      );
      const token = await AppStore.getItem(AppStoreKeys.AUTH_TOKEN);

      if (token) {
        dispatch(setToken(token));
        try {
          const { data: user } = await dispatch(
            userApi.endpoints.getMe.initiate(),
          ).unwrap();
          return {
            isOnboardingComplete: onboarded === "true",
            token,
            user,
          };
        } catch (e) {
          return {
            isOnboardingComplete: onboarded === "true",
            token: null,
          };
        }
      }
      return {
        isOnboardingComplete: onboarded === "true",
        token: null,
      };
    } catch (e) {
      console.error(e);
      return { isOnboardingComplete: false, token: null };
    }
  },
);

export const completeOnboarding = createAsyncThunk(
  "session/completeOnboarding",
  async () => {
    try {
      await AppStore.setItem(AppStoreKeys.ONBOARDING_COMPLETE, "true");
    } catch (e) {
      console.log(e);
    }
    return true;
  },
);

export const setCredentials = createAsyncThunk(
  "session/setCredentials",
  async ({ user, token }: { user: User; token: string }) => {
    try {
      await AppStore.setItem(AppStoreKeys.AUTH_TOKEN, token);
    } catch (e) {
      console.error(e);
    }
    return { user, token };
  },
);

export const logout = createAsyncThunk("session/logout", async () => {
  try {
    await AppStore.removeItem(AppStoreKeys.AUTH_TOKEN);
  } catch (e) {
    console.error(e);
  }
  return;
});

interface SessionState {
  isOnboardingComplete: boolean | undefined;
  isLoading: boolean;
  user: User | null;
  token: string | null;
}

const initialState: SessionState = {
  isOnboardingComplete: undefined,
  isLoading: true,
  user: null,
  token: null,
};

export const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    setToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateSession.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(hydrateSession.fulfilled, (state, action) => {
        state.isOnboardingComplete = action.payload.isOnboardingComplete;
        state.token = action.payload.token;
        state.user = action.payload.user || null;
        state.isLoading = false;
      })
      .addCase(hydrateSession.rejected, (state) => {
        state.isOnboardingComplete = false;
        state.isLoading = false;
      })
      .addCase(setCredentials.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isOnboardingComplete = false;
      })
      .addCase(completeOnboarding.fulfilled, (state) => {
        state.isOnboardingComplete = true;
      });
  },
});

export const { setToken, setUser } = sessionSlice.actions;
export default sessionSlice.reducer;
