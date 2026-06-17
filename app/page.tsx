import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroAbout from "@/components/HeroAbout";
import Competencies from "@/components/Competencies";
import GlobalTradeDesk from "@/components/GlobalTradeDesk";
import ProjectShowcase from "@/components/ProjectShowcase";
import SecurityAudit from "@/components/SecurityAudit";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroAbout />
        <Competencies />
        <GlobalTradeDesk />
        <ProjectShowcase />
        <SecurityAudit />
      </main>
      <Footer />
    </>
  );
}
