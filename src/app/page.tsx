import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { FloatingActionButtons } from "@/components/FloatingActionButtons";
import { Footer } from "@/components/Footer";
import { GoogleMapsSection } from "@/components/GoogleMapsSection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { InstagramSection } from "@/components/InstagramSection";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { ServicesSection } from "@/components/ServicesSection";
import { site, siteUrl } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["GeneralContractor", "RealEstateAgent"],
  name: site.legalName,
  url: siteUrl,
  logo: `${siteUrl}/images/vistara-logo.png`,
  image: `${siteUrl}/images/projects/night-elevation.jpg`,
  telephone: "+917000635926",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "IN",
  },
  hasMap: site.directions,
  sameAs: ["https://www.instagram.com/vistara.construction"],
};

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="fixed top-2 left-2 z-[60] -translate-y-24 bg-gold px-4 py-2 font-semibold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsGallery />
        <InstagramSection />
        <ContactSection />
        <GoogleMapsSection />
      </main>
      <Footer />
      <FloatingActionButtons />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
