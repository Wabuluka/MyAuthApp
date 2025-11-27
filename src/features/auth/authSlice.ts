import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

import {
  AuthState,
  LoginCredentials,
  SignupCredentials,
} from "../../types/authIndex";
import authService from "./authService";

const initialState: AuthState = {
  user: null,
  isLoading: false,
  isAuthenticated: false,
  error: null,
  hasCompletedOnboarding: false,
};

export const checkOnboardingStatus = createAsyncThunk(
  "/auth/checkOnboarding",
  async () => {
    const completed = await authService.hasCompletedOnboarding();
    return completed;
  }
);

export const completeOnboarding = createAsyncThunk(
  "/auth/checkOnboarding",
  async () => {
    await authService.setOnboardingCompleted();
    return true;
  }
);

export const checkAuthStatus = createAsyncThunk(
  "auth/checkStatus",
  async () => {
    const user = await authService.getStoredUser();
    return user;
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      const user = await authService.login(credentials);
      await authService.storeUser(user);
      return user;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const signupUser = createAsyncThunk(
  "auth/signup",
  async (credentials: SignupCredentials, { rejectWithValue }) => {
    try {
      const user = await authService.signup(credentials);
      await authService.storeUser(user);
      return user;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  await authService.logout();
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Check onboarding status
      .addCase(checkOnboardingStatus.fulfilled, (state, action) => {
        state.hasCompletedOnboarding = action.payload;
      })
      // Complete onboarding
      // .addCase(completeOnboarding.fulfilled, (state) => {
      //   state.hasCompletedOnboarding = true;
      // })
      // Check auth status
      .addCase(checkAuthStatus.fulfilled, (state, action) => {
        if (action.payload) {
          state.user = action.payload;
          state.isAuthenticated = true;
        }
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Signup
      .addCase(signupUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  },
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
