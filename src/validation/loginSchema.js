import * as yup from "yup";

// rules for the login form
const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .required("Please enter your email address."),

  password: yup.string().required("Please enter your password."),
});

export default loginSchema;
