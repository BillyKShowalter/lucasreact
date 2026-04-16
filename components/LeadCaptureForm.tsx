"use client";

import { useState, useEffect } from "react";
import React from "react";
import { Check, ArrowRight } from "lucide-react";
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

export type LeadCaptureFormProps = React.FormHTMLAttributes<HTMLFormElement> & {
  formClassName?: string;
  fieldClassName?: string;
  textareaClassName?: string;
  buttonClassName?: string;
  buttonText?: string;
  includeMessageField?: boolean;
  defaultMessage?: string;
  successMessage?: string;
  errorMessage?: string;
  successAutoHideSeconds?: number;
};

// Upgraded to dark liquid-glass aesthetic
const baseFieldClasses =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-gray-500 focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric transition-colors font-light";
const baseTextareaClasses = cn(baseFieldClasses, "min-h-[120px] resize-none");
const baseButtonClasses =
  "w-full btn-electric-glass py-4 text-[11px] font-bold tracking-widest uppercase flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed";

export function LeadCaptureForm({
  formClassName,
  fieldClassName,
  textareaClassName,
  buttonClassName,
  buttonText = "Request Estimate",
  includeMessageField = true,
  defaultMessage = "I would like to request a free estimate.",
  successMessage = "Received. We will contact you within 24 hours.",
  errorMessage = "System error. Please call us directly.",
  successAutoHideSeconds = 5,
  ...props
}: LeadCaptureFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadCaptureFormValues>({
    resolver: zodResolver(leadSchema),
  });

  const onSubmit = async (data: LeadCaptureFormValues) => {
    setStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          // YOUR ACCESS KEY INJECTED HERE
          access_key: "8ec3cbe5-03ed-43d3-93b7-f847070824de", 
          subject: "New Lead from Lucas Construction Website",
          from_name: "Lucas Construction Web Form",
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  useEffect(() => {
    if (status === "success" && successAutoHideSeconds > 0) {
      const timer = setTimeout(() => setStatus("idle"), successAutoHideSeconds * 1000);
      return () => clearTimeout(timer);
    }
  }, [status, successAutoHideSeconds]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("space-y-4", formClassName)} {...props}>
      <div>
        <input
          type="text"
          placeholder="Full Name"
          autoComplete="name"
          className={cn(baseFieldClasses, fieldClassName)}
          {...register("name")}
        />
        {errors.name && <p className="text-[10px] text-red-400 mt-1 font-bold tracking-wide pl-2">{errors.name.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <input
            type="email"
            placeholder="Email Address"
            autoComplete="email"
            className={cn(baseFieldClasses, fieldClassName)}
            {...register("email")}
          />
          {errors.email && <p className="text-[10px] text-red-400 mt-1 font-bold tracking-wide pl-2">{errors.email.message}</p>}
        </div>
        <div>
          <input
            type="tel"
            placeholder="Phone Number"
            autoComplete="tel"
            className={cn(baseFieldClasses, fieldClassName)}
            {...register("phone")}
          />
          {errors.phone && <p className="text-[10px] text-red-400 mt-1 font-bold tracking-wide pl-2">{errors.phone.message}</p>}
        </div>
      </div>

      {includeMessageField ? (
        <div>
          <textarea
            placeholder="Tell us about your project (Roofing, Deck, Kitchen, etc.)"
            className={cn(baseTextareaClasses, textareaClassName)}
            {...register("message")}
          />
          {errors.message && <p className="text-[10px] text-red-400 mt-1 font-bold tracking-wide pl-2">{errors.message.message}</p>}
        </div>
      ) : (
        <input type="hidden" {...register("message")} value={defaultMessage} />
      )}

      <button 
        type="submit" 
        className={cn(baseButtonClasses, buttonClassName)} 
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "TRANSMITTING..." : buttonText}
        {status !== "submitting" && <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />}
      </button>

      {status === "success" && (
        <p className="text-[11px] text-electric font-bold tracking-widest uppercase border border-electric/30 bg-electric/10 p-4 rounded-xl text-center flex items-center justify-center gap-2">
          <Check className="h-4 w-4" /> {successMessage}
        </p>
      )}
      
      {status === "error" && (
        <p className="text-[11px] text-red-400 font-bold tracking-widest uppercase border border-red-500/30 bg-red-500/10 p-4 rounded-xl text-center">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
