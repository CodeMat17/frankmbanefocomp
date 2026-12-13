import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Themes from "@/components/sections/Themes";
import Program from "@/components/sections/Program";
import Eligibility from "@/components/sections/Eligibility";
import Timeline from "@/components/sections/Timeline";
import Prizes from "@/components/sections/Prizes";
import Announcement from "@/components/sections/Announcement";
// Registration and submissions are closed — kept for reference.
// import Apply from "@/components/sections/Apply";
// import Submit from "@/components/sections/Submit";
import FAQ from "@/components/sections/FAQ";
import Sponsors from "@/components/sections/Sponsors";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Announcement />
        <About />
        <Themes />
        <Program />
        <Eligibility />
        <Timeline />
        <Prizes />
        {/* <Apply /> */}
        {/* <Submit /> */}
        <FAQ />
        <Sponsors />
      </main>
      <Footer />
    </>
  );
}
