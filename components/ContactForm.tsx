"use client";

import { useState, useEffect } from "react";
import React from "react";
import { Check, ArrowRight, AlertCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Phone is required"),
  service: z.string().optional(),
  message: z.string().min(10, "Please add a brief project description"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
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
          subject: "New Project Intake | Lucas Construction",
          from_name: "Lucas Construction Website",
          name: data.name,
          email: data.email,
          phone: data.phone,
          "Service Requested": data.service || "Not specified",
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
    if (status === "success") {
      const timer = setTimeout(() => setStatus("idle"), 5000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const inputClass = "w-full rounded-sm border border-white/10 bg-surface/80 px-5 py-4 text-sm text-foreground placeholder:text-muted focus:border-electric focus:bg-black/80 focus:outline-none focus:ring-1 focus:ring-electric transition-all font-sans";

  return (
    <div className="bg-surface/50 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-[2px] bg-gradient-to-r from-transparent via-electric to-transparent opacity-50" />
      <div className="absolute -top-32 -right-32 w-64 h-64 bg-electric/10 blur-[100px] pointer-events-none rounded-full" />
      
      <h3 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3 relative z-10 tracking-tight">Project Intake</h3>
      <p className="text-muted text-sm md:text-base mb-10 relative z-10 leading-relaxed max-w-lg">
        Detail your scope below. Our estimating team will review your requirements and follow up within 24 hours to schedule a site walk.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 relative z-10">
        <div>
          <input type="text" placeholder="Full Name" className={inputClass} {...register("name")} />
          {errors.name && (
            <p className="text-[10px] text-crimson mt-2 uppercase tracking-widest font-bold flex items-center gap-1">
              <AlertCircle className="h-3 w-3" /> {errors.name.message}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <input type="email" placeholder="Email Address" className={inputClass} {...register("email")} />
            {errors.email && (
              <p className="text-[10px] text-crimson mt-2 uppercase tracking-widest font-bold flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.email.message}
              </p>
            )}
          </div>
          <div>
            <input type="tel" placeholder="Phone Number" className={inputClass} {...register("phone")} />
            {errors.phone && (
              <p className="text-[10px] text-crimson mt-2 uppercase tracking-widest font-bold flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <select defaultValue="" className={cn(inputClass, "appearance-none cursor-pointer")} {...register("service")}>
            <option value="" disabled className="text-muted bg-surface">
              Select Service Type
            </option>
            <option value="Roofing & Exteriors" className="bg-surface text-foreground">
              Roofing & Exteriors
            </option>
            <option value="Kitchen & Bath Remodel" className="bg-surface text-foreground">
              Kitchen & Bath Remodel
            </option>
            <option value="Custom Cabinets" className="bg-surface text-foreground">
              Custom Cabinets
            </option>
            <option value="Decks & Patios" className="bg-surface text-foreground">
              Decks & Patios
            </option>
            <option value="New Construction or Addition" className="bg-surface text-foreground">
              New Construction / Addition
            </option>
          </select>
        </div>

        <div>
          <textarea
            placeholder="Describe your project layout, timeline, and goals..."
            className={cn(inputClass, "min-h-[160px] resize-none")}
            {...register("message")}
          />
          {errors.message && (
            <p className="text-[10px] text-crimson mt-2 uppercase tracking-widest font-bold flex items-center gap-1">
              <AlertCircle className="h-3 w-3" /> {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full btn-electric-glass py-5 text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed mt-4"
        >
          {status === "submitting" ? "Transmitting Scope..." : "Submit Project Scope"}
          {status !== "submitting" && (
            <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
          )}
        </button>

        {status === "success" && (
          <div className="border border-electric/30 bg-electric/10 p-5 rounded-sm flex items-center justify-center gap-3 mt-4 animate-in fade-in duration-500">
            <Check className="h-5 w-5 text-electric" />
            <p className="text-xs text-electric font-bold tracking-widest uppercase">Scope Received. We will contact you shortly.</p>
          </div>
        )}
        {status === "error" && (
          <div className="border border-crimson/30 bg-crimson/10 p-5 rounded-sm flex items-center justify-center gap-3 mt-4 animate-in fade-in duration-500">
            <AlertCircle className="h-5 w-5 text-crimson" />
            <p className="text-xs text-crimson font-bold tracking-widest uppercase">Transmission Error. Please call the direct line.</p>
          </div>
        )}
      </form>
    </div>
  );
}
