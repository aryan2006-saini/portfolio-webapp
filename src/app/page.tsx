"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/navigation/Navbar";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Hero from "@/components/hero/Hero";
import NowBuilding from "@/components/startup/NowBuilding";
import Projects from "@/components/projects/Projects";
import ProfileDashboard from "@/components/profiles/ProfileDashboard";
import Resume from "@/components/resume/Resume";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";

const CommandPalette = dynamic(
  () => import("@/components/command/CommandPalette"),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <CommandPalette />

      <main id="main-content">
        <Hero />
        <Projects />
        <NowBuilding />
        <ProfileDashboard />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
