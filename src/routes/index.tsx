import { createFileRoute } from "@tanstack/react-router";
import { Preloader } from "@/components/Preloader";
import { Cursor } from "@/components/Cursor";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { Studio } from "@/components/Studio";
import { Process } from "@/components/Process";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { Book } from "@/components/Book";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ink Street — Premium Tattoo Studio · Baddi, Himachal Pradesh" },
      {
        name: "description",
        content:
          "By-appointment-only luxury tattoo studio in Baddi, Himachal Pradesh. Hand-drawn custom work, realism, blackwork and fine line by award-winning artists.",
      },
      { property: "og:title", content: "Ink Street — Premium Tattoo Studio" },
      {
        property: "og:description",
        content: "A private studio for those who consider their body a gallery.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <Preloader />
      <Cursor />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Portfolio />
      <Studio />
      <Process />
      <Testimonials />
      <Faq />
      <Book />
      <Footer />
    </main>
  );
}
