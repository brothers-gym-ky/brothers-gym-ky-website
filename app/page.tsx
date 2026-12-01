import { Hero } from "@/components/sections/home/Hero";
import { hero } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <Hero {...hero} />
      {/* TODO: WhyDifferent, Rates (#rates), Inside, Brothers, Partners, BoringStuff, Visit (#visit) */}
    </>
  );
}
