import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EnquiryButton } from "@/components/enquiry-button";
import { Icon } from "@/components/icon";
import { ServiceDisclosure } from "@/components/service-disclosure";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { services, serviceProcess } from "@/data/services";
import "./services.css";

export const metadata: Metadata = {
  title: "Our Services | Afro Commodities",
  description: "Explore agricultural commodity sourcing, brokerage, quality coordination and export support from Afro Commodities in Nigeria.",
  openGraph: {
    title: "Our Services | Afro Commodities",
    description: "Agricultural commodity trading support for domestic and international buyers.",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <main id="main-content" className="services-page">
      <section className="services-hero">
        <Image src="/images/services/hero.webp" alt="" fill priority sizes="100vw" className="services-hero-image" />
        <div className="services-hero-shade" />
        <div className="container services-hero-content">
          <nav className="services-breadcrumb" aria-label="Breadcrumb">
            <Link href="/"><Icon name="home" /> Home</Link><span aria-hidden="true">›</span><span aria-current="page">Our Services</span>
          </nav>
          <h1>Our <em>Services</em></h1>
          <span className="services-rule" />
          <p>Professional agricultural commodity sourcing, trading and export support, connecting Nigerian producers to local and global markets.</p>
        </div>
        <svg className="services-wave" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#d6a32d" d="M0 38C150 5 250 0 390 23S680 55 890 30 1230 32 1440 10V48H0Z" />
          <path fill="#8aa531" d="M0 43C180 12 280 18 430 32S720 52 930 33 1250 38 1440 18V48H0Z" />
          <path fill="#faf9f5" d="M0 48C180 24 290 29 450 39S760 50 960 40 1270 42 1440 29V48Z" />
        </svg>
      </section>

      <div className="services-container">
        <ScrollReveal className="services-intro">
          <div className="services-intro-photo">
            <Image src="/images/services/intro-port.webp" alt="Illustrative cargo vessel and containers at a commercial port" fill sizes="(max-width: 760px) 1px, 42vw" />
          </div>
          <div>
            <p className="services-eyebrow">What We Do</p>
            <h2 className="services-desktop-heading">Agricultural Trading Services You Can Rely On</h2>
            <h2 className="services-mobile-heading">Our Service Offering</h2>
            <span className="services-rule" />
            <p>We provide professional agricultural commodity trading support, from sourcing and quality coordination to market access and export preparation. We aim to connect producers, suppliers and buyers through clear communication and agreed requirements.</p>
          </div>
        </ScrollReveal>

        <section className="services-offerings" aria-labelledby="services-heading">
          <ScrollReveal className="services-heading">
            <p className="services-eyebrow">Our Core Services</p>
            <h2 id="services-heading">Comprehensive Services for the Agricultural Trade</h2>
          </ScrollReveal>
          <div className="services-grid">
            {services.map((service, index) => (
              <ScrollReveal key={service.title} className="service-reveal" staggerIndex={index % 3}>
                <article className="service-card">
                  <div className="service-photo"><Image src={service.image} alt="" fill sizes="(max-width: 760px) 36vw, (max-width: 1100px) 18vw, 13vw" /></div>
                  <div className="service-copy">
                    <span className="service-icon"><Icon name={service.icon} /></span>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <ServiceDisclosure title={service.title} detail={service.detail} />
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </div>

      <section className="services-process">
        <div className="services-container services-process-inner">
          <ScrollReveal>
            <p className="services-eyebrow">Our Process</p>
            <h2 className="services-desktop-heading">Our Service Process</h2>
            <h2 className="services-mobile-heading">Our Trading Process</h2>
            <p>A simple, transparent approach to agricultural commodity trading.</p>
          </ScrollReveal>
          <ol className="services-steps">
            {serviceProcess.map((step, index) => (
              <li key={step.title}>
                <ScrollReveal staggerIndex={index}>
                  <span className="services-step-icon"><Icon name={step.icon} /></span>
                  <h3>
                    <span className="services-desktop-heading">{index + 1}. {step.title}</span>
                    <span className="services-mobile-heading">{["Enquiry & Requirement", "Sourcing & Coordination", "Quality Verification", "Export & Delivery", ""][index]}</span>
                  </h3>
                  <p>{step.description}</p>
                </ScrollReveal>
                {index < serviceProcess.length - 1 && <Icon name="arrow" className="services-step-arrow" />}
              </li>
            ))}
          </ol>
        </div>
        <div className="services-process-photo">
          <Image src="/images/services/process-detail.webp" alt="" fill sizes="24vw" />
        </div>
      </section>

      <div className="services-container">
        <ScrollReveal className="services-cta">
          <section className="services-cta-content">
            <h2><span className="services-desktop-heading">Let’s Work <em>Together</em></span><span className="services-mobile-heading">Ready to Trade <em>with Us?</em></span></h2>
            <p>Enquire about our agricultural trading services or request a quotation for your commodity needs.</p>
            <div className="services-cta-actions">
              <EnquiryButton icon="mail">Request a Quotation</EnquiryButton>
              <EnquiryButton type="contact" className="button button-outline-light" icon="mail">Contact Us</EnquiryButton>
            </div>
          </section>
        </ScrollReveal>
        <p className="services-image-note">Images are illustrative.</p>
      </div>
    </main>
  );
}
