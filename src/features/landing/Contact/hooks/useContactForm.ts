import { FormEvent, useState } from "react";
import { useCreateMessage } from "@/hooks/useMessages.ts";

export interface ContactFormData {
    name: string;
    email: string;
    content: string;
    gotcha: string;
}

export function useContactForm() {
    const createMessageMutation = useCreateMessage();

    const [formData, setFormData] = useState<ContactFormData>({
        name: "",
        email: "",
        content: "",
        gotcha: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [submissionError, setSubmissionError] = useState<string | null>(null);

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: "" }));
        }
        if (submissionError) {
            setSubmissionError(null);
        }
    };

    const validate = (): { isValid: boolean; validationErrors: Record<string, string> } => {
        // Honeypot bot detection: silently ignore submission if gotcha is filled
        if (formData.gotcha) {
            return { isValid: false, validationErrors: {} };
        }

        const validationErrors: Record<string, string> = {};
        if (!formData.name.trim()) {
            validationErrors.name = "Name is required.";
        }
        if (!formData.email.trim()) {
            validationErrors.email = "Email is required.";
        } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)) {
            validationErrors.email = "Email is invalid.";
        }
        if (!formData.content.trim()) {
            validationErrors.content = "Message cannot be empty.";
        }

        setErrors(validationErrors);
        return {
            isValid: Object.keys(validationErrors).length === 0,
            validationErrors,
        };
    };

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault();

        // Bot trapped in honeypot
        if (formData.gotcha) {
            setFormData({ name: "", email: "", content: "", gotcha: "" });
            return;
        }

        const { isValid, validationErrors } = validate();
        if (!isValid) {
            // Auto-focus the first invalid field for keyboard & screen reader accessibility
            const firstErrorField = validationErrors.name
                ? "contact-name"
                : validationErrors.email
                ? "contact-email"
                : "contact-message";
            const element = document.getElementById(firstErrorField);
            element?.focus();
            return;
        }

        setSubmissionError(null);

        createMessageMutation.mutate(
            {
                name: formData.name.trim(),
                email: formData.email.trim(),
                content: formData.content.trim(),
            },
            {
                onSuccess: () => {
                    setFormData({ name: "", email: "", content: "", gotcha: "" });
                    setSubmissionError(null);
                    setTimeout(() => {
                        createMessageMutation.reset();
                    }, 3000);
                },
                onError: (error: unknown) => {
                    const axiosError = error as { response?: { data?: { message?: string } } };
                    const backendMessage = axiosError?.response?.data?.message;
                    const errorMessage =
                        backendMessage ||
                        (error instanceof Error
                            ? error.message
                            : "Failed to send message. Please try again later.");
                    setSubmissionError(errorMessage);
                },
            }
        );
    };

    return {
        formData,
        errors,
        handleChange,
        handleSubmit,
        isPending: createMessageMutation.isPending,
        isSuccess: createMessageMutation.isSuccess,
        submissionError,
    };
}
