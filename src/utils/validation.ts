export const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export const validationRules = {
  email: {
    required: "Email is required",
    pattern: {
      value: emailRegex,
      message: "Invalid email address",
    },
  },
  password: {
    required: "Password is required",
    minLength: {
      value: 8,
      message: "Password must be at least 8 characters",
    },
  },
  fullName: {
    required: "Full name is required",
    minLength: {
      value: 2,
      message: "Name must be at least 2 characters",
    },
  },
  confirmPassword: (password: string) => ({
    required: "Please confirm your password",
    validate: (value: string) => value === password || "Passwords do not match",
  }),
};
