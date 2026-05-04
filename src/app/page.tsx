import { Header } from "@/components/organisms/Header";
import { Hero } from "@/components/organisms/Hero";
import { Channels } from "@/components/organisms/Channels";
import { HowItWorks } from "@/components/organisms/HowItWorks";
import { WhyPartner } from "@/components/organisms/WhyPartner";
import { Categories } from "@/components/organisms/Categories";
import { Testimonials } from "@/components/organisms/Testimonials";
import { ContactForm } from "@/components/organisms/ContactForm";
import { Footer } from "@/components/organisms/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Channels />
      <HowItWorks />
      <WhyPartner />
      <Categories />
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  );
}
