"use client";

// Sections
import ContactHero from "@/sections/contact/ContactHero";
import ContactGrid from "@/sections/contact/ContactGrid";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <ContactHero />
      <ContactGrid />
    </div>
  );
}
