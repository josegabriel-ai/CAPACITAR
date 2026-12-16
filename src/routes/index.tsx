import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { CallToAction } from "@/components/site/CallToAction";
import { Differentials } from "@/components/site/Differentials";
import { Footer, WhatsAppFloat } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Testimonials } from "@/components/site/Testimonials";

const title = "AUTO ESCOLA CAPACITAR — Sua habilitação começa aqui";
const description =
  "Primeira habilitação A, B e AB, adição de categoria, renovação, troca da provisória, 2ª via da CNH e curso teórico online. Fale com a AUTO ESCOLA CAPACITAR pelo WhatsApp.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Differentials />
        <Gallery />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
