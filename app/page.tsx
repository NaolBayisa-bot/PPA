import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroAbout from "@/components/HeroAbout";
import SignalMapAnimation from "@/components/SignalMapAnimation";
import Competencies from "@/components/Competencies";
import GlobalTradeDesk from "@/components/GlobalTradeDesk";
import ProjectShowcase from "@/components/ProjectShowcase";
import SecurityAudit from "@/components/SecurityAudit";
import ContactQuestionnaire from "@/components/ContactQuestionnaire";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroAbout />
        <SignalMapAnimation />
        <Competencies />
        <GlobalTradeDesk />
        <ProjectShowcase />
        <SecurityAudit />
        <ContactQuestionnaire />
      </main>
      <Footer />
    </>
  );
}
