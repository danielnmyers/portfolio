import { useState } from "react";
import emailjs from "@emailjs/browser";
import { yupResolver } from "@hookform/resolvers/yup";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { contactSchema } from "./contactSchema";

const initialValues = {
    name: "",
    email: "",
    phone_number: "",
    message: "",
};

const fieldClassName =
    "mt-2 w-full rounded-lg border bg-transparent px-3 py-2 text-gray-700 shadow-md outline-none placeholder:text-gray-500 focus:border-sky-800 focus:ring-1 focus:ring-sky-500";

const errorClassName = "mt-2 text-sm text-red-700";

const Contact = () => {
    const [submitStatus, setSubmitStatus] = useState(null);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({
        resolver: yupResolver(contactSchema),
        defaultValues: initialValues,
    });

    const handleContactSubmit = async (values) => {
        setSubmitStatus(null);

        // Avoid sending real email locally unless EmailJS is explicitly enabled.
        if (import.meta.env.DEV && import.meta.env.VITE_CONTACT_MODE !== "emailjs") {
            setSubmitStatus({
                message: "Mock mode: this message was not sent.",
                type: "info",
            });
            return;
        }

        try {
            await emailjs.send(
                "gmail",
                "contact_form_template",
                values,
                "7s0WnF1S_phn1zQDn",
            );
            setSubmitStatus({
                message: "Message sent successfully.",
                type: "success",
            });
            reset(initialValues);
        } catch {
            setSubmitStatus({
                message: "Message could not be sent. Please try again.",
                type: "error",
            });
        }
    };

    const contactVariants = {
        show: {
            opacity: 1,
            translateY: 0,
            transition: {
                type: "tween",
                ease: "circOut",
                duration: 0.5,
            },
        },
        hidden: {
            opacity: 0,
            translateY: 300,
        },
    };

    return (
        <main className="relative bg-gray-900 pt-10">
            <motion.div
                animate="show"
                initial="hidden"
                variants={contactVariants}
                className="container relative z-10 mx-auto pb-20 text-gray-600 sm:px-4 md:px-8"
            >
                <div className="flex max-w-lg flex-col gap-3 px-4 sm:mx-auto sm:px-0 sm:text-center">
                    <h1 className="text-2xl font-semibold text-cyan-400">
                        Contact Me
                    </h1>
                    <p className="text-3xl font-semibold text-white sm:text-4xl">
                        Get in touch
                    </p>
                    <p className="text-gray-300">
                        I&apos;d love to hear from you! Please fill out the form
                        below or email me at{" "}
                        <a
                            href="mailto:daniel.neil.myers@gmail.com"
                            className="text-blue-1 underline underline-offset-2"
                        >
                            daniel.neil.myers@gmail.com
                        </a>
                        .
                    </p>
                </div>

                <motion.div
                    animate="show"
                    initial="hidden"
                    variants={contactVariants}
                    className="mx-auto mt-12 bg-blue-50 p-8 sm:max-w-lg sm:rounded-xl"
                >
                    <form
                        noValidate
                        onSubmit={handleSubmit(handleContactSubmit)}
                        className="flex flex-col gap-5"
                    >
                        <div>
                            <label htmlFor="contact-name" className="font-medium">
                                Full name
                            </label>
                            <input
                                {...register("name")}
                                id="contact-name"
                                autoComplete="name"
                                placeholder="Name"
                                aria-invalid={Boolean(errors.name)}
                                aria-describedby={errors.name ? "contact-name-error" : undefined}
                                className={fieldClassName}
                            />
                            {errors.name && (
                                <p id="contact-name-error" className={errorClassName}>
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="contact-email" className="font-medium">
                                Email
                            </label>
                            <input
                                {...register("email")}
                                id="contact-email"
                                type="email"
                                autoComplete="email"
                                placeholder="Email"
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={errors.email ? "contact-email-error" : undefined}
                                className={fieldClassName}
                            />
                            {errors.email && (
                                <p id="contact-email-error" className={errorClassName}>
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="contact-phone" className="font-medium">
                                Phone number (optional)
                            </label>
                            <input
                                {...register("phone_number")}
                                id="contact-phone"
                                type="tel"
                                autoComplete="tel"
                                maxLength={15}
                                placeholder="(555) 000-0000"
                                aria-invalid={Boolean(errors.phone_number)}
                                aria-describedby={
                                    errors.phone_number ? "contact-phone-error" : undefined
                                }
                                className={fieldClassName}
                            />
                            {errors.phone_number && (
                                <p id="contact-phone-error" className={errorClassName}>
                                    {errors.phone_number.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="contact-message" className="font-medium">
                                Message
                            </label>
                            <textarea
                                {...register("message")}
                                id="contact-message"
                                placeholder="Message..."
                                aria-invalid={Boolean(errors.message)}
                                aria-describedby={
                                    errors.message ? "contact-message-error" : undefined
                                }
                                className={`${fieldClassName} h-36 resize-y`}
                            />
                            {errors.message && (
                                <p id="contact-message-error" className={errorClassName}>
                                    {errors.message.message}
                                </p>
                            )}
                        </div>

                        {submitStatus && (
                            <p
                                role="status"
                                aria-live="polite"
                                aria-atomic="true"
                                className={
                                    submitStatus.type === "error"
                                        ? "text-sm text-red-700"
                                        : submitStatus.type === "success"
                                          ? "text-sm text-green-800"
                                          : "text-sm text-sky-800"
                                }
                            >
                                {submitStatus.message}
                            </p>
                        )}

                        <motion.button
                            type="submit"
                            disabled={isSubmitting}
                            whileHover={isSubmitting ? undefined : { scale: 1.02 }}
                            whileTap={isSubmitting ? undefined : { scale: 0.98 }}
                            className="w-full rounded-lg bg-blue-1 px-4 py-2 font-medium text-white shadow-md duration-150 hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 disabled:cursor-wait disabled:opacity-70"
                        >
                            {isSubmitting ? "Sending…" : "Send message"}
                        </motion.button>
                    </form>
                </motion.div>
            </motion.div>
            <div
                aria-hidden="true"
                className="absolute inset-0 mx-auto h-[800px] max-w-lg blur-[118px] sm:h-[400px] sm:max-w-3xl"
                style={{
                    background:
                        "linear-gradient(106.89deg, rgba(192, 132, 252, 0.11) 15.73%, rgba(14, 165, 233, 0.41) 15.74%, rgba(232, 121, 249, 0.26) 56.49%, rgba(79, 70, 229, 0.4) 115.91%)",
                }}
            />
        </main>
    );
};

export default Contact;
