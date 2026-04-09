"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";

const leadSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Phone is required"),
  message: z.string().min(10, "Please add a brief project description"),
});

export type LeadCaptureFormValues = z.infer<typeof leadSchema>;

export type LeadCaptureFormProps = {
  formClassName?: string;
  fieldClassName?: string;
  textareaClassName?: string;
  buttonClassName?: string;
  buttonText?: string;
  includeMessageField?: boolean;
  defaultMessage?: string;
  successMessage?: string;
  errorMessage?: string;
};

const baseFieldClasses =
  "w-full rounded-2xl border border-border bg-white/90 px-4 py-3 text-sm text-primary shadow-inner shadow-black/5 transition placeholder:text-accent/70 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 disabled:cursor-not-allowed disabled:opacity-60";

const baseTextareaClasses = cn(baseFieldClasses, "min-h-[140px] resize-none");
const baseButtonClasses =
  "w-full rounded-2xl bg-secondary py-4 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-secondary/30 disabled:opacity-60";

export function LeadCaptureForm({
  formClassName,
  fieldClassName,
  textareaClassName,
  buttonClassName,
  buttonText = "Request Estimate",
  includeMessageField = true,
  defaultMessage = "Contacted via hero video lead magnet",
  successMessage = "Thank you! We received your request and will reach out shortly.",
  errorMessage = "Something went wrong. Please try again.",
}: LeadCaptureFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadCaptureFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      message: includeMessageField ? "" : defaultMessage,
    },
  });

  const onSubmit = async (values: LeadCaptureFormValues) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      reset({ name: "", email: "", phone: "", message: includeMessageField ? "" : defaultMessage });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <form className={cn("flex flex-col space-y-4", formClassName)} onSubmit={handleSubmit(onSubmit)}>
      <input
        type="text"
        placeholder="Full Name"
        aria-label="Full Name"
        autoComplete="name"
        className={cn(baseFieldClasses, fieldClassName)}
        {...register("name")}
      />
      {errors.name && <p className="text-xs text-secondary">{errors.name.message}</p>}

      <input
        type="email"
        placeholder="Email Address"
        aria-label="Email Address"
        autoComplete="email"
        className={cn(baseFieldClasses, fieldClassName)}
        {...register("email")}
      />
      {errors.email && <p className="text-xs text-secondary">{errors.email.message}</p>}

      <input
        type="tel"
        placeholder="Phone Number"
        aria-label="Phone Number"
        autoComplete="tel"
        className={cn(baseFieldClasses, fieldClassName)}
        {...register("phone")}
      />
      {errors.phone && <p className="text-xs text-secondary">{errors.phone.message}</p>}

      {includeMessageField ? (
        <>
          <textarea
            placeholder="Project details"
            aria-label="Project details"
            className={cn(baseTextareaClasses, textareaClassName)}
            {...register("message")}
          />
          {errors.message && <p className="text-xs text-secondary">{errors.message.message}</p>}
        </>
      ) : (
        <input type="hidden" {...register("message")} defaultValue={defaultMessage} />
      )}

      <button type="submit" className={cn(baseButtonClasses, buttonClassName)} disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : buttonText}
      </button>

      {status === "success" && <p className="text-sm text-green-700">{successMessage}</p>}
      {status === "error" && <p className="text-sm text-secondary">{errorMessage}</p>}
    </form>
  );
}
