import * as yup from "yup";

export const contactSchema = yup.object({
    name: yup.string().trim().required("Please enter your name."),
    email: yup
        .string()
        .trim()
        .email("Enter a valid email address.")
        .required("Please enter your email address."),
    phone_number: yup
        .string()
        .trim()
        .max(15, "Phone number must be 15 characters or fewer.")
        .defined(),
    message: yup.string().trim().required("Please add a message."),
});
