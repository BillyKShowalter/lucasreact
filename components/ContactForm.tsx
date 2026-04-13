"use client";

import { useState, useEffect } from "react";
import React from "react";
import { Check, ArrowRight } from "lucide-react";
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

  const inputClass = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-gray-500 focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric transition-colors font-light";

  return (
    <div className="liquid-glass border border-white/10 rounded-[2rem] p-8 sm:p-10 shadow-[0_0_40px_rgba(0,0,0,0.5)] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-electric/5 to-transparent pointer-events-none" />
      
      <h3 className="text-3xl font-light text-white mb-2 relative z-10 tracking-tight">Project Intake</h3>
      <p className="text-primaryDark text-sm font-light mb-8 relative z-10 leading-relaxed">Fill out the details below. Our team will review your scope and contact you within 24 hours.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 relative z-10">
        <div>
          <input type="text" placeholder="Full Name" className={inputClass} {...register("name")} />
          {errors.name && <p className="text-[10px] text-red-400 mt-1 uppercase tracking-wide px-2 font-bold">{errors.name.message}</p>}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <input type="email" placeholder="Email Address" className={inputClass} {...register("email")} />
            {errors.email && <p className="text-[10px] text-red-400 mt-1 uppercase tracking-wide px-2 font-bold">{errors.email.message}</p>}
          </div>
          <div>
            <input type="tel" placeholder="Phone Number" className={inputClass} {...register("phone")} />
            {errors.phone && <p className="text-[10px] text-red-400 mt-1 uppercase tracking-wide px-2 font-bold">{errors.phone.message}</p>}
          </div>
        </div>

        <div>
          <select className={cn(inputClass, "appearance-none")} {...register("service")}>
            <option value="" disabled selected className="text-gray-500 bg-black">Select Service Type</option>
            <option value="Roofing & Exteriors" className="bg-black text-white">Roofing & Exteriors</option>
            <option value="Kitchen & Bath Remodel" className="bg-black text-white">Kitchen & Bath Remodel</option>
            <option value="Custom Cabinets" className="bg-black text-white">Custom Cabinets</option>
            <option value="Decks & Patios" className="bg-black text-white">Decks & Patios</option>
            <option value="New Construction or Addition" className="bg-black text-white">New Construction / Addition</option>
          </select>
        </div>

        <div>
          <textarea placeholder="Describe your project layout, timeline, and goals..." className={cn(inputClass, "min-h-[140px] resize-none")} {...register("message")} />
          {errors.message && <p className="text-[10px] text-red-400 mt-1 uppercase tracking-wide px-2 font-bold">{errors.message.message}</p>}
        </div>

        <button 
          type="submit" 
          disabled={status === "submitting"}
          className="w-full btn-electric-glass py-4 text-[11px] font-bold tracking-widest uppercase flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed mt-4"
        >
          {status === "submitting" ? "Transmitting Scope..." : "Submit Project Scope"}
          {status !== "submitting" && <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />}
        </button>

        {status === "success" && (
          <p className="text-[11px] text-electric font-bold tracking-widest uppercase border border-electric/30 bg-electric/10 p-4 rounded-xl text-center flex items-center justify-center gap-2 mt-4 shadow-[0_0_15px_rgba(0,210,255,0.2)]">
            <Check className="h-4 w-4" /> Received. We will contact you shortly.
          </p>
        )}
        {status === "error" && (
          <p className="text-[11px] text-red-400 font-bold tracking-widest uppercase border border-red-500/30 bg-red-500/10 p-4 rounded-xl text-center mt-4">
            System error. Please call the direct line.
          </p>
        )}
      </form>
    </div>
  );
}
