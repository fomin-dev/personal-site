import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Calculator } from "@/components/Calculator";
import { Projects } from "@/components/Projects";
import { BeautyShowcase } from "@/components/BeautyShowcase";
import { Process } from "@/components/Process";
import { WhyMe } from "@/components/WhyMe";
import { Payment } from "@/components/Payment";
import { Faq } from "@/components/Faq";
import { Contacts } from "@/components/Contacts";
import { MobileCta } from "@/components/MobileCta";
import { Footer } from "@/components/Footer";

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
      <main className="flex-1 pb-24 md:pb-0">
        <Hero />
        <Services />
        <Calculator />
        <Projects />
        <BeautyShowcase />
        <Process />
        <WhyMe />
        <Payment />
        <Faq />
        <Contacts />
      </main>
      <Footer />
      <MobileCta />
    </>
  );
}
