"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import emailjs from "@emailjs/browser";
import { contactFormSchema, type ContactFormData } from "@/lib/contact/contactSchema";

export function useContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // reCAPTCHA v2 token. It is single-use, so the widget is reset after every send attempt.
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [captchaError, setCaptchaError] = useState("");
  const [captchaResetSignal, setCaptchaResetSignal] = useState(0);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onCaptchaChange = useCallback((token: string | null) => {
    setCaptchaToken(token);
    if (token) setCaptchaError("");
  }, []);

  const resetCaptcha = () => {
    setCaptchaToken(null);
    setCaptchaResetSignal((n) => n + 1);
  };

  const onSubmit = async (data: ContactFormData) => {
    setSubmitError("");
    setSubmitSuccess(false);

    // Honeypot: real visitors never see or fill this field. Pretend success so bots move on.
    if (data.website) {
      setSubmitSuccess(true);
      form.reset();
      return;
    }

    if (!captchaToken) {
      setCaptchaError("Please tick \u201cI\u2019m not a robot\u201d before sending.");
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Send email via EmailJS. With reCAPTCHA enabled on the template, EmailJS verifies
      //    `g-recaptcha-response` server-side and rejects requests without a valid token.
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: data.name,
          email: data.email,
          phone: data.phone,
          service: data.service,
          message: data.message || "No additional message",
          "g-recaptcha-response": captchaToken,
        },
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
          blockHeadless: true,
          limitRate: { id: "contact-form", throttle: 10000 },
        }
      );

      // 2. Build WhatsApp deep-link and open in new tab
      const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER!;
      const displayName = data.name.charAt(0).toUpperCase() + data.name.slice(1);
      const text = `Hello, my name is ${displayName} and I want to make an enquiry about ${data.service}.`;
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

      setSubmitSuccess(true);
      form.reset();
      window.open(whatsappUrl, "_blank");
    } catch (error) {
      console.error("EmailJS error:", error);
      setSubmitError(
        "Something went wrong. Please try again or contact us directly on WhatsApp."
      );
    } finally {
      resetCaptcha();
      setIsSubmitting(false);
    }
  };

  return {
    form,
    onSubmit,
    isSubmitting,
    submitSuccess,
    submitError,
    onCaptchaChange,
    captchaError,
    captchaResetSignal,
  };
}
