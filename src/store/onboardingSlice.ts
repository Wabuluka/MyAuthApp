import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { OnboardingState } from "../types";
import { storage } from "../utils/storage";

const initialState: OnboardingState = {
  completed: false,
  currentStep: 0,
};

export const loadOnboardingStatus = createAsyncThunk(
  "onboarding/loadStatus",
  async () => {
    const completed = await storage.getOnboardingStatus();
    return completed;
  }
);

export const completeOnboarding = createAsyncThunk(
  "onboarding/complete",
  async () => {
    await storage.setOnboardingComplete();
    return true;
  }
);

const onboardingSlice = createSlice({
  name: "onboarding",
  initialState,
  reducers: {
    setCurrentStep: (state, action) => {
      state.currentStep = action.payload;
    },
    resetOnboarding: (state) => {
      state.completed = false;
      state.currentStep = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadOnboardingStatus.fulfilled, (state, action) => {
        state.completed = action.payload;
      })
      .addCase(completeOnboarding.fulfilled, (state) => {
        state.completed = true;
      });
  },
});

export const { setCurrentStep, resetOnboarding } = onboardingSlice.actions;
export default onboardingSlice.reducer;
