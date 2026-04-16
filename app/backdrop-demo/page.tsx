import React from "react";

export const metadata = {
  title: "Backdrop-filter demo",
  description: "Simple demo page showing CSS backdrop-filter blur and brightness.",
};

export default function BackdropDemo() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#0f172a,rgba(2,6,23,0.9))] flex items-center justify-center p-8">
      <div className="relative w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Decorative background content that will be visible through the backdrop */}
        <div className="absolute inset-0 -z-10 opacity-60 bg-[radial-gradient(circle_at_10%_10%,rgba(99,102,241,0.18),transparent_10%),radial-gradient(circle_at_90%_90%,rgba(16,185,129,0.12),transparent_12%)]" />

        <section className="p-8 rounded-2xl backdrop-card">
          <h1 className="text-2xl font-semibold mb-2">Light backdrop — blur</h1>
          <p className="text-sm text-zinc-700 mb-6">
            This panel uses <code>backdrop-filter: blur(14px)</code> and a translucent white
            background. You should see the background colors and shapes softly blurred through
            the panel.
          </p>

          <div className="grid gap-3">
            <div className="h-12 rounded-lg bg-gradient-to-r from-pink-300 via-red-300 to-yellow-200" />
            <div className="h-12 rounded-lg bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500" />
            <div className="h-12 rounded-lg bg-gradient-to-r from-emerald-300 via-lime-300 to-yellow-300" />
          </div>
        </section>

        <section className="p-8 rounded-2xl backdrop-dark text-white">
          <h2 className="text-2xl font-semibold mb-2">Dark backdrop — subtle blur</h2>
          <p className="text-sm text-zinc-200 mb-6">
            This variant uses a darker translucent background and a slightly smaller blur to
            create a moody card that still lets the background shine through.
          </p>

          <div className="grid gap-3">
            <div className="h-12 rounded-lg bg-gradient-to-r from-amber-600 via-orange-500 to-rose-500" />
            <div className="h-12 rounded-lg bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600" />
            <div className="h-12 rounded-lg bg-gradient-to-r from-lime-400 via-emerald-400 to-teal-400" />
          </div>
        </section>
      </div>
    </main>
  );
}
