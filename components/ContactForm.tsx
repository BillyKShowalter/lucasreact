"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BUSINESS } from "@/lib/constants";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(7, "Phone is required"),
  message: z.string().min(10, "Please add a brief project description"),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-card">
      <div className="mb-6 space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">Contact</p>
        <h3 className="text-2xl font-semibold text-primary">Tell us about your project</h3>
        <p className="text-sm text-accent">
          We respond within 1 business day. Or call <strong>{BUSINESS.phone}</strong>.
        </p>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label className="text-sm font-medium text-primary">Name</label>
          <Input placeholder="Your name" {...register("name")} />
          {errors.name && <p className="text-sm text-secondary">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-primary">Phone</label>
          <Input placeholder="Your phone number" {...register("phone")} />
          {errors.phone && <p className="text-sm text-secondary">{errors.phone.message}</p>}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-primary">Project details</label>
          <Textarea rows={4} placeholder="Roof replacement, deck build, remodel..." {...register("message")} />
          {errors.message && <p className="text-sm text-secondary">{errors.message.message}</p>}
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending..." : "Request Estimate"}
        </Button>
        {status === "success" && (
          <p className="text-sm text-green-700">Thank you! We received your request and will reach out shortly.</p>
        )}
        {status === "error" && <p className="text-sm text-secondary">Something went wrong. Please try again.</p>}
      </form>
    </div>
  );
}
