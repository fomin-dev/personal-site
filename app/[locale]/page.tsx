import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Calculator } from "@/components/Calculator";
import { Projects } from "@/components/Projects";
import { Process } from "@/components/Process";
import { WhyMe } from "@/components/WhyMe";
import { Faq } from "@/components/Faq";
import { Contacts } from "@/components/Contacts";
import { MobileCta } from "@/components/MobileCta";
import { Footer } from "@/components/Footer";
import { PointerGlow } from "@/components/PointerGlow";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Hero />
        <Services />
        <Calculator />
        <Projects />
        <Process />
        <WhyMe />
        <Faq />
        <Contacts />
      </main>
      <Footer />
      <MobileCta />
      <PointerGlow />
    </>
  );
}
