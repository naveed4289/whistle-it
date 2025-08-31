// src/utils/rules.js
export const rules = {
  required: (v) => !!v || "This field is required",
  email: (v) => /.+@.+\..+/.test(v) || "E-mail must be valid",
  password: (v) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/.test(v) ||
    "Password must be 6+ chars with uppercase, lowercase, number & special char",
  mustAccept: (v) => v || "You must accept the terms to continue",
  confirmPassword: (password) => (v) =>
    v === password || "Passwords must match",
};
