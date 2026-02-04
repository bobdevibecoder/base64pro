import { Navbar } from "@/components/ui/navbar";
import { HeroConverter } from "@/components/landing/hero-converter";
import { APP_NAME } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight, Zap, Shield, Copy, Shuffle, Lock } from "lucide-react";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-16 px-4">
        <div className="mx-auto max-w-6xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <Zap className="h-3.5 w-3.5" /> Free Base64 Converter
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Encode & Decode{" "}
            <span className="text-primary">Base64</span>
            {" "}Instantly
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground mb-12">
            Instantly convert text to Base64 and back. Free, fast, and secure — runs entirely in your browser.
          </p>

          {/* Live converter demo */}
          <HeroConverter />
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold mb-12">
            Why {APP_NAME}?
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Lock,
                title: "Secure Encoding",
                desc: "All conversions happen client-side. Your data never leaves your browser.",
              },
              {
                icon: Zap,
                title: "Instant Results",
                desc: "Real-time conversion as you type. No server calls, no delays.",
              },
              {
                icon: Copy,
                title: "One-Click Copy",
                desc: "Copy results instantly with a single click. Perfect for developers.",
              },
              {
                icon: Shuffle,
                title: "Bidirectional",
                desc: "Encode text to Base64 or decode Base64 back to text seamlessly.",
              },
            ].map((feature) => (
              <div key={feature.title} className="rounded-xl border border-border bg-card p-6">
                <feature.icon className="h-8 w-8 text-primary mb-4" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-20 px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">Need More?</h2>
          <p className="text-muted-foreground mb-8">
            Upgrade to Pro for bulk file processing, URL-safe Base64, and API access
            at just $9/month.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/pricing"
              className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white hover:bg-primary-hover transition-colors"
            >
              View Pricing <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/sign-up"
              className="rounded-lg border border-border px-6 py-3 text-sm font-medium hover:bg-muted transition-colors"
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between text-sm text-muted-foreground">
          <span>&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
            <Link href="/sign-in" className="hover:text-foreground transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
