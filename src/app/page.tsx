import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Audience } from "@/components/sections/Audience";
import { Challenge } from "@/components/sections/Challenge";
import { Contact } from "@/components/sections/Contact";
import { DataAi } from "@/components/sections/DataAi";
import { Differentials } from "@/components/sections/Differentials";
import { Founders } from "@/components/sections/Founders";
import { Hero } from "@/components/sections/Hero";
import { Media } from "@/components/sections/Media";
import { Method } from "@/components/sections/Method";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { Solutions } from "@/components/sections/Solutions";
import { Start } from "@/components/sections/Start";
import { contact, SITE_URL } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Octant Digital",
  url: SITE_URL,
  slogan: "Engenharia da performance",
  email: contact.email,
  telephone: contact.phoneE164,
  areaServed: "BR",
  founder: [
    { "@type": "Person", name: "Stefan Fagury" },
    { "@type": "Person", name: "Márcio B. Guedes" },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="conteudo">
        <Hero />
        <ProofStrip />
        <Challenge />
        <Method />
        <Solutions />
        <Media />
        <DataAi />
        <Audience />
        <Differentials />
        <Founders />
        <Start />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
