import * as yup from "yup";

// rules for the register form
const registerSchema = yup.object({
  firstName: yup
    .string()
    .trim()
    .max(100)
    .required("Please enter your first name."),
  lastName: yup
    .string()
    .trim()
    .max(100)
    .required("Please enter your last name."),
  email: yup
    .string()
    .trim()
    .required("Please enter your email address.")
    .email("Please enter a valid email address."),

  password: yup
    .string()
    .required("Please enter a password.")
    .max(72)
    .test(
      "byte-length",
      "Use at most 72 bytes for your password.",
      (value) => !value || new TextEncoder().encode(value).length <= 72
    )
    .min(12, "The password needs at least 12 characters.")
    .matches(/[a-z]/, "The password needs at least one lowercase letter.")
    .matches(/[A-Z]/, "The password needs at least one uppercase letter.")
    .matches(/[0-9]/, "The password needs at least one number.")
    .matches(/[^a-zA-Z0-9]/, "The password needs at least one symbol."),

  // must be the same as password
  repeatPassword: yup
    .string()
    .required("Please repeat your password.")
    .oneOf([yup.ref("password")], "The passwords do not match."),
});

export default registerSchema;
