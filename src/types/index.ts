export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  username: string;
  email: string;
  password: string;
  fullName: string;
  confirmPassword: string;
}

export interface ForgotPasswordFormData {
  email: string;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  avatar?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface OnboardingState {
  completed: boolean;
  currentStep: number;
}
